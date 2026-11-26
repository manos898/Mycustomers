import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ClientTabs from "@/components/dashboard/tabs/TabsBlock";
import DeleteClientButton from "@/components/dashboard/DeleteButton";
import { requireRole } from "@/lib/auth/access";
import type { ClientDetailsPageProps } from "@/app/types/adminClientTypes";

export default async function ClientDetailsPage({
  params,
}: ClientDetailsPageProps) {
  await requireRole("ADMIN");
  const { clientId } = await params;

  const client = await prisma.client.findUnique({
    where: {
      id: clientId,
    },
    include: {
      package: true,
      timeLogs: true,
      tickets: true,
    },
  });

  if (!client) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            {client.name}
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage client info, time logs, tickets and package.
          </p>
        </div>

        <DeleteClientButton
          clientId={client.id}
          clientName={client.name}
        />
      </div>

      <ClientTabs
        client={{
          id: client.id,
          name: client.name,
          email: client.email,
          phone: client.phone,
          website: client.website,
          createdAt: client.createdAt.toISOString(),
          package: client.package
            ? {
              id: client.package.id,
              name: client.package.name,
              totalMinutes: client.package.totalMinutes,
              status: client.package.status,
            }
            : null,
          timeLogs: client.timeLogs.map((timeLog) => ({
            id: timeLog.id,
            title: timeLog.title,
            description: timeLog.description,
            durationMinutes: timeLog.durationMinutes,
            createdAt: timeLog.createdAt.toISOString(),
          })),
        }}
      />
    </div>
  );
}