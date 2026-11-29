This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

// ==================== ENUMS ====================

enum UserStatus {
PENDING_VERIFICATION
ACTIVE
SUSPENDED
DELETED
}

enum AdminRole {
STAFF
ADMIN
SUPER_ADMIN
USER
}

enum AuthTokenType {
EMAIL_VERIFICATION
PASSWORD_RESET
}

enum ModerationStatus {
PENDING
APPROVED
REJECTED
}

enum PrivacyLevel {
PUBLIC
REGISTERED
SUBSCRIBERS
CONNECTIONS
PRIVATE
}

enum Gender {
MALE
FEMALE
OTHER
PREFER_NOT_TO_SAY
}

enum InterestStatus {
PENDING
ACCEPTED
DECLINED
CANCELLED
}

enum ReportStatus {
OPEN
REVIEWING
RESOLVED
DISMISSED
}

enum SubscriptionStatus {
PENDING
ACTIVE
EXPIRED
CANCELLED
}

enum PaymentProvider {
RAZORPAY
STRIPE
}

enum PaymentStatus {
PENDING
SUCCESS
FAILED
REFUNDED
PARTIALLY_REFUNDED
}

enum PaymentPurpose {
SUBSCRIPTION
PROFILE_UNLOCK
PRODUCT_ORDER
BOOKING
}

enum RefundStatus {
PENDING
SUCCESS
FAILED
}

enum OrderStatus {
PENDING
CONFIRMED
SHIPPED
DELIVERED
CANCELLED
RETURNED
}

enum BookingStatus {
PENDING
CONFIRMED
COMPLETED
CANCELLED
}

enum DiscountType {
PERCENTAGE
FIXED_AMOUNT
}

// ==================== AUTHENTICATION ====================

model User {
id String @id @default(cuid())

email String @unique
passwordHash String
emailVerified DateTime?
isVerified Boolean

status UserStatus @default(PENDING_VERIFICATION)
role String

sessions Session[]
authTokens AuthToken[]

mprofile MatrimonialProfile?
profile UserProfile?
birthDetails BirthDetails?
addresses Address[]
wishlists Wishlist[]
orders Order[]
subscriptions Subscription[]
bookings Booking[]
payments Payment[]
profileUnlocks ProfileUnlock[]
discountUsages DiscountUsage[]

sentInterests Interest[] @relation("SentInterests")
receivedInterests Interest[] @relation("ReceivedInterests")

sentReports ProfileReport[] @relation("ReportSender")
handledReports ProfileReport[] @relation("ReportHandler")

blocks ProfileBlock[] @relation("BlockSender")
blockedBy ProfileBlock[] @relation("BlockReceiver")

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

@@index([status])
}

model Session {
id String @id @default(cuid())
tokenHash String @unique
userId String
expiresAt DateTime
revokedAt DateTime?
createdAt DateTime @default(now())

user User @relation(fields: [userId], references: [id], onDelete: Cascade)

@@index([userId, expiresAt])
}

model AuthToken {
id String @id @default(cuid())
tokenHash String @unique
userId String
type AuthTokenType
expiresAt DateTime
usedAt DateTime?
attempts Int @default(0)
createdAt DateTime @default(now())

user User @relation(fields: [userId], references: [id], onDelete: Cascade)

@@index([userId, type])
@@index([expiresAt])
}

// ==================== ADMIN AND STAFF ====================

model Admin {
id String @id @default(cuid())
name String
email String @unique
passwordHash String
role AdminRole @default(STAFF)
status UserStatus @default(PENDING_VERIFICATION)
emailVerified DateTime?

// An Admin can create Staff accounts.
createdByAdminId String?
createdBy Admin? @relation("AdminCreatedBy", fields: [createdByAdminId], references: [id], onDelete: SetNull)
createdAdmins Admin[] @relation("AdminCreatedBy")

sessions AdminSession[]
authTokens AdminAuthToken[]
auditLogs AuditLog[] @relation("AuditActor")

approvedProfiles MatrimonialProfile[] @relation("ProfileApprover")
reviewedPhotos ProfilePhoto[] @relation("PhotoReviewer")
handledReports ProfileReport[] @relation("AdminReportHandler")

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

@@index([role, status])
@@index([createdByAdminId])
}

model AdminSession {
id String @id @default(cuid())
tokenHash String @unique
adminId String
expiresAt DateTime
revokedAt DateTime?
createdAt DateTime @default(now())

admin Admin @relation(fields: [adminId], references: [id], onDelete: Cascade)

@@index([adminId, expiresAt])
}

