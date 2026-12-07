# Ai đang đọc ghi bảng `users` trong Backend

Ticket: [04](../issues/04-users-table-access.md). Đầu ra là đầu vào cho ticket 05. Chỉ nêu sự kiện, không đề xuất chủ sở hữu hay phương án.

Nguồn: `be-demo` nhánh đang checkout trong workspace, quét `be-demo/src` và `be-demo/prisma`. Đường dẫn dưới đây tương đối với `be-demo/`. Ngày quét: 2026-12-01.

## 1. Kết luận ngắn

- Trong `src/`, mọi truy cập Prisma `user` (đọc, ghi, khoá dòng bằng SQL thô) nằm trong ba file `infrastructure/prisma-*.repository.ts` của module `identity`, ở ba thư mục feature `auth`, `internal-account`, `access`. Không module nào ngoài `identity` chạm model `user`.
- Cả ba là adapter của một Persistence Port của chính feature đó. Không có chỗ nào trong `src/` gọi Prisma `user` trực tiếp từ `application/`, controller hay guard.
- Ngoài `src/`: `prisma/seed.ts` gọi Prisma `user.upsert` trực tiếp (script seed, không qua Port).
- Ba feature cùng ghi bảng `users`; cột nào do feature nào ghi ở mục 3.
- Module khác (cart, checkout, voucher, inventory, catalog, audit) chỉ ghi cột khoá ngoại `userId` / `actorUserId` / `createdById` trong bảng của chúng, không đọc ghi `users` (mục 5).
- Ticket đang mở be-demo#30 và #53 không thêm lệnh Prisma `user` mới theo chữ spec; một số ticket cần dữ liệu từ tài khoản (mục 6).

## 2. Mọi chỗ đọc ghi Prisma `user` trong `src/`

"Port" là lớp trừu tượng mà service gọi. Tất cả cùng một cách gọi: adapter dùng `this.txHost.tx.user.*` (Prisma qua `TransactionHost`).

### 2.1 `identity/auth`: `src/modules/identity/auth/infrastructure/prisma-account.repository.ts`

Port: `AccountRepository` (`auth/application/ports/account.repository.ts`).

| Dòng | Hàm | Đọc/Ghi | Cột | Người gọi |
|---|---|---|---|---|
| 25 | `findByEmail` | đọc | tất cả cột (không `select`) | `registration`, `session`, `email-verification` (2 chỗ), `password-reset` |
| 29 | `findByGoogleSubjectOrEmail` | đọc | tất cả cột; lọc `google_subject`, `email` | `google-login` |
| 33 | `getById` | đọc | tất cả cột | `account-profile` (2 chỗ) |
| 37 | `findSessionState` | đọc | `session_version`, `role` | `auth/presentation/jwt.strategy.ts:30` |
| 42 | `createCustomer` | ghi (tạo) | `email`, `password_hash`, `full_name`, `phone`, `email_verified_at`, `google_subject`; cố định `role='CUSTOMER'`, `status='ACTIVE'` | `registration`, `google-login` |
| 54 | `updateLoginState` | ghi | `failed_login_count`, `failed_login_started_at`, `locked_until`, `lock_cycles_24h`, `lock_cycles_started_at` | `session` (2 chỗ) |
| 58 | `clearLoginLock` | ghi | `failed_login_count`, `failed_login_started_at`, `locked_until` | `session` |
| 65 | `linkGoogleSubject` | ghi | `google_subject` | `google-login` |
| 69 | `markEmailVerified` | ghi | `email_verified_at` | `email-verification` |
| 73 | `setPasswordHash` | ghi | `password_hash` | `password-reset` |
| 77 | `updateCustomerProfile` | ghi | `full_name`, `phone`, `interface_locale`, `email_locale` (điều kiện `role = 'CUSTOMER'`) | `account-profile` (`PATCH /me`) |

Cùng file còn đọc ghi `customer_addresses` (dòng 80 đến 106), không thuộc `users`.

