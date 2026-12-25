import React, { useState, useMemo } from 'react';
import {
  Package,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Trash2,
  CheckCircle2,
  Save,
  Image as ImageIcon,
} from 'lucide-react';
import type { CategoryId, OrderRecord, Product, StoreSettings } from '../types';
import { CATEGORIES, PRODUCT_IMAGES, formatPKR } from '../data/catalog';
import { ProductMedia } from './EquipmentArtwork';

const ORDER_STATUSES: OrderRecord['status'][] = ['Processing', 'Packed', 'Shipped', 'Delivered'];

const IMAGE_PRESETS = [
  { label: 'English Willow Bat', url: PRODUCT_IMAGES.bat },
  { label: 'Gray-Nicolls Bat', url: '/src/assets/images/product_gray_nicolls_bat_1798042477930.jpg' },
  { label: 'Kookaburra Bat', url: '/src/assets/images/product_kookaburra_bat_1798042478469.jpg' },
  { label: 'MRF Red Bat & Ball', url: '/src/assets/images/product_mrf_bat_1798042479591.jpg' },
  { label: 'Red Leather Ball', url: PRODUCT_IMAGES.ball },
  { label: 'White T20 Ball', url: PRODUCT_IMAGES.whiteBall },
  { label: 'Batting Gloves (White)', url: PRODUCT_IMAGES.gloves },
  { label: 'Batting Gloves (Blue)', url: '/src/assets/images/product_blue_gloves_1798042478287.jpg' },
  { label: 'Batting Pads (Blue)', url: '/src/assets/images/product_ss_pads_1798042479889.jpg' },
  { label: 'Shrey Helmet', url: PRODUCT_IMAGES.helmet },
  { label: 'Hardball Wheelie Kit', url: '/src/assets/images/product_hardball_wheelie_kit_1798042477056.jpg' },
  { label: 'Cricket Spike Shoes', url: PRODUCT_IMAGES.shoes },
];

