"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import {
  updateClientInfoSchema,
  updateClientPasswordSchema,
  type UpdateClientInfoInput,
  type UpdateClientPasswordInput,
} from "@/lib/validations/validations";
import { requireRole } from "@/lib/auth/access";

export async function updateClientInfoAction(values: UpdateClientInfoInput) {
  await requireRole("ADMIN");
  const result = updateClientInfoSchema.safeParse(values);

  if (!result.success) {
    return {
      success: false,
      message: "Τα στοιχεία του πελάτη δεν είναι σωστά.",
    };
  }

  const { clientId, name, email, phone, website } = result.data;

  const client = await prisma.client.findUnique({
    where: {
      id: clientId,
    },
  });

  if (!client) {
    return {
      success: false,
      message: "Δεν βρέθηκε ο πελάτης.",
    };
  }

  await prisma.client.update({
    where: {
      id: clientId,
    },
    data: {
      name,
      email: email || null,
      phone: phone || null,
      website: website || null,
    },
  });

  return {
    success: true,
    message: "Τα στοιχεία του πελάτη ενημερώθηκαν με επιτυχία.",
  };
}

export async function updateClientPasswordAction(
  values: UpdateClientPasswordInput
) {
  const result = updateClientPasswordSchema.safeParse(values);

  if (!result.success) {
    return {
      success: false,
      message: "Τα στοιχεία του κωδικού δεν είναι σωστά.",
    };
  }

  const { clientId, password } = result.data;

  const user = await prisma.user.findFirst({
    where: {
      clientId,
      role: "CLIENT",
    },
  });

  if (!user) {
    return {
      success: false,
      message: "Δεν βρέθηκε χρήστης για αυτόν τον πελάτη.",
    };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.update({
    where: {
      id: user.id,
    },
    data: {
      passwordHash,
    },
  });

  return {
    success: true,
    message: "Ο κωδικός άλλαξε με επιτυχία.",
  };
}