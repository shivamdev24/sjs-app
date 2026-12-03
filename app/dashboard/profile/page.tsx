// import prisma from "@/lib/prisma";
// import { redirect } from "next/navigation";
// import {
//   getProfile,
//   updatePersonalInformation,
//   updateProfileAddress,
// } from "@/actions/profile";

// export const instant = false;

// const roleDescriptions: Record<string, string> = {
//   USER: "Standard customer account with access to shopping and customer services.",
//   STAFF: "Staff account for authorized operational activities.",
//   ADMIN: "Administrator account for managing platform operations.",
//   SUPER_ADMIN: "Full administrative account with the highest assigned role.",
// };

// function formatDate(date: Date | null | undefined) {
//   if (!date) return "Not available";

//   return new Intl.DateTimeFormat("en-IN", {
//     dateStyle: "medium",
//     timeStyle: "short",
//   }).format(date);
// }

// function money(value: { toString(): string } | number | null | undefined) {
//   if (value == null) return "—";

//   return new Intl.NumberFormat("en-IN", {
//     style: "currency",
//     currency: "INR",
//   }).format(Number(value));
// }

// function Status({ value }: { value: string }) {
//   const positive = [
//     "ACTIVE",
//     "PAID",
//     "DELIVERED",
//     "COMPLETED",
//     "CONFIRMED",
//   ].includes(value);

//   const negative = [
//     "SUSPENDED",
//     "DELETED",
//     "FAILED",
//     "CANCELLED",
//     "REVOKED",
//   ].includes(value);

//   return (
//     <span
//       className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
//         positive
//           ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
//           : negative
//             ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
//             : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
//       }`}
//     >
//       {value.replaceAll("_", " ")}
//     </span>
//   );
// }

// function Section({
//   title,
//   description,
//   children,
// }: {
//   title: string;
//   description?: string;
//   children: React.ReactNode;
// }) {
//   return (
//     <section className="rounded-xl border bg-card p-5 shadow-sm">
//       <div className="mb-5">
//         <h2 className="text-lg font-semibold">{title}</h2>
//         {description && (
//           <p className="mt-1 text-sm text-muted-foreground">{description}</p>
//         )}
//       </div>
//       {children}
//     </section>
//   );
// }

// function Info({ label, value }: { label: string; value: React.ReactNode }) {
//   return (
//     <div className="min-w-0 space-y-1">
//       <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
//         {label}
//       </p>
//       <div className="break-words text-sm font-medium">{value || "—"}</div>
//     </div>
//   );
// }

// export default async function ProfilePage() {
//   const currentUser = await getProfile();

//   console.log("Current User:", currentUser);

//   if (!currentUser) {
//     redirect("/login");
//   }

//   const user = await prisma.user.findUnique({
//     where: { id: currentUser.id },
//     select: {
//       id: true,
//       username: true,
//       email: true,
//       image: true,
//       role: true,
//       isActive: true,
//       emailVerified: true,
//       createdAt: true,
//       updatedAt: true,

//       profile: {
//         select: {
//           id: true,
//           name: true,
//           phone: true,
//           city: true,
//           state: true,
//           country: true,
//           postalCode: true,
//           createdAt: true,
//           updatedAt: true,

//           address: {
//             orderBy: { createdAt: "desc" },
//           },
//         },
//       },

//       sessions: {
//         where: {
//           revokedAt: null,
//           expiresAt: { gt: new Date() },
//         },
//         select: {
//           id: true,
//           createdAt: true,
//           expiresAt: true,
//         },
//         orderBy: { createdAt: "desc" },
//         take: 10,
//       },

//       orders: {
//         select: {
//           id: true,
//           orderNumber: true,
//           status: true,
//           paymentStatus: true,
//           paymentMethod: true,
//           totalAmount: true,
//           currency: true,
//           createdAt: true,
//           items: {
//             select: {
//               id: true,
//               productName: true,
//               productImage: true,
//               quantity: true,
//               totalAmount: true,
//             },
//           },
//         },
//         orderBy: { createdAt: "desc" },
//         take: 10,
//       },

//       serviceRequests: {
//         select: {
//           id: true,
//           serviceName: true,
//           status: true,
//           preferredDate: true,
//           createdAt: true,
//         },
//         orderBy: { createdAt: "desc" },
//         take: 10,
//       },

//       kundaliRecords: {
//         select: {
//           id: true,
//           fullName: true,
//           type: true,
//           birthDate: true,
//           birthPlace: true,
//           pdfUrl: true,
//           amount: true,
//           createdAt: true,
//         },
//         orderBy: { createdAt: "desc" },
//         take: 10,
//       },

//       matrimonialProfiles: {
//         select: {
//           id: true,
//           fullName: true,
//           status: true,
//           city: true,
//           state: true,
//           createdAt: true,
//           updatedAt: true,
//           purchases: {
//             select: {
//               id: true,
//               amount: true,
//               status: true,
//               createdAt: true,
//             },
//             orderBy: { createdAt: "desc" },
//             take: 5,
//           },
//         },
//         orderBy: { createdAt: "desc" },
//         take: 1,
//       },

//       matrimonialSubscriptions: {
//         select: {
//           planName: true,
//           amount: true,
//           status: true,
//           startsAt: true,
//           expiresAt: true,
//         },
//         orderBy: { startsAt: "desc" },
//         take: 1,
//       },

//       returnRequests: {
//         select: {
//           id: true,
//           reason: true,
//           status: true,
//           refundAmount: true,
//           createdAt: true,
//           order: {
//             select: {
//               orderNumber: true,
//             },
//           },
//         },
//         orderBy: { createdAt: "desc" },
//         take: 10,
//       },

//       whatsappRequests: {
//         select: {
//           id: true,
//           requestType: true,
//           status: true,
//           createdAt: true,
//         },
//         orderBy: { createdAt: "desc" },
//         take: 10,
//       },
//     },
//   });

//   if (!user) {
//     redirect("/login");
//   }
//   const matrimonialProfile = user.matrimonialProfiles[0] ?? null;

//   const matrimonialSubscription = user.matrimonialSubscriptions[0] ?? null;

//   const profile = user.profile;

//   const displayName = profile?.name || user.username || "User";