Quan hệ qua model khác trong cùng feature: `auth/infrastructure/prisma-auth-token.repository.ts:65`, `refreshToken.findUnique({ include: { user: true } })`, đọc tất cả cột `users` cùng dòng token; người gọi `auth/application/session.service.ts:99`.

### 2.2 `identity/internal-account`: `src/modules/identity/internal-account/infrastructure/prisma-staff-account.repository.ts`

Port: `StaffAccountRepository` (`internal-account/application/ports/staff-account.repository.ts`).

| Dòng | Hàm | Đọc/Ghi | Cột | Người gọi |
|---|---|---|---|---|
| 45 | `emailExists` | đọc | `id` (lọc `email`) | `internal-account.service.ts:54` |
| 55 | `hasActiveAdmin` | đọc (qua `userRole`, điều kiện lồng `user: { status: 'ACTIVE' }`) | `status` | `internal-account.service.ts:61` |
| 63 đến 78 | `create` | ghi (tạo) | `email`, `password_hash`, `full_name`, `phone` (cố định `'0000000000'`), `role`, `status='ACTIVE'`, `email_verified_at`; ghi lồng `userRoles.create` (dòng 76, bảng `user_roles`) | `internal-account.service.ts:63`, lệnh CLI `cli/create-admin.command.ts:72` |
| 89 đến 94 | `findStaffPage` | đọc | tất cả cột, lọc `role='STAFF'`, include `userRoles` | `internal-account.service.ts:93` |
| 101 | `findStaff` (khoá) | đọc, SQL thô `SELECT id FROM users WHERE id = ... FOR UPDATE` | `id` | `internal-account.service.ts:131` (`lockForUpdate`) |
| 102 | `findStaff` | đọc | tất cả cột, lọc `role='STAFF'`, include `userRoles` | `internal-account.service.ts:85, 89, 98, 131` |
| 107 | `updateName` | ghi | `full_name` | `internal-account.service.ts:101` |
| 112 đến 118 | `updateStatus` | ghi | `status`; `session_version` tăng 1 khi `DISABLED` | `internal-account.service.ts:137` |

`toModel` (dòng 26 đến 36) chỉ đưa ra ngoài Port `id`, `email`, `full_name`, `status`, `created_at`, `updated_at` và danh sách Vai trò.

### 2.3 `identity/access`: `src/modules/identity/access/infrastructure/prisma-role.repository.ts`

Port: `RoleRepository` (`access/application/ports/role.repository.ts`). Repository này chủ yếu quản `roles`, `role_permissions`, `user_roles`.

| Dòng | Hàm | Đọc/Ghi | Cột | Người gọi |
|---|---|---|---|---|
| 116 | `hasOtherHolder` | đọc (qua `userRole`, điều kiện lồng `user: { status: 'ACTIVE' }`, chỉ khi `activeOnly`) | `status` | `account-role.service.ts:44, 73` |
| 131 | `findInternalAccount` (khoá) | đọc, SQL thô `SELECT id FROM users WHERE id = ... FOR UPDATE` | `id` | `account-role.service.ts:39, 67` (`lockForUpdate`) |
| 132 | `findInternalAccount` | đọc | `id`, `status`; lọc `role IN ('STAFF','ADMIN')` | `account-role.service.ts:31, 39, 67` |
| 165 | `endSessions` | ghi (`updateMany`) | `session_version` (tăng 1) | `access.service.ts:114`, `account-role.service.ts:49, 79` |

`userRole.*` ở file này (dòng 110, 115, 122, 136, 148, 156, 160) đọc ghi bảng `user_roles` theo `userId`, không chạm `users`.

### 2.4 Ngoài `src/`

| Vị trí | Đọc/Ghi | Cột | Cách gọi |
|---|---|---|---|
| `prisma/seed.ts:39` | ghi (`user.upsert` theo `email`; nhánh `update` chỉ đổi `role`) | `email`, `password_hash`, `full_name`, `phone`, `role`, `status`, `email_verified_at` | Prisma trực tiếp, không qua Port; ngay sau đó `prisma.userRole.upsert` |

