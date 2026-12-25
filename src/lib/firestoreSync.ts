import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import type { OrderRecord, Product, ProductReview, StoreSettings } from '../types';
import { auth, db, handleFirestoreError, OperationType } from './firebase';

function clamp(str: string, max: number): string {
  return str.trim().slice(0, max);
}

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
}

function toIso(value: unknown): string {
  if (value && typeof value === 'object' && 'toDate' in value && typeof (value as Timestamp).toDate === 'function') {
    return (value as Timestamp).toDate().toISOString();
  }
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

export async function fetchStoreSettingsFromCloud(): Promise<StoreSettings | null> {
  const path = 'storeSettings/main';
  try {
    const snap = await getDoc(doc(db, 'storeSettings', 'main'));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      phoneDisplay: String(d.phoneDisplay ?? ''),
      whatsappDisplay: String(d.whatsappDisplay ?? ''),
      whatsappNumber: String(d.whatsappNumber ?? ''),
      email: String(d.email ?? ''),
      location: String(d.location ?? ''),
      hours: String(d.hours ?? ''),
      easypaisaTitle: String(d.easypaisaTitle ?? ''),
      easypaisaNumber: String(d.easypaisaNumber ?? ''),
      jazzcashTitle: String(d.jazzcashTitle ?? ''),
      jazzcashNumber: String(d.jazzcashNumber ?? ''),
      bankTitle: String(d.bankTitle ?? ''),
      bankName: String(d.bankName ?? ''),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveStoreSettingsToCloud(settings: StoreSettings): Promise<void> {
  const path = 'storeSettings/main';
  const digitsOnly = settings.whatsappNumber.replace(/\D/g, '').slice(0, 20);
  const safeWhatsApp = digitsOnly.length >= 7 ? digitsOnly : '923000000000';
  try {
    await setDoc(doc(db, 'storeSettings', 'main'), {
      phoneDisplay: clamp(settings.phoneDisplay || '+92 300 0000000', 40),
      whatsappDisplay: clamp(settings.whatsappDisplay || '+92 300 0000000', 40),
      whatsappNumber: safeWhatsApp,
      email: clamp(settings.email || 'info@ubaidcricketstore.example', 120),
      location: clamp(settings.location || 'Main Sports Market, Pakistan', 200),
      hours: clamp(settings.hours || 'Mon – Sun: 10:00 AM – 10:00 PM', 120),
      easypaisaTitle: clamp(settings.easypaisaTitle || 'Ubaid Cricket Store', 100),
      easypaisaNumber: clamp(settings.easypaisaNumber || '0300-0000000', 40),
      jazzcashTitle: clamp(settings.jazzcashTitle || 'Ubaid Cricket Store', 100),
      jazzcashNumber: clamp(settings.jazzcashNumber || '0300-0000000', 40),
      bankTitle: clamp(settings.bankTitle || 'Ubaid Cricket Store', 120),
      bankName: clamp(settings.bankName || 'Confirmed after order', 200),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchCustomProductsFromCloud(): Promise<Product[]> {
  const path = 'customProducts';
  try {
    const q = query(
      collection(db, path),
      where('inStock', 'in', [true, false]),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: String(d.id ?? docSnap.id),
        name: String(d.name ?? ''),
        brand: String(d.brand ?? ''),
        category: d.category as Product['category'],
        originalPrice: Number(d.originalPrice ?? 0),
        price: Number(d.price ?? 0),
        discountPercent: Number(d.discountPercent ?? 0),
        rating: Number(d.rating ?? 4.8),
        reviewCount: Number(d.reviewCount ?? 1),
        image: String(d.image ?? ''),
        inStock: Boolean(d.inStock),
        shortDescription: String(d.shortDescription ?? ''),
        specs: Array.isArray(d.specs) ? d.specs.map(String) : [],
        variants: Array.isArray(d.variants) && d.variants.length > 0 ? d.variants.map(String) : ['Standard'],
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addCustomProductToCloud(product: Product): Promise<void> {
  const safeId = sanitizeId(product.id);
  const path = `customProducts/${safeId}`;
  try {
    await setDoc(doc(db, 'customProducts', safeId), {
      id: safeId,
      name: clamp(product.name, 140),
      brand: clamp(product.brand, 60),
      category: product.category,
      originalPrice: Math.min(5000000, Math.max(0, Number(product.originalPrice) || 0)),
      price: Math.min(5000000, Math.max(0, Number(product.price) || 0)),
      discountPercent: Math.min(99, Math.max(0, Number(product.discountPercent) || 0)),
      rating: Math.min(5, Math.max(0, Number(product.rating) || 4.8)),
      reviewCount: Math.min(1000000, Math.max(0, Number(product.reviewCount) || 1)),
      image: clamp(product.image || '/src/assets/images/product_gray_nicolls_bat_1798042477930.jpg', 500),
      inStock: Boolean(product.inStock),
      shortDescription: clamp(product.shortDescription || product.name, 600),
      specs: product.specs.slice(0, 10).map((s) => clamp(String(s), 120)),
      variants: (product.variants.length > 0 ? product.variants : ['Standard'])
        .slice(0, 10)
        .map((v) => clamp(String(v), 60)),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function deleteCustomProductFromCloud(productId: string): Promise<void> {
  const safeId = sanitizeId(productId);
  const path = `customProducts/${safeId}`;
  try {
    await deleteDoc(doc(db, 'customProducts', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchProductOverridesFromCloud(): Promise<
  Record<string, { price: number; inStock: boolean }>
> {
  const path = 'productOverrides';
  try {
    const q = query(collection(db, path), where('price', '>=', 0), limit(300));
    const snap = await getDocs(q);
    const map: Record<string, { price: number; inStock: boolean }> = {};
    for (const docSnap of snap.docs) {
      const d = docSnap.data();
      map[docSnap.id] = {
        price: Number(d.price ?? 0),
        inStock: Boolean(d.inStock),
      };
    }
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveProductOverrideToCloud(
  productId: string,
  price: number,
  inStock: boolean
): Promise<void> {
  const safeId = sanitizeId(productId);
  const path = `productOverrides/${safeId}`;
  try {
    await setDoc(doc(db, 'productOverrides', safeId), {
      price: Math.min(5000000, Math.max(0, Number(price) || 0)),
      inStock: Boolean(inStock),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchOrdersFromCloud(isAdmin: boolean): Promise<OrderRecord[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  const path = 'orders';
  try {
    const q = isAdmin
      ? query(collection(db, path), limit(100))
      : query(collection(db, path), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    const rows: OrderRecord[] = snap.docs.map((docSnap) => {
      const d = docSnap.data();
      const cust = (d.customer ?? {}) as Record<string, unknown>;
      return {
        orderNumber: String(d.orderNumber ?? docSnap.id),
        createdAt: toIso(d.createdAt),
        status: (d.status as OrderRecord['status']) ?? 'Processing',
        items: Array.isArray(d.items) ? (d.items as OrderRecord['items']) : [],
        subtotal: Number(d.subtotal ?? 0),
        savings: Number(d.savings ?? 0),
        promoCode: d.promoCode ? String(d.promoCode) : undefined,
        promoDiscount: Number(d.promoDiscount ?? 0),
        total: Number(d.total ?? 0),
        customer: {
          fullName: String(cust.fullName ?? ''),
          phone: String(cust.phone ?? ''),
          email: String(cust.email ?? ''),
          city: String(cust.city ?? ''),
          address: String(cust.address ?? ''),
          postalCode: String(cust.postalCode ?? ''),
          paymentMethod: (cust.paymentMethod as OrderRecord['customer']['paymentMethod']) ?? 'cod',
          paymentReference: cust.paymentReference ? String(cust.paymentReference) : undefined,
          paymentProofName: cust.paymentProofName ? String(cust.paymentProofName) : undefined,
          notes: String(cust.notes ?? ''),
        },
      };
    });
    return rows.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createOrderInCloud(record: OrderRecord): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid || !auth.currentUser?.emailVerified) return;
  const safeOrderNum = sanitizeId(record.orderNumber);
  const path = `orders/${safeOrderNum}`;
  try {
    // Strip base64 payment proof blob so documents stay well under 1MB free-tier budget
    const customerPayload: Record<string, string> = {
      fullName: clamp(record.customer.fullName, 120),
      phone: clamp(record.customer.phone, 30),
      email: clamp(record.customer.email, 120),
      city: clamp(record.customer.city, 80),
      address: clamp(record.customer.address, 300),
      postalCode: clamp(record.customer.postalCode, 20),
      paymentMethod: record.customer.paymentMethod,
      notes: clamp(record.customer.notes, 500),
    };
    if (record.customer.paymentReference) {
      customerPayload.paymentReference = clamp(record.customer.paymentReference, 80);
    }
    if (record.customer.paymentProofName) {
      customerPayload.paymentProofName = clamp(record.customer.paymentProofName, 160);
    }

    const orderPayload: Record<string, unknown> = {
      orderNumber: safeOrderNum,
      userId: uid,
      status: 'Processing',
      items: record.items.slice(0, 50).map((item) => ({
        productId: sanitizeId(item.productId),
        name: clamp(item.name, 140),
        variant: clamp(item.variant, 60),
        quantity: Math.max(1, Number(item.quantity) || 1),
        unitPrice: Math.max(0, Number(item.unitPrice) || 0),
        ...(item.customPrint ? { customPrint: clamp(item.customPrint, 80) } : {}),
      })),
      subtotal: Math.max(0, Number(record.subtotal) || 0),
      savings: Math.max(0, Number(record.savings) || 0),
      promoDiscount: Math.max(0, Number(record.promoDiscount) || 0),
      total: Math.max(0, Number(record.total) || 0),
      customer: customerPayload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (record.promoCode) {
      orderPayload.promoCode = clamp(record.promoCode, 40);
    }

    await setDoc(doc(db, 'orders', safeOrderNum), orderPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateOrderStatusInCloud(
  orderNumber: string,
  status: OrderRecord['status']
): Promise<void> {
  const safeOrderNum = sanitizeId(orderNumber);
  const path = `orders/${safeOrderNum}`;
  try {
    await updateDoc(doc(db, 'orders', safeOrderNum), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function fetchReviewsFromCloud(productId: string): Promise<ProductReview[]> {
  const safeProductId = sanitizeId(productId);
  const path = 'reviews';
  try {
    const q = query(
      collection(db, path),
      where('productId', '==', safeProductId),
      limit(40)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => {
        const d = docSnap.data();
        return {
          id: String(d.id ?? docSnap.id),
          productId: String(d.productId ?? ''),
          author: String(d.author ?? 'Customer'),
          rating: Number(d.rating ?? 5),
          comment: String(d.comment ?? ''),
          createdAt: toIso(d.createdAt),
        };
      })
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createReviewInCloud(review: ProductReview): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid || !auth.currentUser?.emailVerified) return;
  const safeId = sanitizeId(review.id);
  const path = `reviews/${safeId}`;
  try {
    await setDoc(doc(db, 'reviews', safeId), {
      id: safeId,
      productId: sanitizeId(review.productId),
      userId: uid,
      author: clamp(review.author || 'Customer', 80),
      rating: Math.min(5, Math.max(1, Math.round(Number(review.rating) || 5))),
      comment: clamp(review.comment, 1000),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