//   const initials = displayName
//     .split(" ")
//     .filter(Boolean)
//     .map((part) => part[0])
//     .slice(0, 2)
//     .join("")
//     .toUpperCase();

//   const stats = [
//     { label: "Total Orders", value: user.orders.length },
//     { label: "Service Requests", value: user.serviceRequests.length },
//     { label: "Kundali Records", value: user.kundaliRecords.length },
//     { label: "Active Sessions", value: user.sessions.length },
//   ];

//   return (
//     <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
//       {/* PAGE HEADER */}
//       <div>
//         <h1 className="text-2xl font-bold tracking-tight">My Account</h1>
//         <p className="mt-1 text-sm text-muted-foreground">
//           Manage your profile, account information, security and activities.
//         </p>
//       </div>

//       {/* USER HEADER */}
//       <div className="rounded-xl border bg-card p-6">
//         <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
//           {user.image ? (
//             <img
//               src={user.image}
//               alt={displayName}
//               className="h-20 w-20 rounded-full border object-cover"
//             />
//           ) : (
//             <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
//               {initials}
//             </div>
//           )}

//           <div className="min-w-0 flex-1">
//             <h2 className="text-xl font-bold">{displayName}</h2>
//             <p className="text-sm text-muted-foreground">{user.email}</p>
//             <div className="mt-3 flex flex-wrap gap-2">
//               <Status value={user.role} />
//               <Status value={user.isActive ? "ACTIVE" : "INACTIVE"} />
//               <Status value={user.emailVerified ? "VERIFIED" : "UNVERIFIED"} />
//             </div>
//           </div>

//           <div className="text-sm text-muted-foreground">
//             Member since
//             <p className="font-medium text-foreground">
//               {formatDate(user.createdAt)}
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* ACCOUNT STATISTICS */}
//       <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
//         {stats.map((stat) => (
//           <div key={stat.label} className="rounded-xl border bg-card p-5">
//             <p className="text-sm text-muted-foreground">{stat.label}</p>
//             <p className="mt-2 text-2xl font-bold">{stat.value}</p>
//           </div>
//         ))}
//       </div>

//       {/* PERSONAL INFORMATION */}
//       <Section
//         title="Personal Information"
//         description="Update your personal and contact information."
//       >
//         <form action={updatePersonalInformation} className="space-y-5">
//           <div className="grid gap-5 sm:grid-cols-2">
//             <div className="space-y-2">
//               <label htmlFor="name" className="text-sm font-medium">
//                 Full Name
//               </label>
//               <input
//                 id="name"
//                 name="name"
//                 defaultValue={profile?.name ?? ""}
//                 required
//                 maxLength={100}
//                 className="w-full rounded-md border bg-background px-3 py-2"
//               />
//             </div>

//             <div className="space-y-2">
//               <label htmlFor="username" className="text-sm font-medium">
//                 Username
//               </label>
//               <input
//                 id="username"
//                 value={user.username ?? ""}
//                 disabled
//                 className="w-full rounded-md border bg-muted px-3 py-2"
//               />
//             </div>

//             <div className="space-y-2">
//               <label htmlFor="email" className="text-sm font-medium">
//                 Email Address
//               </label>
//               <input
//                 id="email"
//                 type="email"
//                 value={user.email}
//                 disabled
//                 className="w-full rounded-md border bg-muted px-3 py-2"
//               />
//             </div>

//             <div className="space-y-2">
//               <label htmlFor="phone" className="text-sm font-medium">
//                 Phone Number
//               </label>
//               <input
//                 id="phone"
//                 name="phone"
//                 type="tel"
//                 defaultValue={profile?.phone ?? ""}
//                 maxLength={20}
//                 className="w-full rounded-md border bg-background px-3 py-2"
//               />
//             </div>
//           </div>

//           <button
//             type="submit"
//             className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
//           >
//             Save Personal Information
//           </button>
//         </form>
//       </Section>

//       {/* DEFAULT ADDRESS */}
//       <Section
//         title="Profile Address"
//         description="Your general contact address stored in your profile."
//       >
//         <form action={updateProfileAddress} className="space-y-5">
//           <div className="grid gap-5 sm:grid-cols-2">
//             {(
//               [
//                 ["city", "City", profile?.city],
//                 ["state", "State", profile?.state],
//                 ["country", "Country", profile?.country],
//                 ["postalCode", "Postal Code", profile?.postalCode],
//               ] as const
//             ).map(([name, label, value]) => (
//               <div key={name} className="space-y-2">
//                 <label htmlFor={name} className="text-sm font-medium">
//                   {label}
//                 </label>

//                 <input
//                   id={name}
//                   name={name}
//                   defaultValue={value ?? ""}
//                   className="w-full rounded-md border bg-background px-3 py-2"
//                 />
//               </div>
//             ))}
//           </div>

//           <button
//             type="submit"
//             className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
//           >
//             Save Address
//           </button>
//         </form>
//       </Section>

//       {/* SAVED ADDRESSES */}
//       <Section
//         title="Saved Addresses"
//         description="Shipping and billing addresses saved to your account."
//       >
//         {profile?.address.length ? (
//           <div className="grid gap-4 md:grid-cols-2">
//             {profile.address.map((address) => (
//               <div key={address.id} className="rounded-lg border p-4">
//                 <div className="mb-3 flex items-center justify-between">
//                   <span className="font-semibold">{address.type} Address</span>
//                   <Status value={address.type} />
//                 </div>
//                 <p className="text-sm leading-6">
//                   {address.line1}
//                   {address.line2 && (
//                     <>
//                       <br />
//                       {address.line2}
//                     </>
//                   )}
//                   <br />
//                   {address.city}, {address.state}
//                   <br />
//                   {address.country} - {address.postalCode}
//                 </p>
//                 <p className="mt-3 text-xs text-muted-foreground">
//                   Updated {formatDate(address.updatedAt)}
//                 </p>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">
//             No saved shipping or billing addresses.
//           </p>
//         )}
//       </Section>