`scripts/` không có truy cập `user`. Thư mục `test/` không nằm trong phạm vi quét.

### 2.5 Những chỗ không có

- `$queryRaw` / `$executeRaw` trên `users`: chỉ hai chỗ khoá dòng ở 2.2 (dòng 101) và 2.3 (dòng 131). Các `$queryRaw` khác trong `src/` khoá bảng khác (`checkout_quotes`, `carts`, `vouchers`, `inventory`, `product_variants`, `roles`) hoặc là `SELECT 1`.
- `src/security/authorization/ownership/ownership.guard.ts` nhận `PrismaService` để đưa cho callback `fetch`, nhưng `@OwnedResource` chưa có nơi dùng nào trong `src/modules`.
- `cart.module.ts` và `inventory.module.ts` import `IdentityModule`; không tìm thấy chỗ nào hai module này gọi Port hay service của `identity` ngoài việc import module. `cli/create-admin.command.ts` gọi `InternalAccountService.create`.

## 3. Cột của `users` và feature ghi từng cột

Nguồn cột: `prisma/schema/identity.prisma:14` đến `:53`, `@@map("users")`. Ba feature dưới đây đều thuộc module `identity`.

| Cột (Prisma / DB) | `auth` | `internal-account` | `access` | seed |
|---|---|---|---|---|
| `id` | tạo (mặc định uuid) | tạo | | tạo |
| `email` | tạo | tạo | | tạo |
| `passwordHash` / `password_hash` | tạo, `setPasswordHash` | tạo | | tạo |
| `fullName` / `full_name` | tạo, `updateCustomerProfile` | tạo, `updateName` | | tạo |
| `phone` | tạo, `updateCustomerProfile` | tạo (cố định `'0000000000'`) | | tạo |
| `role` | tạo (`CUSTOMER`) | tạo (`STAFF`/`ADMIN`) | | tạo; `update` đổi thành `ADMIN` |
| `status` | tạo (`ACTIVE`) | tạo (`ACTIVE`), `updateStatus` | | tạo |
| `sessionVersion` / `session_version` | | `updateStatus` (tăng khi `DISABLED`) | `endSessions` (tăng) | |
| `emailVerifiedAt` / `email_verified_at` | tạo, `markEmailVerified` | tạo | | tạo |
| `interfaceLocale` / `interface_locale` | `updateCustomerProfile` (lúc tạo dùng mặc định `vi`) | | | |
| `emailLocale` / `email_locale` | `updateCustomerProfile` (lúc tạo dùng mặc định `vi`) | | | |
| `googleSubject` / `google_subject` | tạo, `linkGoogleSubject` | | | |
| `failedLoginCount` / `failed_login_count` | `updateLoginState`, `clearLoginLock` | | | |
| `failedLoginStartedAt` / `failed_login_started_at` | `updateLoginState`, `clearLoginLock` | | | |
| `lockedUntil` / `locked_until` | `updateLoginState`, `clearLoginLock` | | | |
| `lockCycles24h` / `lock_cycles_24h` | `updateLoginState` | | | |
| `lockCyclesStartedAt` / `lock_cycles_started_at` | `updateLoginState` | | | |
| `createdAt` / `created_at` | mặc định `now()` | mặc định `now()` | | mặc định |
| `updatedAt` / `updated_at` | `@updatedAt`, tự đổi theo mọi lần ghi | như `auth` | như `auth` | như `auth` |

- Cột nhiều feature cùng ghi: `session_version` (`internal-account`, `access`); `email`, `password_hash`, `phone`, `role`, `email_verified_at` (`auth` và `internal-account`, cùng lúc tạo); `full_name` và `status` (`auth` tạo, `internal-account` còn sửa).
- Cột chỉ `auth` ghi: nhóm khoá đăng nhập, `google_subject`, hai locale.
- Đọc: `access` chỉ đọc `id`, `status`, `role`; `internal-account` đọc toàn bộ cột nhưng chỉ đưa ra 6 cột; `auth` đọc toàn bộ cột (kể cả `password_hash`).

