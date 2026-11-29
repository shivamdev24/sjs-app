// "use client"

// import { Badge } from "@/components/ui/badge"
// import {
//   Card,
//   CardAction,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import { TrendingUpIcon, TrendingDownIcon } from "lucide-react"

// export function SectionCards() {
//   return (
//     <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4 dark:*:data-[slot=card]:bg-card">
//       <Card className="@container/card">
//         <CardHeader>
//           <CardDescription>Total Revenue</CardDescription>
//           <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
//             $1,250.00
//           </CardTitle>
//           <CardAction>
//             <Badge variant="outline">
//               <TrendingUpIcon
//               />
//               +12.5%
//             </Badge>
//           </CardAction>
//         </CardHeader>
//         <CardFooter className="flex-col items-start gap-1.5 text-sm">
//           <div className="line-clamp-1 flex gap-2 font-medium">
//             Trending up this month{" "}
//             <TrendingUpIcon className="size-4" />
//           </div>
//           <div className="text-muted-foreground">
//             Visitors for the last 6 months
//           </div>
//         </CardFooter>
//       </Card>
//       <Card className="@container/card">
//         <CardHeader>
//           <CardDescription>New Customers</CardDescription>
//           <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
//             1,234
//           </CardTitle>
//           <CardAction>
//             <Badge variant="outline">
//               <TrendingDownIcon
//               />
//               -20%
//             </Badge>
//           </CardAction>
//         </CardHeader>
//         <CardFooter className="flex-col items-start gap-1.5 text-sm">
//           <div className="line-clamp-1 flex gap-2 font-medium">
//             Down 20% this period{" "}
//             <TrendingDownIcon className="size-4" />
//           </div>
//           <div className="text-muted-foreground">
//             Acquisition needs attention
//           </div>
//         </CardFooter>
//       </Card>
//       <Card className="@container/card">
//         <CardHeader>
//           <CardDescription>Active Accounts</CardDescription>
//           <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
//             45,678
//           </CardTitle>
//           <CardAction>
//             <Badge variant="outline">
//               <TrendingUpIcon
//               />
//               +12.5%
//             </Badge>
//           </CardAction>
//         </CardHeader>
//         <CardFooter className="flex-col items-start gap-1.5 text-sm">
//           <div className="line-clamp-1 flex gap-2 font-medium">
//             Strong user retention{" "}
//             <TrendingUpIcon className="size-4" />
//           </div>
//           <div className="text-muted-foreground">Engagement exceed targets</div>
//         </CardFooter>
//       </Card>
//       <Card className="@container/card">
//         <CardHeader>
//           <CardDescription>Growth Rate</CardDescription>
//           <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
//             4.5%
//           </CardTitle>
//           <CardAction>
//             <Badge variant="outline">
//               <TrendingUpIcon
//               />
//               +4.5%
//             </Badge>
//           </CardAction>
//         </CardHeader>
//         <CardFooter className="flex-col items-start gap-1.5 text-sm">
//           <div className="line-clamp-1 flex gap-2 font-medium">
//             Steady performance increase{" "}
//             <TrendingUpIcon className="size-4" />
//           </div>
//           <div className="text-muted-foreground">Meets growth projections</div>
//         </CardFooter>
//       </Card>
//     </div>
//   )
// }

"use client";

import {
  TrendingUpIcon,
  TrendingDownIcon,
  UsersIcon,
  IndianRupeeIcon,
  ShoppingCartIcon,
  UserCheckIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface SectionCardsProps {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  activeUsers: number;
  activeProfiles: number;
  pendingServiceRequests: number;
  pendingWhatsAppRequests: number;
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export function SectionCards({
  totalRevenue,
  totalOrders,
  totalUsers,
  activeUsers,
  activeProfiles,
  pendingServiceRequests,
  pendingWhatsAppRequests,
}: SectionCardsProps) {
  const cards = [
    {
      title: "Total Revenue",
      value: formatCurrency(totalRevenue),
      description: "Revenue from paid orders",
      footer: "Total collected revenue",
      icon: IndianRupeeIcon,
    },
    {
      title: "Total Orders",
      value: totalOrders.toLocaleString("en-IN"),
      description: "All orders",
      footer: "Orders placed on your platform",
      icon: ShoppingCartIcon,
    },
    {
      title: "Total Users",
      value: totalUsers.toLocaleString("en-IN"),
      description: "Registered users",
      footer: `${activeUsers.toLocaleString("en-IN")} active users`,
      icon: UsersIcon,
    },
    {
      title: "Active Matrimonial Profiles",
      value: activeProfiles.toLocaleString("en-IN"),
      description: "Published profiles",
      footer: "Currently active profiles",
      icon: UserCheckIcon,
    },
    {
      title: "Pending Service Requests",
      value: pendingServiceRequests.toLocaleString("en-IN"),
      description: "Require attention",
      footer: "Service requests awaiting action",
      icon: ShoppingCartIcon,
    },
    {
      title: "WhatsApp Leads",
      value: pendingWhatsAppRequests.toLocaleString("en-IN"),
      description: "Pending enquiries",
      footer: "Leads awaiting follow-up",
      icon: UsersIcon,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t *:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card *:data-[slot=card]:shadow-xs sm:grid-cols-2 lg:px-6 @5xl/main:grid-cols-3 dark:*:data-[slot=card]:bg-card">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <Card key={card.title} className="@container/card">
            <CardHeader>
              <CardDescription>{card.title}</CardDescription>

              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {card.value}
              </CardTitle>

              <CardAction>
                <Badge variant="outline">
                  <Icon className="size-4" />
                  Live
                </Badge>
              </CardAction>
            </CardHeader>

            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {card.footer}
                <Icon className="size-4" />
              </div>

              <div className="text-muted-foreground">{card.description}</div>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