model AdminAuthToken {
id String @id @default(cuid())
tokenHash String @unique
adminId String
type AuthTokenType
expiresAt DateTime
usedAt DateTime?
attempts Int @default(0)
createdAt DateTime @default(now())

admin Admin @relation(fields: [adminId], references: [id], onDelete: Cascade)

@@index([adminId, type])
@@index([expiresAt])
}

// ==================== MATRIMONIAL PROFILES ====================

model UserProfile {
id String @id @default(cuid())
userId String @unique
displayName String
gender Gender

phone String?
contactEmail String

user User @relation(fields: [userId], references: [id], onDelete: Cascade)

photos ProfilePhoto[]
birthDetails BirthDetails? @relation(fields: [birthDetailsId], references: [id])

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

birthDetailsId String?
}

model MatrimonialProfile {
id String @id @default(cuid())
userId String @unique
displayName String
gender Gender

heightCm Int?
religion String?
caste String?
education String?
profession String?
income Int?
city String?
country String?
bio String?

phone String?
contactEmail String?
familyDetails String?

phonePrivacy PrivacyLevel @default(PRIVATE)
emailPrivacy PrivacyLevel @default(PRIVATE)
familyDetailsPrivacy PrivacyLevel @default(PRIVATE)

moderationStatus ModerationStatus @default(PENDING)
approvedAt DateTime?
approvedByAdminId String?

user User @relation(fields: [userId], references: [id], onDelete: Cascade)

approvedBy Admin? @relation("ProfileApprover", fields: [approvedByAdminId], references: [id], onDelete: SetNull)

photos ProfilePhoto[]
preferences PartnerPreference?
interestsReceived Interest[] @relation("InterestReceiverProfile")
interestsSent Interest[] @relation("InterestSenderProfile")
reports ProfileReport[]
blocksReceived ProfileBlock[] @relation("BlockedProfile")
birthDetails BirthDetails?
kundalis Kundali[]
unlocks ProfileUnlock[]

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

@@index([moderationStatus, city])
@@index([gender, city])
@@index([religion])
}

model ProfilePhoto {
id String @id @default(cuid())
profileId String
imageUrl String
isPrimary Boolean @default(false)
status ModerationStatus @default(PENDING)

reviewedByAdminId String?
reviewedAt DateTime?

profile MatrimonialProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)

reviewedBy Admin? @relation("PhotoReviewer", fields: [reviewedByAdminId], references: [id], onDelete: SetNull)

createdAt DateTime @default(now())
userProfile UserProfile? @relation(fields: [userProfileId], references: [id])
userProfileId String?

@@index([profileId, status])
}

model PartnerPreference {
id String @id @default(cuid())
profileId String @unique

minAge Int?
maxAge Int?
minHeightCm Int?
maxHeightCm Int?

preferredCity String?
preferredReligion String?
preferredEducation String?

profile MatrimonialProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)
}

model Interest {
id String @id @default(cuid())
senderUserId String
receiverUserId String
senderProfileId String
receiverProfileId String
status InterestStatus @default(PENDING)
message String?

senderUser User @relation("SentInterests", fields: [senderUserId], references: [id], onDelete: Cascade)

receiverUser User @relation("ReceivedInterests", fields: [receiverUserId], references: [id], onDelete: Cascade)

senderProfile MatrimonialProfile @relation("InterestSenderProfile", fields: [senderProfileId], references: [id], onDelete: Cascade)

receiverProfile MatrimonialProfile @relation("InterestReceiverProfile", fields: [receiverProfileId], references: [id], onDelete: Cascade)

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

@@unique([senderUserId, receiverUserId])
@@index([receiverUserId, status])
}

model ProfileBlock {
id String @id @default(cuid())
blockerUserId String
blockedUserId String
blockedProfileId String
createdAt DateTime @default(now())

blocker User @relation("BlockSender", fields: [blockerUserId], references: [id], onDelete: Cascade)

blocked User @relation("BlockReceiver", fields: [blockedUserId], references: [id], onDelete: Cascade)

profile MatrimonialProfile @relation("BlockedProfile", fields: [blockedProfileId], references: [id], onDelete: Cascade)

@@unique([blockerUserId, blockedUserId])
}