## 4. Quan hệ đi qua model khác

`users` là đầu quan hệ của 14 model (`prisma/schema/identity.prisma:37` đến `:50`). Truy cập qua quan hệ trong `src/`:

| Vị trí | Model gốc | Kiểu | Chi tiết |
|---|---|---|---|
| `auth/infrastructure/prisma-auth-token.repository.ts:65` | `refreshToken` | đọc, `include: { user: true }` | toàn bộ cột `users` |
| `internal-account/infrastructure/prisma-staff-account.repository.ts:55` | `userRole` | đọc, điều kiện lồng `user: { status }` | `status` |
| `internal-account/infrastructure/prisma-staff-account.repository.ts:76` | `user` | ghi lồng `userRoles.create` | ghi `user_roles` cùng lúc tạo `users` |
| `access/infrastructure/prisma-role.repository.ts:116` | `userRole` | đọc, điều kiện lồng `user: { status }` | `status` |

Không có `connect: { user }`, `include: { user }` hay điều kiện `user: {` trong `orders`, `carts`, `vouchers`, `inventory`, `checkout`, `catalog` (đã grep `\buser: ` trên `src/`, trừ `generated/`). `session-issuer.service.ts:10, 28` có thuộc tính tên `user` nhưng là đối tượng phản hồi, không phải Prisma.

## 5. Cột khoá ngoại trỏ về `users` (ghi ở bảng khác)

Không phải truy cập bảng `users`, nhưng là ràng buộc lên `users`. Nguồn: `prisma/schema/schema.prisma`, `prisma/schema/identity.prisma`.

| Model | Cột FK | `onDelete` | Dòng schema |
|---|---|---|---|
| `CustomerAddress` | `userId` | Cascade | `identity.prisma:69` |
| `RefreshToken` | `userId` | Cascade | `identity.prisma:83` |
| `PasswordResetToken` | `userId` | Cascade | `identity.prisma:96` |
| `EmailVerificationToken` | `userId` | Cascade | `identity.prisma:110` |
| `UserRole` | `userId` | Cascade | `identity.prisma:148` |
| `SalePrice` | `createdById` | Restrict | `schema.prisma:163` |
| `Voucher` | `createdById` | Restrict | `schema.prisma:192` |
| `InventoryMovement` | `actorUserId` | Restrict | `schema.prisma:256` |
| `InventoryStockCount` | `actorUserId` | Restrict | `schema.prisma:274` |
| `Cart` | `userId` (nullable) | Cascade | `schema.prisma:289` |
| `Order` | `userId` (nullable) | Restrict | `schema.prisma:337` |
| `CheckoutQuote` | `userId` (nullable) | Restrict | `schema.prisma:399` |
| `VoucherUsage` | `userId` (nullable) | Restrict | `schema.prisma:432` |
| `AuditLog` | `actorUserId` (nullable) | Restrict | `schema.prisma:453` |

## 6. Ticket đang mở: nơi đọc ghi dữ liệu người dùng dự kiến

Quét `be-demo/docs/plan/tasks/todo/*/spec.md`. Chỉ ghi điều spec viết ra.

