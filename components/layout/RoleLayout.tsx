"use client";

import { roleConfig, Role } from "@/config/roleConfig";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";

export default function RoleLayout({
  role,
  children,
}: {
  role: Role;
  children: React.ReactNode;
}) {
  const { title, menu } = roleConfig[role];

  return (
    <div className="flex min-h-screen">
      <Sidebar menu={menu} />
      <div className="flex flex-col flex-1">
        <Navbar title={title} />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
