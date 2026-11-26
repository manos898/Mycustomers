import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth/access";

export const dynamic = "force-dynamic";

function escapeCsvValue(value: unknown): string {
  const stringValue = value == null ? "" : String(value);

  return `"${stringValue.replace(/"/g, '""')}"`;
}

function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return `${hours}h ${remainingMinutes}m`;
}

export async function GET() {
  const role = (await getSession())?.user.role;
  if (role !== "ADMIN") {
    return NextResponse.json(
      { message: role ? "Forbidden." : "Authentication required." },
      { status: role ? 403 : 401, headers: { "Cache-Control": "no-store" } },
    );
  }
  try {
    const clients = await prisma.client.findMany({
      orderBy: {
        createdAt: "desc",
      },
      include: {
        package: true,
        timeLogs: {
          select: {
            durationMinutes: true,
          },
        },
      },
    });

    const headers = [
      "Name",
      "Email",
      "Website",
      "Phone",
      "Package",
      "Package status",
      "Total hours",
      "Used hours",
      "Remaining hours",
      "Created at",
    ];

    const rows = clients.map((client) => {
      const totalMinutes = client.package?.totalMinutes ?? 0;

      const usedMinutes = client.timeLogs.reduce(
        (total, timeLog) => total + timeLog.durationMinutes,
        0
      );

      const remainingMinutes = Math.max(
        totalMinutes - usedMinutes,
        0
      );

      return [
        client.name,
        client.email,
        client.website,
        client.phone,
        client.package?.name,
        client.package?.status ?? "NO PACKAGE",
        formatMinutes(totalMinutes),
        formatMinutes(usedMinutes),
        formatMinutes(remainingMinutes),
        client.createdAt.toISOString().slice(0, 10),
      ];
    });

    const csv = [headers, ...rows]
      .map((row) => row.map(escapeCsvValue).join(";"))
      .join("\r\n");

    const currentDate = new Date().toISOString().slice(0, 10);
    const filename = `clients-${currentDate}.csv`;

    return new NextResponse(`\uFEFF${csv}`, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${filename}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Clients export failed:", error);

    return NextResponse.json(
      {
        message: "Failed to export clients.",
      },
      {
        status: 500,
      }
    );
  }
}