//       {/* ACCOUNT DETAILS */}
//       <Section
//         title="Account Information"
//         description="Your registered account details and status."
//       >
//         <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//           <Info label="User ID" value={user.id} />
//           <Info label="Account Role" value={user.role} />
//           <Info
//             label="Account Status"
//             value={<Status value={user.isActive ? "ACTIVE" : "INACTIVE"} />}
//           />
//           <Info
//             label="Email Verification"
//             value={user.emailVerified ? "Verified" : "Not verified"}
//           />
//           <Info label="Registered On" value={formatDate(user.createdAt)} />
//           <Info label="Last Updated" value={formatDate(user.updatedAt)} />
//           <Info
//             label="Profile Created"
//             value={profile ? formatDate(profile.createdAt) : "Not created"}
//           />
//           <Info
//             label="Profile Updated"
//             value={profile ? formatDate(profile.updatedAt) : "Not updated"}
//           />
//         </div>
//       </Section>

//       {/* ROLE INFORMATION */}
//       <Section
//         title="Role & Access Information"
//         description="Your assigned account role."
//       >
//         <div className="rounded-lg border p-5">
//           <div className="flex flex-wrap items-center justify-between gap-3">
//             <div>
//               <p className="text-xs uppercase tracking-wide text-muted-foreground">
//                 Assigned Role
//               </p>
//               <h3 className="mt-1 text-xl font-bold">{user.role}</h3>
//             </div>
//             <Status value={user.role} />
//           </div>
//           <p className="mt-4 text-sm text-muted-foreground">
//             {roleDescriptions[user.role] ?? "Assigned account role."}
//           </p>
//           <p className="mt-4 border-t pt-4 text-xs text-muted-foreground">
//             Role changes and administrative permissions are managed by
//             authorized administrators.
//           </p>
//         </div>
//       </Section>

//       {/* SECURITY */}
//       <Section
//         title="Security & Sessions"
//         description="Currently valid login sessions associated with your account."
//       >
//         <div className="mb-4 flex items-center justify-between">
//           <p className="text-sm font-medium">Active Sessions</p>
//           <Status value={`${user.sessions.length} ACTIVE`} />
//         </div>

//         {user.sessions.length ? (
//           <div className="space-y-3">
//             {user.sessions.map((session, index) => (
//               <div
//                 key={session.id}
//                 className="flex flex-col justify-between gap-2 rounded-lg border p-4 sm:flex-row"
//               >
//                 <div>
//                   <p className="text-sm font-medium">Session {index + 1}</p>
//                   <p className="text-xs text-muted-foreground">
//                     Created: {formatDate(session.createdAt)}
//                   </p>
//                 </div>
//                 <div className="text-sm">
//                   <p className="text-xs text-muted-foreground">Expires</p>
//                   {formatDate(session.expiresAt)}
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">
//             No active sessions found.
//           </p>
//         )}

//         <p className="mt-4 text-xs text-muted-foreground">
//           Session tokens are never displayed. Password changes and session
//           revocation should be handled through secure account actions.
//         </p>
//       </Section>

//       {/* ORDERS */}
//       <Section
//         title="Order History"
//         description="Your latest 10 registered customer orders."
//       >
//         {user.orders.length ? (
//           <div className="space-y-4">
//             {user.orders.map((order) => (
//               <div key={order.id} className="rounded-lg border p-4">
//                 <div className="flex flex-wrap justify-between gap-3">
//                   <div>
//                     <p className="font-semibold">#{order.orderNumber}</p>
//                     <p className="text-xs text-muted-foreground">
//                       {formatDate(order.createdAt)}
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <p className="font-bold">{money(order.totalAmount)}</p>
//                     <p className="text-xs text-muted-foreground">
//                       {order.currency}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="my-3 flex flex-wrap gap-2">
//                   <Status value={order.status} />
//                   <Status value={order.paymentStatus} />
//                 </div>

//                 <div className="space-y-2 border-t pt-3">
//                   {order.items.map((item) => (
//                     <div
//                       key={item.id}
//                       className="flex items-center justify-between gap-3 text-sm"
//                     >
//                       <span>
//                         {item.productName} × {item.quantity}
//                       </span>
//                       <span className="font-medium">
//                         {money(item.totalAmount)}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">No orders found.</p>
//         )}
//       </Section>

//       {/* SERVICE REQUESTS */}
//       <Section
//         title="Service Requests"
//         description="Services requested through your account."
//       >
//         {user.serviceRequests.length ? (
//           <div className="space-y-3">
//             {user.serviceRequests.map((request) => (
//               <div
//                 key={request.id}
//                 className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
//               >
//                 <div>
//                   <p className="font-medium">{request.serviceName}</p>
//                   <p className="text-xs text-muted-foreground">
//                     {formatDate(request.createdAt)}
//                   </p>
//                 </div>
//                 <Status value={request.status} />
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">
//             No service requests found.
//           </p>
//         )}
//       </Section>

//       {/* KUNDALI */}
//       <Section
//         title="Kundali Records"
//         description="Your saved Kundali and birth-chart records."
//       >
//         {user.kundaliRecords.length ? (
//           <div className="space-y-3">
//             {user.kundaliRecords.map((record) => (
//               <div
//                 key={record.id}
//                 className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
//               >
//                 <div>
//                   <p className="font-medium">{record.fullName}</p>
//                   <p className="text-xs text-muted-foreground">
//                     {record.birthPlace} · {formatDate(record.createdAt)}
//                   </p>
//                   <p className="mt-1 text-xs">
//                     Birth date: {formatDate(record.birthDate)}
//                   </p>
//                 </div>
//                 <div className="space-y-2 text-right">
//                   <Status value={record.type} />
//                   <p className="text-sm font-medium">{money(record.amount)}</p>
//                   {record.pdfUrl && (
//                     <a
//                       href={record.pdfUrl}
//                       target="_blank"
//                       rel="noreferrer"
//                       className="block text-xs text-primary underline"
//                     >
//                       View PDF
//                     </a>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">
//             No Kundali records found.
//           </p>
//         )}
//       </Section>