model ProfileReport {
id String @id @default(cuid())
reporterUserId String
profileId String
reason String
status ReportStatus @default(OPEN)
handledByUserId String?
handledByAdminId String?
staffNote String?
createdAt DateTime @default(now())
resolvedAt DateTime?

reporter User @relation("ReportSender", fields: [reporterUserId], references: [id], onDelete: Cascade)

profile MatrimonialProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)

handler User? @relation("ReportHandler", fields: [handledByUserId], references: [id], onDelete: SetNull)

handledByAdmin Admin? @relation("AdminReportHandler", fields: [handledByAdminId], references: [id], onDelete: SetNull)

@@index([status, createdAt])
}

// ==================== PRIVATE BIRTH DETAILS ====================

model BirthDetails {
id String @id @default(cuid())
userId String @unique
profileId String? @unique
birthDate DateTime
birthTime String?
birthPlace String
latitude Float?
longitude Float?
timeZone String?

user User @relation(fields: [userId], references: [id], onDelete: Cascade)

profile MatrimonialProfile? @relation(fields: [profileId], references: [id], onDelete: SetNull)

kundalis Kundali[]

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt
userProfiles UserProfile[]
}

// ==================== KUNDALI ====================

model Kundali {
id String @id @default(cuid())
profileId String?
birthDetailsId String
chartData Json
dashaData Json?
doshaData Json?
ayanamsa String
houseSystem String
computedAt DateTime @default(now())

profile MatrimonialProfile? @relation(fields: [profileId], references: [id], onDelete: SetNull)

birthDetails BirthDetails @relation(fields: [birthDetailsId], references: [id], onDelete: Cascade)

matchesAsFirst KundaliMatch[] @relation("FirstKundali")
matchesAsSecond KundaliMatch[] @relation("SecondKundali")

@@index([birthDetailsId, computedAt])
}

model KundaliMatch {
id String @id @default(cuid())
firstKundaliId String
secondKundaliId String
score Float
details Json?
computedAt DateTime @default(now())

firstKundali Kundali @relation("FirstKundali", fields: [firstKundaliId], references: [id], onDelete: Cascade)

secondKundali Kundali @relation("SecondKundali", fields: [secondKundaliId], references: [id], onDelete: Cascade)

@@unique([firstKundaliId, secondKundaliId])
}

// ==================== SUBSCRIPTIONS ====================

model SubscriptionPlan {
id String @id @default(cuid())
name String @unique
description String?
price Int
durationDays Int
isActive Boolean @default(true)

features SubscriptionPlanFeature[]
subscriptions Subscription[]

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt
}

model SubscriptionPlanFeature {
id String @id @default(cuid())
planId String
featureKey String
usageLimit Int?

plan SubscriptionPlan @relation(fields: [planId], references: [id], onDelete: Cascade)

@@unique([planId, featureKey])
}

model Subscription {
id String @id @default(cuid())
userId String
planId String
status SubscriptionStatus @default(PENDING)
startedAt DateTime?
expiresAt DateTime?
cancelledAt DateTime?

user User @relation(fields: [userId], references: [id], onDelete: Restrict)

plan SubscriptionPlan @relation(fields: [planId], references: [id], onDelete: Restrict)

usage SubscriptionUsage[]
payments Payment[]

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

@@index([userId, status])
@@index([expiresAt])
}

model SubscriptionUsage {
id String @id @default(cuid())
subscriptionId String
featureKey String
periodStart DateTime
periodEnd DateTime
usedCount Int @default(0)

subscription Subscription @relation(fields: [subscriptionId], references: [id], onDelete: Cascade)

@@unique([subscriptionId, featureKey, periodStart])
}

// ==================== PROFILE UNLOCKS ====================

model ProfileUnlock {
id String @id @default(cuid())
userId String
profileId String
unlockedAt DateTime @default(now())
expiresAt DateTime?

user User @relation(fields: [userId], references: [id], onDelete: Cascade)

profile MatrimonialProfile @relation(fields: [profileId], references: [id], onDelete: Cascade)

payments Payment[]

@@unique([userId, profileId])
}

// ==================== PRODUCTS ====================

model Category {
id String @id @default(cuid())
name String @unique
description String?
products Product[]
createdAt DateTime @default(now())
}

model Product {
id String @id @default(cuid())
categoryId String?
name String
description String?
price Int
stock Int @default(0)
imageUrl String?
isActive Boolean @default(true)

category Category? @relation(fields: [categoryId], references: [id], onDelete: SetNull)
orderItems OrderItem[]
wishlists Wishlist[]

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

@@index([categoryId, isActive])
}

