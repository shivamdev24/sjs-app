"use client";

import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";

import type { AuthUser } from "@/lib/auth/session";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { CommandIcon, CircleHelpIcon } from "lucide-react";

import { sidebarConfig } from "@/lib/sidebar-config";
import Link from "next/link";
import Image from "next/image";

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  user: AuthUser;
}

export function AppSidebar({ user, ...props }: AppSidebarProps) {
  const role = user.role;

  console.log("data component rendered with user:", user); // Debugging line to check the user prop
  const navMain = sidebarConfig[role].map((item) => {
    const Icon = item.icon;

    return {
      title: item.title,
      url: item.url,
      icon: <Icon />,
    };
  });

  const navSecondary = [
    {
      title: "Get Help",
      url: "/help",
      icon: <CircleHelpIcon />,
    },
  ];

  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5! borer"
              render={<Link href="/" />}
            >
              <Image
                src="/images/SJS-logo.png"
                alt="Logo"
                width={40}
                height={40}
                className="size-8! rounded-md"
              />

              <span className="text-base font-semibold">
                Sansar Jyotish Sagar
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={navMain} />

        <NavSecondary items={navSecondary} className="mt-auto" />
      </SidebarContent>

      <SidebarFooter>
        <NavUser
          user={{
            name: user.username ?? user.email,
            email: user.email,
            avatar: "",
            role: user.role,
          }}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
