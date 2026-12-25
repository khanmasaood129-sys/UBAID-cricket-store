/**
 * Firestore Rules Security Specification Tests ("Dirty Dozen" Payloads)
 *
 * Run against Firebase Local Emulator Suite when configured with:
 *   @firebase/rules-unit-testing
 *
 * Every payload below MUST fail with PERMISSION_DENIED.
 */

export const DIRTY_DOZEN_CASES = [
  {
    id: 1,
    name: 'Unauthenticated order read',
    op: 'get',
    path: 'orders/UCS-100001',
    auth: null,
  },
  {
    id: 2,
    name: 'Cross-user order read (PII leak attempt)',
    op: 'get',
    path: 'orders/UCS-100001',
    auth: { uid: 'attacker', email: 'attacker@example.com', email_verified: true },
  },
  {
    id: 3,
    name: 'Spoofed userId on order creation',
    op: 'create',
    path: 'orders/UCS-100002',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { orderNumber: 'UCS-100002', userId: 'userB', status: 'Processing' },
  },
  {
    id: 4,
    name: 'Status shortcutting to Delivered on create',
    op: 'create',
    path: 'orders/UCS-100003',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { orderNumber: 'UCS-100003', userId: 'userA', status: 'Delivered' },
  },
  {
    id: 5,
    name: 'Shadow field / base64 proof injection',
    op: 'create',
    path: 'orders/UCS-100004',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      orderNumber: 'UCS-100004',
      userId: 'userA',
      status: 'Processing',
      paymentProofDataUrl: 'data:image/png;base64,AAAA',
    },
  },
  {
    id: 6,
    name: 'Forged client createdAt timestamp',
    op: 'create',
    path: 'orders/UCS-100005',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { orderNumber: 'UCS-100005', userId: 'userA', createdAt: '2020-01-01T00:00:00Z' },
  },
  {
    id: 7,
    name: 'Non-admin order status mutation',
    op: 'update',
    path: 'orders/UCS-100001',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { status: 'Shipped' },
  },
  {
    id: 8,
    name: 'Unverified admin email spoof on storeSettings',
    op: 'update',
    path: 'storeSettings/main',
    auth: { uid: 'spoofer', email: 'khanmasaood129@gmail.com', email_verified: false },
    payload: { whatsappNumber: '923999999999' },
  },
  {
    id: 9,
    name: 'Non-admin custom product creation',
    op: 'create',
    path: 'customProducts/bat-hack',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { id: 'bat-hack', name: 'Fake Bat', price: 1 },
  },
  {
    id: 10,
    name: 'Self-elevation to admins collection',
    op: 'create',
    path: 'admins/userA',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { active: true },
  },
  {
    id: 11,
    name: 'Out-of-bounds review rating',
    op: 'create',
    path: 'reviews/rev-bad',
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: {
      id: 'rev-bad',
      productId: 'gm-cricket-bat',
      userId: 'userA',
      author: 'User',
      rating: 99,
      comment: 'Spam',
    },
  },
  {
    id: 12,
    name: 'Document ID poisoning (invalid chars/length)',
    op: 'create',
    path: `orders/${'a'.repeat(200)}$!`,
    auth: { uid: 'userA', email: 'a@example.com', email_verified: true },
    payload: { orderNumber: 'bad' },
  },
];
