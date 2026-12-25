# Ubaid Cricket Store — Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default Deny**: Every unmatched path is denied read and write.
2. **Admin Verification**: Admin access requires `request.auth != null && request.auth.token.email_verified == true && request.auth.token.email == 'khanmasaood129@gmail.com'` OR existence of `/admins/{uid}`. Clients can never write `/admins/{uid}`.
3. **Order PII Isolation**: An `OrderRecord` contains delivery PII (`fullName`, `phone`, `email`, `address`). Only its `userId` owner or a verified admin may `get` or `list` it.
4. **Order Integrity**: On create, `userId == request.auth.uid`, `status == 'Processing'`, `createdAt == request.time`, `updatedAt == request.time`, `items.size() >= 1 && items.size() <= 50`. Only admins may update `status` and `updatedAt`.
5. **No Base64 Blobs**: Order customer maps and review documents reject oversized strings and shadow fields like `paymentProofDataUrl` or `photoDataUrl`.
6. **Public Catalog Read / Admin Write**: `storeSettings/main`, `customProducts`, and `productOverrides` are readable publicly (no PII) and writable only by verified admins.
7. **Reviews**: Publicly readable; creation requires verified signed-in user matching `userId == request.auth.uid` and `createdAt == request.time`. Immutable on update; deletable only by author or admin.
8. **ID Poisoning Guard**: All single-document operations validate document IDs with `^[a-zA-Z0-9_\-]+$` and length `<= 128`.

## 2. The "Dirty Dozen" Payloads (Expected: `PERMISSION_DENIED`)
1. Unauthenticated user attempts `get /orders/UCS-100001`.
2. Signed-in non-admin user attempts `get /orders/UCS-100001` belonging to another UID.
3. Signed-in user attempts `create /orders/UCS-100002` with spoofed `userId: "other-uid"`.
4. Signed-in user attempts `create /orders/UCS-100003` with `status: "Delivered"` (skipping Processing).
5. Signed-in user attempts `create /orders/UCS-100004` with shadow field `paymentProofDataUrl: "data:image/..."`.
6. Signed-in user attempts `create /orders/UCS-100005` with forged client `createdAt` timestamp.
7. Signed-in non-admin user attempts `update /orders/UCS-100001` changing `status` to `"Shipped"`.
8. Spoofed admin token (`email: "khanmasaood129@gmail.com"`, `email_verified: false`) attempts `set /storeSettings/main`.
9. Signed-in non-admin user attempts `create /customProducts/bat-hack`.
10. Signed-in non-admin user attempts `write /admins/{ownUid}`.
11. Signed-in user attempts `create /reviews/rev-bad` with `rating: 99` or `comment` > 1000 chars.
12. Any user attempts `create /orders/<200-char-invalid-id$!>` (ID poisoning).