//       {/* MATRIMONIAL */}
//       <Section
//         title="Matrimonial Account"
//         description="Your matrimonial profile, purchases and subscription."
//       >
//         {matrimonialProfile ? (
//           <div className="space-y-4">
//             <div className="rounded-lg border p-4">
//               <div className="flex flex-wrap justify-between gap-3">
//                 <h3 className="font-semibold">{matrimonialProfile.fullName}</h3>
//                 <Status value={matrimonialProfile.status} />
//               </div>
//               <div className="mt-4 grid gap-4 sm:grid-cols-2">
//                 <Info
//                   label="Location"
//                   value={
//                     [matrimonialProfile.city, matrimonialProfile.state]
//                       .filter(Boolean)
//                       .join(", ") || "—"
//                   }
//                 />
//                 <Info
//                   label="Created"
//                   value={formatDate(matrimonialProfile.createdAt)}
//                 />
//                 <Info
//                   label="Last Updated"
//                   value={formatDate(matrimonialProfile.updatedAt)}
//                 />
//                 <Info label="Profile ID" value={matrimonialProfile.id} />
//               </div>
//             </div>

//             <h3 className="font-medium">Recent Purchases</h3>
//             {matrimonialProfile.purchases.length ? (
//               matrimonialProfile.purchases.map((purchase) => (
//                 <div
//                   key={purchase.id}
//                   className="flex flex-wrap justify-between gap-3 rounded-lg border p-3"
//                 >
//                   <span className="text-sm">
//                     {formatDate(purchase.createdAt)}
//                   </span>
//                   <span className="text-sm font-medium">
//                     {money(purchase.amount)}
//                   </span>
//                   <Status value={purchase.status} />
//                 </div>
//               ))
//             ) : (
//               <p className="text-sm text-muted-foreground">
//                 No purchases found.
//               </p>
//             )}
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">
//             No matrimonial profile created.
//           </p>
//         )}

//         <div className="mt-5 border-t pt-5">
//           <h3 className="mb-3 font-medium">Subscription</h3>
//           {matrimonialSubscription ? (
//             <div className="grid gap-4 sm:grid-cols-2">
//               <Info label="Plan" value={matrimonialSubscription.planName} />
//               <Info
//                 label="Amount"
//                 value={money(matrimonialSubscription.amount)}
//               />
//               <Info
//                 label="Status"
//                 value={<Status value={matrimonialSubscription.status} />}
//               />
//               <Info
//                 label="Start Date"
//                 value={formatDate(matrimonialSubscription.startsAt)}
//               />
//               <Info
//                 label="Expiry Date"
//                 value={formatDate(matrimonialSubscription.expiresAt)}
//               />
//             </div>
//           ) : (
//             <p className="text-sm text-muted-foreground">
//               No subscription found.
//             </p>
//           )}
//         </div>
//       </Section>

//       {/* RETURNS */}
//       <Section
//         title="Return Requests"
//         description="Your product return and refund requests."
//       >
//         {user.returnRequests.length ? (
//           <div className="space-y-3">
//             {user.returnRequests.map((request) => (
//               <div
//                 key={request.id}
//                 className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
//               >
//                 <div>
//                   <p className="font-medium">
//                     Order #{request.order.orderNumber}
//                   </p>
//                   <p className="text-sm text-muted-foreground">
//                     {request.reason}
//                   </p>
//                   <p className="text-xs text-muted-foreground">
//                     {formatDate(request.createdAt)}
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <Status value={request.status} />
//                   {request.refundAmount != null && (
//                     <p className="mt-2 text-sm font-medium">
//                       Refund: {money(request.refundAmount)}
//                     </p>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">
//             No return requests found.
//           </p>
//         )}
//       </Section>

//       {/* WHATSAPP SUPPORT */}
//       <Section
//         title="WhatsApp Support Requests"
//         description="Support requests associated with your account."
//       >
//         {user.whatsappRequests.length ? (
//           <div className="space-y-3">
//             {user.whatsappRequests.map((request) => (
//               <div
//                 key={request.id}
//                 className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
//               >
//                 <div>
//                   <p className="font-medium">{request.requestType}</p>
//                   <p className="text-xs text-muted-foreground">
//                     {formatDate(request.createdAt)}
//                   </p>
//                 </div>
//                 <Status value={request.status} />
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-sm text-muted-foreground">
//             No support requests found.
//           </p>
//         )}
//       </Section>

//       {/* ACCOUNT FOOTER */}
//       <div className="rounded-xl border bg-muted/30 p-5">
//         <h2 className="font-semibold">Account Information</h2>
//         <p className="mt-2 text-sm text-muted-foreground">
//           Your account information is protected. Contact an administrator for
//           role changes, account suspension, or account deletion.
//         </p>
//         <p className="mt-3 text-xs text-muted-foreground">
//           Account ID: {user.id}
//         </p>
//       </div>
//     </div>
//   );
// }

import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  Clock3,
  CreditCard,
  FileText,
  Heart,
  IndianRupee,
  KeyRound,
  Mail,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  ShoppingBag,
  User,
  UserRound,
  Users,
  Wallet,
} from "lucide-react";

import prisma from "@/lib/prisma";
import SavedAddressesManager from "@/components/profile/SavedAddressesManager";

import {
  getProfile,
  updatePersonalInformation,
  updateProfileAddress,
} from "@/actions/profile";

const roleDescriptions: Record<string, string> = {
  USER: "Standard customer account with access to shopping and customer services.",
  STAFF: "Staff account for authorized operational activities.",
  ADMIN: "Administrator account for managing platform operations.",
  SUPER_ADMIN: "Full administrative account with the highest assigned role.",
};

