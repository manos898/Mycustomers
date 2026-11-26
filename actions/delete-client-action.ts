"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth/access";

export async function deleteClientAction(
  clientId: string
) {
  await requireRole("ADMIN");
  if (!clientId) {
    return {
      success: false,
      message: "Δεν δόθηκε το ID του πελάτη.",
    };
  }

  try {
    const client = await prisma.client.findUnique({
      where: {
        id: clientId,
      },
      select: {
        id: true,
      },
    });

    if (!client) {
      return {
        success: false,
        message: "Ο πελάτης δεν βρέθηκε.",
      };
    }

    await prisma.client.delete({
      where: {
        id: clientId,
      },
    });

    revalidatePath("/admin/clients");

    return {
      success: true,
      message: "Ο πελάτης διαγράφηκε με επιτυχία.",
    };
  } catch (error) {
    console.error("Delete client error:", error);

    return {
      success: false,
      message: "Παρουσιάστηκε πρόβλημα κατά τη διαγραφή του πελάτη.",
    };
  }
}