model Wishlist {
id String @id @default(cuid())
userId String
productId String
createdAt DateTime @default(now())

user User @relation(fields: [userId], references: [id], onDelete: Cascade)

product Product @relation(fields: [productId], references: [id], onDelete: Cascade)

@@unique([userId, productId])
}

// ==================== ADDRESSES AND ORDERS ====================

model Address {
id String @id @default(cuid())
userId String
name String
phone String
addressLine1 String
addressLine2 String?
city String
state String
postalCode String
country String @default("India")
isDefault Boolean @default(false)

user User @relation(fields: [userId], references: [id], onDelete: Cascade)

orders Order[]

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

@@index([userId])
}

model Order {
id String @id @default(cuid())
userId String
addressId String?
status OrderStatus @default(PENDING)
totalAmount Int

// Snapshot of the delivery address at checkout.
shippingAddress Json

user User @relation(fields: [userId], references: [id], onDelete: Restrict)

address Address? @relation(fields: [addressId], references: [id], onDelete: SetNull)

items OrderItem[]
payments Payment[]

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

@@index([userId, status])
}

model OrderItem {
id String @id @default(cuid())
orderId String
productId String?
productName String
quantity Int
priceAtPurchase Int

order Order @relation(fields: [orderId], references: [id], onDelete: Cascade)

product Product? @relation(fields: [productId], references: [id], onDelete: SetNull)
}

// ==================== PAYMENTS AND REFUNDS ====================

model Payment {
id String @id @default(cuid())
userId String
purpose PaymentPurpose
provider PaymentProvider
status PaymentStatus @default(PENDING)
amount Int
currency String @default("INR")

providerOrderId String?
providerPaymentId String? @unique
providerSignature String?

orderId String?
subscriptionId String?
profileUnlockId String?
bookingId String?

webhookVerifiedAt DateTime?

user User @relation(fields: [userId], references: [id], onDelete: Restrict)

order Order? @relation(fields: [orderId], references: [id], onDelete: Restrict)

subscription Subscription? @relation(fields: [subscriptionId], references: [id], onDelete: Restrict)

profileUnlock ProfileUnlock? @relation(fields: [profileUnlockId], references: [id], onDelete: Restrict)

booking Booking? @relation(fields: [bookingId], references: [id], onDelete: Restrict)

refunds Refund[]

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

@@index([userId, status])
@@index([provider, providerOrderId])
}

model Refund {
id String @id @default(cuid())
paymentId String
amount Int
status RefundStatus @default(PENDING)
providerRefundId String? @unique
reason String?
createdAt DateTime @default(now())

payment Payment @relation(fields: [paymentId], references: [id], onDelete: Restrict)

@@index([paymentId, status])
}

// ==================== ASTROLOGY SERVICES AND BOOKINGS ====================

model AstrologyService {
id String @id @default(cuid())
name String
description String?
price Int
durationMinutes Int?
isActive Boolean @default(true)

bookings Booking[]

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt
}

model Booking {
id String @id @default(cuid())
userId String
serviceId String
status BookingStatus @default(PENDING)
scheduledAt DateTime?
notes String?
priceAtBooking Int

user User @relation(fields: [userId], references: [id], onDelete: Restrict)

service AstrologyService @relation(fields: [serviceId], references: [id], onDelete: Restrict)

payments Payment[]

createdAt DateTime @default(now())
updatedAt DateTime @updatedAt

@@index([userId, status])
@@index([scheduledAt])
}

// ==================== DISCOUNTS ====================

model Discount {
id String @id @default(cuid())
code String @unique
type DiscountType
value Int
maxUses Int?
usedCount Int @default(0)
startsAt DateTime?
expiresAt DateTime?
isActive Boolean @default(true)

usages DiscountUsage[]

createdAt DateTime @default(now())
}

model DiscountUsage {
id String @id @default(cuid())
discountId String
userId String
usedAt DateTime @default(now())

discount Discount @relation(fields: [discountId], references: [id], onDelete: Restrict)

user User @relation(fields: [userId], references: [id], onDelete: Restrict)

@@unique([discountId, userId])
}

// ==================== ADMIN AUDIT LOG ====================

model AuditLog {
id String @id @default(cuid())
actorId String
action String
targetType String
targetId String
reason String?
details Json?
createdAt DateTime @default(now())

actor Admin @relation("AuditActor", fields: [actorId], references: [id], onDelete: Restrict)

@@index([actorId, createdAt])
@@index([targetType, targetId])
}