function formatDate(date: Date | null | undefined) {
  if (!date) return "Not available";

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function money(value: { toString(): string } | number | null | undefined) {
  if (value == null) return "—";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(Number(value));
}

function Status({ value }: { value: string }) {
  const normalized = value.toUpperCase();

  const positive = [
    "ACTIVE",
    "PAID",
    "DELIVERED",
    "COMPLETED",
    "CONFIRMED",
    "VERIFIED",
    "CONVERTED",
    "INTERESTED",
  ].includes(normalized);

  const negative = [
    "SUSPENDED",
    "DELETED",
    "FAILED",
    "CANCELLED",
    "REVOKED",
    "INACTIVE",
    "UNVERIFIED",
    "LOST",
  ].includes(normalized);

  const colorClass = positive
    ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-500/10 dark:text-emerald-300"
    : negative
      ? "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-500/10 dark:text-red-300"
      : "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-500/10 dark:text-amber-300";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-bold ${colorClass}`}
    >
      {value.replaceAll("_", " ")}
    </span>
  );
}

function Section({
  title,
  description,
  icon: Icon,
  children,
  accent = "maroon",
}: {
  title: string;
  description?: string;
  icon: React.ElementType;
  children: ReactNode;
  accent?: "maroon" | "gold" | "blue" | "green" | "purple" | "orange";
}) {
  const accentStyles = {
    maroon: "bg-[#fce9e3] text-[#a80707] dark:bg-[#4a201c] dark:text-[#ff9b88]",
    gold: "bg-[#fbf0d8] text-[#a56d12] dark:bg-[#493315] dark:text-[#f2b84b]",
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    green:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    purple:
      "bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
    orange:
      "bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#e8d9c2] bg-white shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className="flex items-start gap-3 border-b border-[#eee1cd] px-5 py-5 dark:border-[#57302b] sm:px-6">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${accentStyles[accent]}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-bold text-[#5c201d] dark:text-[#f8e8d0]">
            {title}
          </h2>
          {description && (
            <p className="mt-1 text-sm text-[#96766a] dark:text-[#c4a296]">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="min-w-0 space-y-1.5">
      <p className="text-[11px] font-bold uppercase tracking-wider text-[#a58b7e] dark:text-[#b99a8d]">
        {label}
      </p>
      <div className="break-words text-sm font-semibold text-[#5c201d] dark:text-[#f8e8d0]">
        {value || "—"}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  accent,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  accent: "maroon" | "gold" | "blue" | "green";
}) {
  const styles = {
    maroon: "bg-[#fce9e3] text-[#a80707] dark:bg-[#4a201c] dark:text-[#ff9b88]",
    gold: "bg-[#fbf0d8] text-[#a56d12] dark:bg-[#493315] dark:text-[#f2b84b]",
    blue: "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    green:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  };

  return (
    <div className="rounded-2xl border border-[#e8d9c2] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-[#57302b] dark:bg-[#2b1110]">
      <div className="flex items-center justify-between gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${styles[accent]}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <ArrowUpRight className="h-4 w-4 text-[#b9a092]" />
      </div>
      <p className="mt-4 text-3xl font-black tabular-nums text-[#5c201d] dark:text-[#f8e8d0]">
        {value}
      </p>
      <p className="mt-1 text-sm font-medium text-[#96766a] dark:text-[#c4a296]">
        {label}
      </p>
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-dashed border-[#dfd0ba] bg-[#fffaf2] px-4 py-8 text-center dark:border-[#57302b] dark:bg-[#1f0c0b]">
      <FileText className="mx-auto h-8 w-8 text-[#c4a58e] dark:text-[#8f7065]" />
      <p className="mt-3 text-sm text-[#96766a] dark:text-[#c4a296]">
        {message}
      </p>
    </div>
  );
}

const inputClass =
  "h-11 w-full rounded-xl border border-[#e6d7c1] bg-[#fffdf9] px-3 text-sm text-[#5c201d] outline-none transition placeholder:text-[#b49b8c] focus:border-[#a80707] focus:ring-4 focus:ring-[#a80707]/10 disabled:cursor-not-allowed disabled:bg-[#f4eee4] dark:border-[#65413a] dark:bg-[#1f0c0b] dark:text-[#f8e8d0] dark:placeholder:text-[#92766b] dark:disabled:bg-[#2b1110]";

const primaryButtonClass =
  "inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#a80707] to-[#7d1714] px-5 text-sm font-bold text-white shadow-md shadow-[#7a201a]/10 transition hover:from-[#8e0606] hover:to-[#64110f] dark:from-[#f2b84b] dark:to-[#d9952e] dark:text-[#351513] dark:hover:from-[#e2a333] dark:hover:to-[#c78320]";

export default async function ProfilePage() {
  const currentUser = await getProfile();

  if (!currentUser) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: currentUser.id },
    select: {
      id: true,
      username: true,
      email: true,
      image: true,
      role: true,
      isActive: true,
      emailVerified: true,
      createdAt: true,
      updatedAt: true,

      profile: {
        select: {
          id: true,
          name: true,
          phone: true,
          city: true,
          state: true,
          country: true,
          postalCode: true,
          createdAt: true,
          updatedAt: true,

          address: {
            orderBy: { createdAt: "desc" },
          },
        },
      },

      sessions: {
        where: {
          revokedAt: null,
          expiresAt: { gt: new Date() },
        },
        select: {
          id: true,
          createdAt: true,
          expiresAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },

      orders: {
        select: {
          id: true,
          orderNumber: true,
          status: true,
          paymentStatus: true,
          paymentMethod: true,
          totalAmount: true,
          currency: true,
          createdAt: true,
          items: {
            select: {
              id: true,
              productName: true,
              productImage: true,
              quantity: true,
              totalAmount: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },

      serviceRequests: {
        select: {
          id: true,
          serviceName: true,
          status: true,
          preferredDate: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },

      kundaliRecords: {
        select: {
          id: true,
          fullName: true,
          type: true,
          birthDate: true,
          birthPlace: true,
          pdfUrl: true,
          amount: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },

      matrimonialProfiles: {
        select: {
          id: true,
          fullName: true,
          status: true,
          city: true,
          state: true,
          createdAt: true,
          updatedAt: true,
          purchases: {
            select: {
              id: true,
              amount: true,
              status: true,
              createdAt: true,
            },
            orderBy: { createdAt: "desc" },
            take: 5,
          },
        },
        orderBy: { createdAt: "desc" },
        take: 1,
      },

      matrimonialSubscriptions: {
        select: {
          planName: true,
          amount: true,
          status: true,
          startsAt: true,
          expiresAt: true,
        },
        orderBy: { startsAt: "desc" },
        take: 1,
      },

      returnRequests: {
        select: {
          id: true,
          reason: true,
          status: true,
          refundAmount: true,
          createdAt: true,
          order: {
            select: {
              orderNumber: true,
            },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },

      whatsappRequests: {
        select: {
          id: true,
          requestType: true,
          status: true,
          createdAt: true,
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });

  if (!user) {
    redirect("/login");
  }

  const matrimonialProfile = user.matrimonialProfiles[0] ?? null;
  const matrimonialSubscription = user.matrimonialSubscriptions[0] ?? null;
  const profile = user.profile;

  const displayName = profile?.name || user.username || "User";

  const initials =
    displayName
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

  const stats = [
    {
      label: "Recent Orders",
      value: user.orders.length,
      icon: ShoppingBag,
      accent: "maroon" as const,
    },
    {
      label: "Service Requests",
      value: user.serviceRequests.length,
      icon: ClipboardIcon,
      accent: "blue" as const,
    },
    {
      label: "Kundali Records",
      value: user.kundaliRecords.length,
      icon: BookIcon,
      accent: "gold" as const,
    },
    {
      label: "Active Sessions",
      value: user.sessions.length,
      icon: ShieldCheck,
      accent: "green" as const,
    },
  ];

  return (
    <main className="min-h-screen bg-[#f7f2e8] px-4 py-7 text-[#5c201d] dark:bg-[#1b0909] dark:text-[#f8e8d0] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* PAGE HEADER */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#a56d12] dark:text-[#f2b84b]">
              <UserRound className="h-4 w-4" />
              Account Dashboard
            </div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
              My Account
            </h1>
            <p className="mt-2 text-sm text-[#96766a] dark:text-[#c4a296]">
              Manage your profile, account information, security and activities.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#dfc58e] bg-[#fff8e9] px-4 py-2 text-xs font-bold text-[#8a5a12] dark:border-[#80552a] dark:bg-[#30200e] dark:text-[#f2c56c] sm:self-auto">
            <CheckCircle2 className="h-4 w-4" />
            Account Overview
          </div>
        </div>

        {/* USER HEADER */}
        <section className="relative overflow-hidden rounded-3xl border border-[#e4d2b5] bg-gradient-to-br from-white via-[#fff8ec] to-[#f3e3c7] p-6 shadow-sm dark:border-[#57302b] dark:from-[#351513] dark:via-[#2b1110] dark:to-[#1f0c0b] sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#d9a441]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-[#a80707]/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
            {user.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.image}
                alt={displayName}
                className="h-24 w-24 shrink-0 rounded-3xl border-4 border-white object-cover shadow-lg dark:border-[#57302b]"
              />
            ) : (
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl border-4 border-white bg-gradient-to-br from-[#a80707] to-[#641b18] text-3xl font-black text-white shadow-lg dark:border-[#57302b]">
                {initials}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#a56d12] dark:text-[#f2b84b]">
                Welcome back
              </p>
              <h2 className="mt-1 break-words text-2xl font-black sm:text-3xl">
                {displayName}
              </h2>
              <p className="mt-1 flex items-center gap-2 break-all text-sm text-[#87645a] dark:text-[#c9a99a]">
                <Mail className="h-4 w-4 shrink-0" />
                {user.email}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Status value={user.role} />
                <Status value={user.isActive ? "ACTIVE" : "INACTIVE"} />
                <Status
                  value={user.emailVerified ? "VERIFIED" : "UNVERIFIED"}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-[#dfc58e] bg-white/70 p-4 dark:border-[#80552a] dark:bg-[#1f0c0b]/60 sm:min-w-48">
              <div className="flex items-center gap-2 text-[#a56d12] dark:text-[#f2b84b]">
                <CalendarDays className="h-4 w-4" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Member Since
                </span>
              </div>
              <p className="mt-2 text-sm font-bold">
                {formatDate(user.createdAt)}
              </p>
            </div>
          </div>
        </section>

        {/* ACCOUNT STATISTICS */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </section>

        {/* PERSONAL INFORMATION */}
        <Section
          title="Personal Information"
          description="Update your personal and contact information."
          icon={User}
          accent="maroon"
        >
          <form action={updatePersonalInformation} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-bold">
                  Full Name <span className="text-[#a80707]">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  defaultValue={profile?.name ?? ""}
                  required
                  maxLength={100}
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="username" className="text-sm font-bold">
                  Username
                </label>
                <input
                  id="username"
                  value={user.username ?? ""}
                  disabled
                  className={inputClass}
                />
                <p className="text-xs text-[#a58b7e] dark:text-[#b99a8d]">
                  Username cannot be changed here.
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-bold">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={user.email}
                  disabled
                  className={inputClass}
                />
                <p className="text-xs text-[#a58b7e] dark:text-[#b99a8d]">
                  Email is linked to your account.
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-bold">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#a58b7e]" />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    defaultValue={profile?.phone ?? ""}
                    maxLength={20}
                    placeholder="Enter phone number"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-[#eee1cd] pt-5 dark:border-[#57302b]">
              <button type="submit" className={primaryButtonClass}>
                <SaveIcon />
                Save Personal Information
              </button>
            </div>
          </form>
        </Section>

        {/* DEFAULT ADDRESS */}
        <Section
          title="Profile Address"
          description="Your general contact and location details."
          icon={MapPin}
          accent="gold"
        >
          <form action={updateProfileAddress} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              {(
                [
                  ["city", "City", profile?.city],
                  ["state", "State", profile?.state],
                  ["country", "Country", profile?.country],
                  ["postalCode", "Postal Code", profile?.postalCode],
                ] as const
              ).map(([name, label, value]) => (
                <div key={name} className="space-y-2">
                  <label htmlFor={name} className="text-sm font-bold">
                    {label}
                  </label>
                  <input
                    id={name}
                    name={name}
                    defaultValue={value ?? ""}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    className={inputClass}
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end border-t border-[#eee1cd] pt-5 dark:border-[#57302b]">
              <button type="submit" className={primaryButtonClass}>
                <SaveIcon />
                Save Address
              </button>
            </div>
          </form>
        </Section>

        {/* SAVED ADDRESSES */}
        <SavedAddressesManager addresses={profile?.address ?? []} />
        <Section
          title="Saved Addresses"
          description="Shipping and billing addresses saved to your account."
          icon={MapPin}
          accent="orange"
        >
          {profile?.address.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {profile.address.map((address) => (
                <div
                  key={address.id}
                  className="rounded-2xl border border-[#eee1cd] bg-[#fffaf2] p-5 dark:border-[#57302b] dark:bg-[#1f0c0b]"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <span className="font-bold">{address.type} Address</span>
                    </div>
                    <Status value={address.type} />
                  </div>

                  <p className="text-sm leading-6 text-[#70443b] dark:text-[#e7c7b6]">
                    {address.line1}
                    {address.line2 && (
                      <>
                        <br />
                        {address.line2}
                      </>
                    )}
                    <br />
                    {address.city}, {address.state}
                    <br />
                    {address.country} - {address.postalCode}
                  </p>

                  <p className="mt-4 border-t border-[#eee1cd] pt-3 text-xs text-[#a58b7e] dark:border-[#57302b] dark:text-[#b99a8d]">
                    Updated {formatDate(address.updatedAt)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState message="No saved shipping or billing addresses." />
          )}
        </Section>

        {/* ACCOUNT DETAILS */}
        <Section
          title="Account Information"
          description="Your registered account details and status."
          icon={BadgeCheck}
          accent="blue"
        >
          <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            <Info label="User ID" value={user.id} />
            <Info label="Account Role" value={user.role} />
            <Info
              label="Account Status"
              value={<Status value={user.isActive ? "ACTIVE" : "INACTIVE"} />}
            />
            <Info
              label="Email Verification"
              value={
                <Status
                  value={user.emailVerified ? "VERIFIED" : "UNVERIFIED"}
                />
              }
            />
            <Info label="Registered On" value={formatDate(user.createdAt)} />
            <Info label="Last Updated" value={formatDate(user.updatedAt)} />
            <Info
              label="Profile Created"
              value={profile ? formatDate(profile.createdAt) : "Not created"}
            />
            <Info
              label="Profile Updated"
              value={profile ? formatDate(profile.updatedAt) : "Not updated"}
            />
          </div>
        </Section>

        {/* ROLE INFORMATION */}
        <Section
          title="Role & Access Information"
          description="Your assigned account role and its permissions."
          icon={ShieldCheck}
          accent="purple"
        >
          <div className="rounded-2xl border border-purple-200 bg-purple-50/60 p-5 dark:border-purple-900/60 dark:bg-purple-500/5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                  Assigned Role
                </p>
                <h3 className="mt-1 text-2xl font-black">{user.role}</h3>
              </div>
              <Status value={user.role} />
            </div>
            <p className="mt-4 text-sm leading-6 text-[#795d75] dark:text-[#d3b7d2]">
              {roleDescriptions[user.role] ?? "Assigned account role."}
            </p>
            <p className="mt-4 border-t border-purple-200 pt-4 text-xs text-[#795d75] dark:border-purple-900/60 dark:text-[#c7a9c7]">
              Role changes and administrative permissions are managed by
              authorized administrators.
            </p>
          </div>
        </Section>

        {/* SECURITY */}
        <Section
          title="Security & Sessions"
          description="Currently valid login sessions associated with your account."
          icon={KeyRound}
          accent="green"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#f2f8f1] p-4 dark:bg-emerald-500/5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold">Active Sessions</p>
                <p className="text-xs text-[#96766a] dark:text-[#c4a296]">
                  Valid, non-revoked login sessions
                </p>
              </div>
            </div>
            <span className="text-2xl font-black text-emerald-700 dark:text-emerald-300">
              {user.sessions.length}
            </span>
          </div>

          {user.sessions.length ? (
            <div className="space-y-3">
              {user.sessions.map((session, index) => (
                <div
                  key={session.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#eee1cd] p-4 dark:border-[#57302b] sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                      <Activity className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Session {index + 1}</p>
                      <p className="text-xs text-[#96766a] dark:text-[#c4a296]">
                        Created: {formatDate(session.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs text-[#a58b7e] dark:text-[#b99a8d]">
                      Expires
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {formatDate(session.expiresAt)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState message="No active sessions found." />
          )}

          <p className="mt-4 text-xs leading-5 text-[#a58b7e] dark:text-[#b99a8d]">
            Session tokens are never displayed. Password changes and session
            revocation should be handled through secure account actions.
          </p>
        </Section>

        {/* ORDERS */}
        <Section
          title="Order History"
          description="Your latest 10 registered customer orders."
          icon={ShoppingBag}
          accent="maroon"
        >
          {user.orders.length ? (
            <div className="space-y-4">
              {user.orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl border border-[#eee1cd] p-4 transition hover:border-[#d9b6a6] dark:border-[#57302b] dark:hover:border-[#80552a]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-black">#{order.orderNumber}</p>
                      <p className="mt-1 text-xs text-[#96766a] dark:text-[#c4a296]">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-black">
                        {money(order.totalAmount)}
                      </p>
                      <p className="text-xs text-[#a58b7e] dark:text-[#b99a8d]">
                        {order.currency}
                      </p>
                    </div>
                  </div>

                  <div className="my-4 flex flex-wrap gap-2">
                    <Status value={order.status} />
                    <Status value={order.paymentStatus} />
                  </div>

                  <div className="space-y-3 border-t border-[#eee1cd] pt-4 dark:border-[#57302b]">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="break-words text-sm font-semibold">
                            {item.productName}
                          </p>
                          <p className="text-xs text-[#a58b7e] dark:text-[#b99a8d]">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                        <p className="shrink-0 text-sm font-bold">
                          {money(item.totalAmount)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState message="No orders found." />
          )}
        </Section>

        {/* SERVICE REQUESTS */}
        <Section
          title="Service Requests"
          description="Services requested through your account."
          icon={Package}
          accent="blue"
        >
          {user.serviceRequests.length ? (
            <div className="space-y-3">
              {user.serviceRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#eee1cd] p-4 dark:border-[#57302b]"
                >
                  <div>
                    <p className="font-bold">{request.serviceName}</p>
                    <p className="mt-1 text-xs text-[#96766a] dark:text-[#c4a296]">
                      {formatDate(request.createdAt)}
                    </p>
                    {request.preferredDate && (
                      <p className="mt-1 text-xs text-[#a58b7e] dark:text-[#b99a8d]">
                        Preferred date: {formatDate(request.preferredDate)}
                      </p>
                    )}
                  </div>
                  <Status value={request.status} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState message="No service requests found." />
          )}
        </Section>

        {/* KUNDALI */}
        <Section
          title="Kundali Records"
          description="Your saved Kundali and birth-chart records."
          icon={FileText}
          accent="gold"
        >
          {user.kundaliRecords.length ? (
            <div className="space-y-3">
              {user.kundaliRecords.map((record) => (
                <div
                  key={record.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-[#eee1cd] p-4 dark:border-[#57302b] sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <p className="font-bold">{record.fullName}</p>
                    <p className="mt-1 text-xs text-[#96766a] dark:text-[#c4a296]">
                      {record.birthPlace} · {formatDate(record.createdAt)}
                    </p>
                    <p className="mt-1 text-xs text-[#a58b7e] dark:text-[#b99a8d]">
                      Birth date: {formatDate(record.birthDate)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                    <Status value={record.type} />
                    <p className="text-sm font-bold">{money(record.amount)}</p>
                    {record.pdfUrl && (
                      <a
                        href={record.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#fce9e3] px-3 py-2 text-xs font-bold text-[#a80707] transition hover:bg-[#f8d8ce] dark:bg-[#4a201c] dark:text-[#ff9b88] dark:hover:bg-[#5b2822]"
                      >
                        View PDF
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState message="No Kundali records found." />
          )}
        </Section>

        {/* MATRIMONIAL */}
        <Section
          title="Matrimonial Account"
          description="Your matrimonial profile, purchases and subscription."
          icon={Heart}
          accent="purple"
        >
          {matrimonialProfile ? (
            <div className="space-y-5">
              <div className="rounded-2xl border border-purple-200 bg-purple-50/50 p-5 dark:border-purple-900/60 dark:bg-purple-500/5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                      Matrimonial Profile
                    </p>
                    <h3 className="mt-1 text-xl font-black">
                      {matrimonialProfile.fullName}
                    </h3>
                  </div>
                  <Status value={matrimonialProfile.status} />
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <Info
                    label="Location"
                    value={
                      [matrimonialProfile.city, matrimonialProfile.state]
                        .filter(Boolean)
                        .join(", ") || "—"
                    }
                  />
                  <Info
                    label="Created"
                    value={formatDate(matrimonialProfile.createdAt)}
                  />
                  <Info
                    label="Last Updated"
                    value={formatDate(matrimonialProfile.updatedAt)}
                  />
                  <Info label="Profile ID" value={matrimonialProfile.id} />
                </div>
              </div>

              <div>
                <h3 className="mb-3 font-bold">Recent Purchases</h3>
                {matrimonialProfile.purchases.length ? (
                  <div className="space-y-3">
                    {matrimonialProfile.purchases.map((purchase) => (
                      <div
                        key={purchase.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#eee1cd] p-4 dark:border-[#57302b]"
                      >
                        <div>
                          <p className="text-sm font-bold">
                            {money(purchase.amount)}
                          </p>
                          <p className="mt-1 text-xs text-[#96766a] dark:text-[#c4a296]">
                            {formatDate(purchase.createdAt)}
                          </p>
                        </div>
                        <Status value={purchase.status} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState message="No purchases found." />
                )}
              </div>
            </div>
          ) : (
            <EmptyState message="No matrimonial profile created." />
          )}

          <div className="mt-6 border-t border-[#eee1cd] pt-5 dark:border-[#57302b]">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300">
                <Wallet className="h-4 w-4" />
              </div>
              <h3 className="font-bold">Subscription</h3>
            </div>

            {matrimonialSubscription ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <Info label="Plan" value={matrimonialSubscription.planName} />
                <Info
                  label="Amount"
                  value={money(matrimonialSubscription.amount)}
                />
                <Info
                  label="Status"
                  value={<Status value={matrimonialSubscription.status} />}
                />
                <Info
                  label="Start Date"
                  value={formatDate(matrimonialSubscription.startsAt)}
                />
                <Info
                  label="Expiry Date"
                  value={formatDate(matrimonialSubscription.expiresAt)}
                />
              </div>
            ) : (
              <EmptyState message="No subscription found." />
            )}
          </div>
        </Section>

        {/* RETURNS */}
        <Section
          title="Return Requests"
          description="Your product return and refund requests."
          icon={Wallet}
          accent="orange"
        >
          {user.returnRequests.length ? (
            <div className="space-y-3">
              {user.returnRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#eee1cd] p-4 dark:border-[#57302b] sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="font-bold">
                      Order #{request.order.orderNumber}
                    </p>
                    <p className="mt-1 text-sm text-[#96766a] dark:text-[#c4a296]">
                      {request.reason}
                    </p>
                    <p className="mt-1 text-xs text-[#a58b7e] dark:text-[#b99a8d]">
                      {formatDate(request.createdAt)}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                    <Status value={request.status} />
                    {request.refundAmount != null && (
                      <p className="text-sm font-bold">
                        Refund: {money(request.refundAmount)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState message="No return requests found." />
          )}
        </Section>

        {/* WHATSAPP SUPPORT */}
        <Section
          title="WhatsApp Support Requests"
          description="Support requests associated with your account."
          icon={MessageCircleIcon}
          accent="green"
        >
          {user.whatsappRequests.length ? (
            <div className="space-y-3">
              {user.whatsappRequests.map((request) => (
                <div
                  key={request.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#eee1cd] p-4 dark:border-[#57302b]"
                >
                  <div>
                    <p className="font-bold">{request.requestType}</p>
                    <p className="mt-1 text-xs text-[#96766a] dark:text-[#c4a296]">
                      {formatDate(request.createdAt)}
                    </p>
                  </div>
                  <Status value={request.status} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState message="No support requests found." />
          )}
        </Section>

        {/* ACCOUNT FOOTER */}
        <div className="rounded-2xl border border-[#dfc58e] bg-gradient-to-r from-[#fff8e9] to-[#f9ebd0] p-5 dark:border-[#80552a] dark:from-[#30200e] dark:to-[#39230f]">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3dfb5] text-[#946018] dark:bg-[#62451d] dark:text-[#f2c56c]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-bold text-[#68451b] dark:text-[#f2d59a]">
                Your Account Security
              </h2>
              <p className="mt-1 text-sm leading-6 text-[#8d7049] dark:text-[#d6b878]">
                Your account information is protected. Contact an administrator
                for role changes, account suspension, or account deletion.
              </p>
              <p className="mt-3 break-all text-xs text-[#a1845a] dark:text-[#c9a96e]">
                Account ID: {user.id}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function ClipboardIcon() {
  return <FileText className="h-5 w-5" />;
}

function BookIcon() {
  return <FileText className="h-5 w-5" />;
}

function SaveIcon() {
  return <CheckCircle2 className="h-4 w-4" />;
}

function MessageCircleIcon() {
  return <Phone className="h-5 w-5" />;
}
