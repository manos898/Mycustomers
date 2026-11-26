import "server-only";

import type { UserRole } from "@prisma/client";
import { redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "@/auth";

const roleHome = {
  ADMIN: "/admin",
  CLIENT: "/client",
} satisfies Record<UserRole, string>;

export const getSession = cache(() => auth());

export function getHomeForRole(role: UserRole) {
  return roleHome[role];
}

export async function requireRole(role: UserRole) {
  const session = await getSession();
  const currentRole = session?.user.role;

  if (!currentRole) redirect("/");
  if (currentRole !== role) redirect(getHomeForRole(currentRole));
}