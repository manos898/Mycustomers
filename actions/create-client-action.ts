"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { UserRole } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  createClientSchema,
  type CreateClientInput,
} from "@/lib/validations/validations";
import { requireRole } from "@/lib/auth/access";

export async function createClientAction(values: CreateClientInput) {
  await requireRole("ADMIN");
  const result = createClientSchema.safeParse(values);

  if (!result.success) {
    return {
      success: false,
      message: "Τα στοιχεία της φόρμας δεν είναι σωστά.",
    };
  }

  const { name, website, phone, username, password, email, totalHours } = result.data;

  const existingUser = await prisma.user.findUnique({
    where: {
      username,
    },
  });

  if (existingUser) {
    return {
      success: false,
      message: "Υπάρχει ήδη χρήστης με αυτό το username.",
    };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const client = await prisma.client.create({
    data: {
      name,
      website: website || null,
      phone: phone || null,
      email: email || null,

      users: {
        create: {
          username,
          email,
          passwordHash,
          role: UserRole.CLIENT,
        },
      },

      package: {
        create: {
          name: "Support Package",
          totalMinutes: totalHours * 60,
          status: "ACTIVE",
        },
      },
    },
  });
  return {
    success: true,
    message: "Ο πελάτης δημιουργήθηκε με επιτυχία.",
    clientId: client.id,
  };
  //redirect(`/admin/clients/${client.id}`);
}