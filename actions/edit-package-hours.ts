"use server";

import { prisma } from "@/lib/prisma";
import {
  updateClientPackageSchema,
  type UpdateClientPackageInput,
} from "@/lib/validations/validations";
import { requireRole } from "@/lib/auth/access";

export async function updateClientPackageAction(
  values: UpdateClientPackageInput
) {
  await requireRole("ADMIN");
  const result = updateClientPackageSchema.safeParse(values);

  if (!result.success) {
    return {
      success: false,
      message: "Τα στοιχεία του πακέτου δεν είναι σωστά.",
    };
  }

  const { packageId, hoursToAdd, minutesToAdd, status } = result.data;

  const extraMinutes = hoursToAdd * 60 + minutesToAdd;

  const clientPackage = await prisma.package.findUnique({
    where: {
      id: packageId,
    },
  });

  if (!clientPackage) {
    return {
      success: false,
      message: "Δεν βρέθηκε το πακέτο.",
    };
  }

  await prisma.package.update({
    where: {
      id: packageId,
    },
    data: {
      totalMinutes: {
        increment: extraMinutes,
      },
      status,
    },
  });

  return {
    success: true,
    message: "Το πακέτο ενημερώθηκε με επιτυχία.",
  };
}