| Ticket | Điều spec nêu | Liên quan tới `users` theo chữ spec |
|---|---|---|
| `30-buyer-order-access` (blocked-by 28, 37) | Khách hàng xem lịch sử đơn; gắn Guest Order vào tài khoản chỉ theo email đã xác thực; khi email được xác thực qua email hoặc Google login thì gắn Guest Order đủ điều kiện cùng email | Cần email đã xác thực (`email`, `email_verified_at`) tại hai điểm đang có: `email-verification` (`markEmailVerified`) và `google-login`. Việc gắn ghi `orders.user_id`, không ghi `users`. Spec không nêu cột mới và không nêu lấy dữ liệu qua đường nào. |
| `53-staff-cod-order-operations` (blocked-by 17, 27, 28, 41, 51) | Staff xem, xác nhận, đóng gói, huỷ đơn COD; mỗi thao tác ghi audit gồm người thực hiện; quyền theo RBAC | Ghi `audit_logs.actor_user_id` (FK). Đơn Hoàn hàng trước của cùng số điện thoại tra theo số điện thoại của đơn. Spec không nêu đọc ghi bảng `users`. |
| `54-google-login-lock-check` | Google login từ chối khi `lockedUntil > now` | Đọc cột đã có `locked_until` trong `GoogleLoginService` (đã ở `auth`); spec còn để ngỏ có xoá bộ đếm đăng nhập sai (`failed_login_*`) khi Google login hay không. |
| `35-order-notifications` | Ngôn ngữ email theo Khách hàng đã chọn hoặc locale lúc checkout | Cần `email_locale` (và email) của tài khoản khi gửi; spec không nêu đọc qua đâu. |
| `36-compliance-operations-reporting` | Consent khi đăng ký; ErasureRequest và ẩn danh; log truy cập khi mở chi tiết Khách hàng | Xoá hoặc ẩn danh tài khoản sẽ ghi các cột định danh của `users`; mở chi tiết Khách hàng đọc `users`. Spec không nêu cột cụ thể. |
| `62-identity-e2e-gaps` | E2E `PATCH /me` (ghi `full_name`, `phone`, `interface_locale`, `email_locale`), Google, Vai trò | Không đổi `src/`; chỉ thêm test trên đường đã có. |
| `57-users-table-ownership` | Ticket chờ ticket 05: liệt kê, chọn phương án, ADR, chuyển code, lint | Spec viết rằng `identity/auth`, `identity/internal-account` và hồ sơ Khách hàng cùng đọc ghi `users`. Thực tế hồ sơ Khách hàng đã nằm trong `auth` (`updateCustomerProfile`, mục 2.1). |

Các ticket mở còn lại (`25`, `29`, `31`, `32`, `33`, `34`, `51`, `52`, `55`, `58` đến `61`, `63` đến `67`) không nêu đọc ghi `users` khi grep các từ khoá `users`, `tài khoản`, `google`, `locale`; `25` chỉ có user story mức sản phẩm cho hành vi đã có ở `auth`.

Kết quả: không ticket mở nào thêm lệnh Prisma `user` mới ngoài `identity` theo chữ spec. Ticket 30, 35 và một phần 36 cần dữ liệu từ tài khoản (email đã xác thực, `email_locale`, dữ liệu để ẩn danh) mà spec chưa nói lấy qua đường nào.

## 7. Quy tắc "mỗi bảng một module sở hữu" hiện có

- `docs/architecture/02-modules.md` (ma trận dữ liệu, dòng 35): `users` thuộc module `identity`, cùng `user_auth_providers`, `refresh_tokens`, `password_reset_tokens`, `email_verification_tokens`, `roles`, `role_permissions`, `user_roles`, `guest_order_sessions`.
- `docs/conventions/module-architecture-conventions.md:105`: "Chỉ module chủ sở hữu ghi/đọc bảng của nó"; dòng 100: "không module nào ghi bảng của module khác"; `IdentityModule` export `InternalAccountService` và `AccessService` (`02-modules.md` §2).
- `docs/adr/0015-one-layered-architecture-for-every-module.md`: một kiến trúc phân lớp cho mọi module, Persistence Port trong `application/`, adapter trong `infrastructure/`.
- `docs/plan/tasks/todo/57-users-table-ownership/spec.md`: coi ba feature cùng ghi `users` là trái quy tắc, chưa có ADR chọn chủ sở hữu.

Sự kiện cho ticket 05: cả ba repository ở mục 2 nằm trong cùng module `identity` (một `identity.module.ts`) nhưng thuộc ba thư mục feature khác nhau, mỗi thư mục có Port riêng cho cùng bảng `users`. `oxlint.json` chỉ cấm `application/` import `PrismaService` ("luật 2"); không tìm thấy luật lint hay test chặn `infrastructure/` của một feature gọi `tx.user`.
