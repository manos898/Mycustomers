"use server";

import {
  createTimeLogSchema,
  type CreateTimeLogInput,
} from "@/lib/validations/validations";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth/access";

export async function createTimeLogAction(values: CreateTimeLogInput) {
  await requireRole("ADMIN");
  const result = createTimeLogSchema.safeParse(values);

  if (!result.success) {
    return {
      success: false,
      message: "Τα στοιχεία του time log δεν είναι σωστά.",
    };
  }

  const { clientId, packageId, title, description, hours, minutes } =
    result.data;

  const clientPackage = await prisma.package.findUnique({
    where: {
      id: packageId,
    },
  });

  if (!clientPackage || clientPackage.clientId !== clientId) {
    return {
      success: false,
      message: "Δεν βρέθηκε έγκυρο πακέτο για αυτόν τον πελάτη.",
    };
  }

  const durationMinutes = hours * 60 + minutes;

  await prisma.timeLog.create({
    data: {
      clientId,
      packageId,
      title,
      description: description || null,
      durationMinutes,
    },
  });

  return {
    success: true,
    message: "Το time log δημιουργήθηκε με επιτυχία.",
  };
}