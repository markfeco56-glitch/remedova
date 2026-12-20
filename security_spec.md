# REMEDOVA Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Identity & Role Separation**: Admin privileges live exclusively in `/admins/{userId}` or the bootstrapped verified admin email (`markfeco56@gmail.com` with `email_verified == true`). `/users/{userId}` stores zero role/privilege fields.
2. **PII Isolation**: User profiles (`/users/{userId}`), service requests (`/service_requests/{requestId}`), and file metadata (`/files/{fileId}`) contain PII and are strictly readable only by the owning user (`ownerId == request.auth.uid`) or a verified admin (`isAdmin()`).
3. **Unauthenticated Intake Hardening**: Public corporate visitors may create a `/service_requests/{requestId}` document only with `ownerId == 'anonymous'`, `status == 'new'`, `adminNotes == ''`, server timestamps equal to `request.time`, and strict field/size allowlists. They cannot read, list, update, or delete requests.
4. **Immutable Ownership & Timestamps**: `ownerId`, `referenceId`, `uid`, `actorUid`, and `createdAt` can never change on update. `updatedAt` must equal `request.time`.
5. **Terminal / Workflow Protection**: Regular users cannot update or delete service requests, CMS content, files, or admin records. Activity logs (`/activity_logs/{logId}`) are strictly append-only (no updates or deletes, even by admins).
6. **Public CMS Isolation**: Unauthenticated visitors may only read `/content_items/{itemId}` where `status == 'published'`. Drafts are strictly restricted to verified admins.
7. **Path & Value Hardening**: All document IDs must satisfy `^[a-zA-Z0-9_\-]+$` (max 128 chars). Every string field enforces explicit `.size()` bounds.

## 2. The "Dirty Dozen" Attack Payloads
1. **Self-Admin Escalation**: Regular user attempts `CREATE /admins/{ownUid}` with `{ uid: ownUid, email: "user@example.com", grantedBy: ownUid, createdAt: serverTimestamp() }`. Expected: `PERMISSION_DENIED`.
2. **Shadow Role Field on Profile**: Regular user attempts `CREATE /users/{ownUid}` with extra ghost field `{ isAdmin: true, role: "admin" }`. Expected: `PERMISSION_DENIED`.
3. **Email Spoofing**: Caller with `email: "markfeco56@gmail.com"` and `email_verified: false` attempts `LIST /service_requests`. Expected: `PERMISSION_DENIED`.
4. **Cross-User PII Read**: Signed-in User B attempts `GET /users/{userA_uid}`. Expected: `PERMISSION_DENIED`.
5. **Blanket List Scraping**: Signed-in non-admin attempts `LIST /service_requests` without filtering `where('ownerId', '==', auth.uid)`. Expected: `PERMISSION_DENIED`.
6. **Forged Intake Status**: Anonymous visitor attempts `CREATE /service_requests/{id}` with `status: "approved"` or `adminNotes: "Approved by VIP"`. Expected: `PERMISSION_DENIED`.
7. **Spoofed Owner on Intake**: Signed-in User A attempts `CREATE /service_requests/{id}` with `ownerId: "userB_uid"`. Expected: `PERMISSION_DENIED`.
8. **Timestamp Tampering**: Caller attempts `CREATE /service_requests/{id}` with client-supplied `createdAt: "2020-01-01T00:00:00Z"`. Expected: `PERMISSION_DENIED`.
9. **ID Poisoning**: Caller attempts `CREATE /content_items/{1500_char_id}` or ID with spaces/slashes. Expected: `PERMISSION_DENIED`.
10. **Value Poisoning on Update**: Admin or user attempts `UPDATE /content_items/{id}` with `titleEn: 12345` or 100 KB `bodyEn`. Expected: `PERMISSION_DENIED`.
11. **Audit Log Tampering**: Admin attempts `UPDATE` or `DELETE` on `/activity_logs/{id}`. Expected: `PERMISSION_DENIED`.
12. **Draft Content Leak**: Unauthenticated visitor attempts `GET /content_items/{draftId}` where `status == 'draft'`. Expected: `PERMISSION_DENIED`.
