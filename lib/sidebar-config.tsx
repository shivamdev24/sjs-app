// import type { Role } from "@/generated/prisma/client";
// import {
//   LayoutDashboard,
//   Package,
//   Tags,
//   Percent,
//   Users,
//   ShoppingCart,
//   MessageCircle,
//   Image,
//   UserCog,
//   Settings,
//   User,
//   BriefcaseBusiness,
//   ClipboardList,
// } from "lucide-react";

// import type { LucideIcon } from "lucide-react";

// export interface SidebarItem {
//   title: string;
//   url: string;
//   icon: LucideIcon;
// }

// const dashboardItem: SidebarItem = {
//   title: "Dashboard",
//   url: "/admin",
//   icon: LayoutDashboard,
// };

// const productItems: SidebarItem[] = [
//   {
//     title: "Products",
//     url: "/admin/products",
//     icon: Package,
//   },
//   {
//     title: "Categories",
//     url: "/admin/category",
//     icon: Tags,
//   },
//   {
//     title: "Discounts",
//     url: "/admin/discount",
//     icon: Percent,
//   },
// ];

// const adminMatrimonialItem: SidebarItem = {
//   title: "Matrimonial",
//   url: "/admin/matrimonial",
//   icon: Users,
// };

// const adminItems: SidebarItem[] = [
//   {
//     title: "Orders",
//     url: "/admin/orders",
//     icon: ShoppingCart,
//   },
//   {
//     title: "Users",
//     url: "/admin/users",
//     icon: Users,
//   },

//   {
//     title: "Enquiries",
//     url: "/admin/enquiries",
//     icon: MessageCircle,
//   },
//   {
//     title: "Kundali",
//     url: "/admin/kundali",
//     icon: MessageCircle,
//   },
//   {
//     title: "WhatsApp Requests",
//     url: "/admin/whatsapp-request",
//     icon: MessageCircle,
//   },
//   {
//     title: "Banners",
//     url: "/admin/banner",
//     icon: Image,
//   },
//   {
//     title: "Services",
//     url: "/admin/services",
//     icon: BriefcaseBusiness,
//   },
//   {
//     title: "Service Orders",
//     url: "/admin/service-orders",
//     icon: ClipboardList,
//   },
// ];

// const superAdminItems: SidebarItem[] = [
//   {
//     title: "Staff Management",
//     url: "/admin/staff",
//     icon: UserCog,
//   },
// ];

// const userItems: SidebarItem[] = [
//   {
//     title: "Dashboard",
//     url: "/dashboard",
//     icon: LayoutDashboard,
//   },
//   {
//     title: "My Orders",
//     url: "/dashboard/orders",
//     icon: Package,
//   },
//   {
//     title: "Matrimonial",
//     url: "/dashboard/matrimonial",
//     icon: User,
//   },

//   {
//     title: "Payment History",
//     url: "/dashboard/payments",
//     icon: Package,
//   },
//   {
//     title: "Settings",
//     url: "/dashboard/settings",
//     icon: Settings,
//   },
// ];

// const staffItems: SidebarItem[] = [
//   {
//     title: "Dashboard",
//     url: "/staff",
//     icon: LayoutDashboard,
//   },
//   ...productItems,
//   ...adminItems,
// ];

// const adminNavigation: SidebarItem[] = [
//   dashboardItem,
//   ...productItems,
//   adminMatrimonialItem,
//   ...adminItems,
// ];

// export const sidebarConfig = {
//   USER: userItems,

//   ADMIN: adminNavigation,

//   SUPER_ADMIN: [...adminNavigation, ...superAdminItems],

//   STAFF: staffItems,
// } satisfies Record<Role, SidebarItem[]>;

import type { Role } from "@/generated/prisma/client";
import {
  LayoutDashboard,
  Package,
  Tags,
  Percent,
  Users,
  ShoppingCart,
  MessageCircle,
  Image,
  UserCog,
  Settings,
  User,
  BriefcaseBusiness,
  ClipboardList,
  Wallet,
  Heart,
  ScrollText,
  Headset,
  MessageSquare,
  Send,
  Wrench,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface SidebarItem {
  title: string;
  url: string;
  icon: LucideIcon;
}

const dashboardItem: SidebarItem = {
  title: "Dashboard",
  url: "/admin",
  icon: LayoutDashboard,
};

const productItems: SidebarItem[] = [
  {
    title: "Products",
    url: "/admin/products",
    icon: Package,
  },
  {
    title: "Categories",
    url: "/admin/category",
    icon: Tags,
  },
  {
    title: "Discounts",
    url: "/admin/discount",
    icon: Percent,
  },
];

const adminMatrimonialItem: SidebarItem = {
  title: "Matrimonial",
  url: "/admin/matrimonial",
  icon: Heart,
};

const adminItems: SidebarItem[] = [
  {
    title: "Orders",
    url: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    title: "Users",
    url: "/admin/users",
    icon: Users,
  },
  {
    title: "Enquiries",
    url: "/admin/enquiries",
    icon: Headset,
  },
  {
    title: "Kundali",
    url: "/admin/kundali",
    icon: ScrollText,
  },
  {
    title: "WhatsApp Requests",
    url: "/admin/whatsapp-request",
    icon: MessageSquare,
  },
  {
    title: "Banners",
    url: "/admin/banner",
    icon: Image,
  },
  {
    title: "Services",
    url: "/admin/services",
    icon: Wrench,
  },
  {
    title: "Service Orders",
    url: "/admin/service-orders",
    icon: ClipboardList,
  },
];

const superAdminItems: SidebarItem[] = [
  {
    title: "Staff Management",
    url: "/admin/staff",
    icon: UserCog,
  },
];

const userItems: SidebarItem[] = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Orders",
    url: "/dashboard/orders",
    icon: Package,
  },
  {
    title: "Matrimonial",
    url: "/dashboard/matrimonial",
    icon: Heart,
  },
  {
    title: "Kundali",
    url: "/dashboard/kundali",
    icon: ScrollText,
  },
  {
    title: "Payment History",
    url: "/dashboard/payments",
    icon: Wallet,
  },
  {
    title: "Settings",
    url: "/dashboard/settings",
    icon: Settings,
  },
];

const staffItems: SidebarItem[] = [
  {
    title: "Dashboard",
    url: "/staff",
    icon: LayoutDashboard,
  },
  ...productItems,
  ...adminItems,
];

const adminNavigation: SidebarItem[] = [
  dashboardItem,
  ...productItems,
  adminMatrimonialItem,
  ...adminItems,
];

export const sidebarConfig = {
  USER: userItems,
  ADMIN: adminNavigation,
  SUPER_ADMIN: [...adminNavigation, ...superAdminItems],
  STAFF: staffItems,
} satisfies Record<Role, SidebarItem[]>;