interface AdminViewProps {
  products: Product[];
  customProductIds: string[];
  orders: OrderRecord[];
  storeSettings: StoreSettings;
  onUpdateOrderStatus: (orderNumber: string, status: OrderRecord['status']) => void;
  onAddProduct: (product: Product) => void;
  onUpdateProductPrice: (productId: string, newPrice: number, inStock: boolean) => void;
  onDeleteProduct: (productId: string) => void;
  onSaveSettings: (settings: StoreSettings) => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  products,
  customProductIds,
  orders,
  storeSettings,
  onUpdateOrderStatus,
  onAddProduct,
  onUpdateProductPrice,
  onDeleteProduct,
  onSaveSettings,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'products' | 'settings'>('orders');
  const [productQuery, setProductQuery] = useState('');
  const [draftSettings, setDraftSettings] = useState<StoreSettings>(storeSettings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // Add Product form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newBrand, setNewBrand] = useState('Gray-Nicolls');
  const [newCategory, setNewCategory] = useState<Exclude<CategoryId, 'all'>>('bats');
  const [newOriginalPrice, setNewOriginalPrice] = useState('25000');
  const [newPrice, setNewPrice] = useState('19500');
  const [newImage, setNewImage] = useState<string>(IMAGE_PRESETS[0].url);
  const [newDesc, setNewDesc] = useState('');
  const [formMsg, setFormMsg] = useState('');

  const revenue = useMemo(() => orders.reduce((sum, o) => sum + o.total, 0), [orders]);

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    const list = q
      ? products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        )
      : products;
    return list.slice(0, 30);
  }, [products, productQuery]);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orig = Math.max(100, Number(newOriginalPrice) || 0);
    const sale = Math.max(100, Number(newPrice) || orig);
    if (!newName.trim() || !newBrand.trim()) {
      setFormMsg('Please enter product name and brand.');
      return;
    }
    const discountPercent = orig > sale ? Math.round(((orig - sale) / orig) * 100) : 0;
    const product: Product = {
      id: `custom-${Date.now()}`,
      name: newName.trim(),
      brand: newBrand.trim(),
      category: newCategory,
      originalPrice: Math.max(orig, sale),
      price: sale,
      discountPercent,
      rating: 4.8,
      reviewCount: 1,
      image: newImage,
      inStock: true,
      trending: true,
      shortDescription:
        newDesc.trim() || `${newBrand.trim()} authentic cricket gear added via Store Admin.`,
      specs: ['Added via Ubaid Store Admin', 'Nationwide Free Delivery'],
      variants: ['Standard', 'Senior', 'Youth'],
    };
    onAddProduct(product);
    setNewName('');
    setNewDesc('');
    setShowAddForm(false);
    setFormMsg('Product added to catalog!');
    window.setTimeout(() => setFormMsg(''), 2500);
  };

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      ...draftSettings,
      whatsappNumber: draftSettings.whatsappNumber.replace(/\D/g, ''),
    });
    setSettingsSaved(true);
    window.setTimeout(() => setSettingsSaved(false), 2600);
  };

  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Header & KPI Strip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200">
        <div>
          <p className="text-xs font-bold tracking-[0.22em] text-[#C8102E] uppercase">
            Store Owner Dashboard
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B0B0D] mt-1">
            Admin Panel
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            Manage orders, update product prices/stock, add new items, and edit live store contact
            &amp; payment details (saved locally in this browser).
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="px-4 py-2.5 rounded-lg bg-[#0B0B0D] text-white">
            <p className="text-lg font-extrabold text-[#EAB308] tabular-nums">{orders.length}</p>
            <p className="text-[11px] text-zinc-300">Orders</p>
          </div>
          <div className="px-4 py-2.5 rounded-lg bg-[#0B0B0D] text-white">
            <p className="text-lg font-extrabold text-white tabular-nums">{products.length}</p>
            <p className="text-[11px] text-zinc-300">Products</p>
          </div>
          <div className="px-4 py-2.5 rounded-lg bg-[#C8102E] text-white">
            <p className="text-base sm:text-lg font-extrabold tabular-nums">
              {formatPKR(revenue)}
            </p>
            <p className="text-[11px] text-white/85">Sales</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 py-6">
        {(
          [
            { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
            { id: 'products', label: `Products (${products.length})`, icon: ShoppingBag },
            { id: 'settings', label: 'Contact & Payment Settings', icon: Settings },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`h-10 px-4 rounded-md text-xs font-bold tracking-wide inline-flex items-center gap-2 transition-colors cursor-pointer ${
              activeTab === id
                ? 'bg-[#0B0B0D] text-[#EAB308]'
                : 'bg-white border border-zinc-300 text-[#0B0B0D] hover:border-[#C8102E]'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white border border-zinc-200 rounded-xl p-10 text-center">
              <Package className="w-10 h-10 text-zinc-400 mx-auto mb-3" />
              <h2 className="font-display text-2xl font-bold text-[#0B0B0D]">No orders placed yet</h2>
              <p className="text-sm text-zinc-500 mt-1">
                Place a test order in checkout to see it appear here with payment proof &amp; status controls.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.orderNumber}
                className="bg-white border border-zinc-200 rounded-xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-100">
                  <div>
                    <p className="font-display text-xl font-extrabold text-[#0B0B0D] tabular-nums">
                      Order #{order.orderNumber}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {order.customer.fullName} · {order.customer.phone} · {order.customer.city}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-[#C8102E] tabular-nums">
                      {formatPKR(order.total)}
                    </span>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        onUpdateOrderStatus(
                          order.orderNumber,
                          e.target.value as OrderRecord['status']
                        )
                      }
                      aria-label={`Update status for order ${order.orderNumber}`}
                      className="h-9 px-3 rounded-md text-xs font-bold bg-[#0B0B0D] text-[#EAB308] cursor-pointer"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 text-xs text-zinc-700">
                  <ul className="space-y-1.5">
                    {order.items.map((item, idx) => (
                      <li key={`${item.productId}-${idx}`} className="flex justify-between gap-2">
                        <span>
                          <strong>{item.quantity}×</strong> {item.name} ({item.variant})
                          {item.customPrint && (
                            <span className="block text-[#C8102E] font-semibold">
                              Print: {item.customPrint}
                            </span>
                          )}
                        </span>
                        <span className="font-bold tabular-nums">
                          {formatPKR(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="p-3 rounded-lg bg-zinc-50 border border-zinc-200 space-y-1">
                    <p>
                      <strong>Payment:</strong> {order.customer.paymentMethod.toUpperCase()}
                    </p>
                    {order.customer.paymentReference && (
                      <p>
                        <strong>Txn ID:</strong> {order.customer.paymentReference}
                      </p>
                    )}
                    <p>
                      <strong>Address:</strong> {order.customer.address}, {order.customer.city}
                    </p>
                    {order.customer.paymentProofDataUrl && (
                      <div className="pt-2">
                        <p className="font-bold mb-1 flex items-center gap-1">
                          <ImageIcon className="w-3.5 h-3.5 text-[#C8102E]" />
                          Payment Screenshot:
                        </p>
                        <img
                          src={order.customer.paymentProofDataUrl}
                          alt="Customer payment screenshot"
                          className="w-32 h-24 object-cover rounded border border-zinc-300"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: PRODUCTS */}
      {activeTab === 'products' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <input
                type="search"
                value={productQuery}
                onChange={(e) => setProductQuery(e.target.value)}
                placeholder="Search products to edit price/stock..."
                className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
              />
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
            </div>

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="h-10 px-4 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {showAddForm ? 'CLOSE FORM' : 'ADD NEW PRODUCT'}
            </button>
          </div>

          {formMsg && (
            <p className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              {formMsg}
            </p>
          )}

          {showAddForm && (
            <form
              onSubmit={handleAddSubmit}
              className="bg-white border border-[#C8102E]/40 rounded-xl p-5 sm:p-6 space-y-4"
            >
              <h2 className="font-display text-2xl font-bold text-[#0B0B0D]">Add New Product</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Product Name *"
                  className="h-10 px-3 text-sm border border-zinc-300 rounded-md"
                />
                <input
                  type="text"
                  required
                  value={newBrand}
                  onChange={(e) => setNewBrand(e.target.value)}
                  placeholder="Brand (e.g. CA Sports) *"
                  className="h-10 px-3 text-sm border border-zinc-300 rounded-md"
                />
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as Exclude<CategoryId, 'all'>)}
                  className="h-10 px-3 text-sm border border-zinc-300 rounded-md bg-white"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={100}
                  value={newOriginalPrice}
                  onChange={(e) => setNewOriginalPrice(e.target.value)}
                  placeholder="Original Price (PKR)"
                  className="h-10 px-3 text-sm border border-zinc-300 rounded-md tabular-nums"
                />
                <input
                  type="number"
                  min={100}
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="Sale Price (PKR)"
                  className="h-10 px-3 text-sm border border-zinc-300 rounded-md tabular-nums"
                />
                <select
                  value={newImage}
                  onChange={(e) => setNewImage(e.target.value)}
                  className="h-10 px-3 text-sm border border-zinc-300 rounded-md bg-white"
                >
                  {IMAGE_PRESETS.map((p) => (
                    <option key={p.label} value={p.url}>
                      Photo: {p.label}
                    </option>
                  ))}
                </select>
              </div>
              <textarea
                rows={2}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="Short description..."
                className="w-full p-3 text-sm border border-zinc-300 rounded-md"
              />
              <button
                type="submit"
                className="h-10 px-6 rounded-md bg-[#0B0B0D] hover:bg-[#C8102E] text-white text-xs font-bold tracking-wider cursor-pointer"
              >
                SAVE PRODUCT TO STORE
              </button>
            </form>
          )}

          <div className="bg-white border border-zinc-200 rounded-xl overflow-x-auto">
            <table className="w-full text-sm text-left min-w-[640px]">
              <thead className="bg-[#0B0B0D] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4">Brand</th>
                  <th className="py-3 px-4">Sale Price (PKR)</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {filteredProducts.map((product) => {
                  const isCustom = customProductIds.includes(product.id);
                  return (
                    <tr key={product.id} className="hover:bg-zinc-50">
                      <td className="py-2.5 px-4 flex items-center gap-3">
                        <div className="w-11 h-9 rounded overflow-hidden bg-zinc-100 shrink-0">
                          <ProductMedia
                            image={product.image}
                            artwork={product.artwork}
                            alt={product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="font-semibold text-[#0B0B0D] truncate max-w-[220px]">
                          {product.name}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-xs text-zinc-600">{product.brand}</td>
                      <td className="py-2.5 px-4">
                        <input
                          type="number"
                          min={100}
                          defaultValue={product.price}
                          onBlur={(e) => {
                            const val = Number(e.target.value);
                            if (val > 0 && val !== product.price) {
                              onUpdateProductPrice(product.id, val, product.inStock);
                            }
                          }}
                          aria-label={`Price for ${product.name}`}
                          className="w-28 h-8 px-2 text-xs font-bold border border-zinc-300 rounded tabular-nums"
                        />
                      </td>
                      <td className="py-2.5 px-4">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateProductPrice(product.id, product.price, !product.inStock)
                          }
                          className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                            product.inStock
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {product.inStock ? 'In Stock' : 'Out'}
                        </button>
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        {isCustom ? (
                          <button
                            type="button"
                            onClick={() => onDeleteProduct(product.id)}
                            aria-label={`Delete ${product.name}`}
                            className="text-red-600 hover:text-red-800 p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        ) : (
                          <span className="text-[11px] text-zinc-400">Built-in</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-zinc-500">
            Showing first {filteredProducts.length} items — use search to locate any product and edit its PKR price directly.
          </p>
        </div>
      )}

      {/* TAB 3: LIVE CONTACT & PAYMENT SETTINGS */}
      {activeTab === 'settings' && (
        <form
          onSubmit={handleSettingsSubmit}
          className="bg-white border border-zinc-200 rounded-xl p-6 sm:p-8 space-y-6 max-w-3xl"
        >
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0B0B0D]">
              Live Contact, WhatsApp &amp; Payment Accounts
            </h2>
            <p className="text-sm text-zinc-600 mt-1">
              Update placeholder numbers with your real store details — changes apply instantly across
              the Header, Contact Us, Footer, and Checkout pages.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Phone Display</label>
              <input
                type="text"
                value={draftSettings.phoneDisplay}
                onChange={(e) => setDraftSettings({ ...draftSettings, phoneDisplay: e.target.value })}
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">WhatsApp Number (digits only, e.g. 923001234567)</label>
              <input
                type="text"
                value={draftSettings.whatsappNumber}
                onChange={(e) =>
                  setDraftSettings({
                    ...draftSettings,
                    whatsappNumber: e.target.value,
                    whatsappDisplay: e.target.value,
                  })
                }
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Email Address</label>
              <input
                type="email"
                value={draftSettings.email}
                onChange={(e) => setDraftSettings({ ...draftSettings, email: e.target.value })}
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Opening Hours</label>
              <input
                type="text"
                value={draftSettings.hours}
                onChange={(e) => setDraftSettings({ ...draftSettings, hours: e.target.value })}
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1">Store Address</label>
              <input
                type="text"
                value={draftSettings.location}
                onChange={(e) => setDraftSettings({ ...draftSettings, location: e.target.value })}
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200 grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1 text-emerald-800">Easypaisa Account Title</label>
              <input
                type="text"
                value={draftSettings.easypaisaTitle}
                onChange={(e) => setDraftSettings({ ...draftSettings, easypaisaTitle: e.target.value })}
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-emerald-800">Easypaisa Number</label>
              <input
                type="text"
                value={draftSettings.easypaisaNumber}
                onChange={(e) => setDraftSettings({ ...draftSettings, easypaisaNumber: e.target.value })}
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-[#C8102E]">JazzCash Account Title</label>
              <input
                type="text"
                value={draftSettings.jazzcashTitle}
                onChange={(e) => setDraftSettings({ ...draftSettings, jazzcashTitle: e.target.value })}
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-[#C8102E]">JazzCash Number</label>
              <input
                type="text"
                value={draftSettings.jazzcashNumber}
                onChange={(e) => setDraftSettings({ ...draftSettings, jazzcashNumber: e.target.value })}
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Bank Account Title</label>
              <input
                type="text"
                value={draftSettings.bankTitle}
                onChange={(e) => setDraftSettings({ ...draftSettings, bankTitle: e.target.value })}
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Bank Name / IBAN</label>
              <input
                type="text"
                value={draftSettings.bankName}
                onChange={(e) => setDraftSettings({ ...draftSettings, bankName: e.target.value })}
                className="w-full h-10 px-3 text-sm border border-zinc-300 rounded-md"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              className="h-11 px-7 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wider inline-flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              SAVE STORE SETTINGS
            </button>
            {settingsSaved && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                Saved &amp; Applied Live!
              </span>
            )}
          </div>
        </form>
      )}
    </section>
  );
};
