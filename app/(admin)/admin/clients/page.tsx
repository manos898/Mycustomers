import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatMinutesToHours } from "@/lib/format-time";
import Card from "@/components/dashboard/Card";
import PaginationBlock from "@/components/dashboard/PaginationBlock";
import type { AdminClientsPageProps } from "@/app/types/adminClientTypes";
import { requireRole } from "@/lib/auth/access";


const CLIENTS_PER_PAGE = 5;

export default async function AdminClientsPage({
  searchParams,
}: AdminClientsPageProps) {
  await requireRole("ADMIN");
  const { page } = await searchParams;

  const currentPage = Number(page) > 0 ? Number(page) : 1;

  const totalClients = await prisma.client.count();

  const totalPages = Math.ceil(totalClients / CLIENTS_PER_PAGE);

  const clients = await prisma.client.findMany({
    orderBy: {
      createdAt: "desc",
    },
    skip: (currentPage - 1) * CLIENTS_PER_PAGE,
    take: CLIENTS_PER_PAGE,
    include: {
      package: true,
      timeLogs: true,
    },
  });

  const clientsWithHours = clients.map((client) => {
    const totalMinutes = client.package?.totalMinutes ?? 0;

    const usedMinutes = client.timeLogs.reduce(
      (total, timeLog) => total + timeLog.durationMinutes,
      0
    );

    const remainingMinutes = Math.max(totalMinutes - usedMinutes, 0);

    return {
      ...client,
      totalMinutes,
      usedMinutes,
      remainingMinutes,
    };
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">
            All Clients
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your clients, their support hours, tickets and time logs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/api/admin/clients/export"
            download
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
          >
            Export Clients
          </a>

          <Link
            href="/admin/clients/new"
            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Add New Client
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card title="Total Clients" number={totalClients} />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-slate-950">
              Clients
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View client details, package balance and support activity.
            </p>
          </div>
        </div>

        {clientsWithHours.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Client</th>
                    <th className="px-5 py-3 font-semibold">Website</th>
                    <th className="px-5 py-3 font-semibold">Phone</th>
                    <th className="px-5 py-3 font-semibold">Total Hours</th>
                    <th className="px-5 py-3 font-semibold">Used</th>
                    <th className="px-5 py-3 font-semibold">Remaining</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 text-right font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {clientsWithHours.map((client) => {
                    const isLowBalance =
                      client.remainingMinutes > 0 &&
                      client.remainingMinutes <= 60;

                    return (
                      <tr
                        key={client.id}
                        className="transition hover:bg-slate-50"
                      >
                        <td className="px-5 py-4">
                          <div>
                            <p className="font-semibold text-slate-950">
                              {client.name}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              Created{" "}
                              {client.createdAt.toLocaleDateString("en-GB")}
                            </p>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {client.website ? (
                            <a
                              href={client.website}
                              target="_blank"
                              rel="noreferrer"
                              className="font-medium text-blue-600 hover:text-blue-700"
                            >
                              {client.website}
                            </a>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {client.phone || (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>

                        <td className="px-5 py-4 font-medium text-slate-950">
                          {formatMinutesToHours(client.totalMinutes)}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {formatMinutesToHours(client.usedMinutes)}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={
                              isLowBalance
                                ? "font-semibold text-red-600"
                                : "font-semibold text-slate-950"
                            }
                          >
                            {formatMinutesToHours(client.remainingMinutes)}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          {client.package ? (
                            <span
                              className={
                                client.package.status === "ACTIVE"
                                  ? "rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700"
                                  : "rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600"
                              }
                            >
                              {client.package.status}
                            </span>
                          ) : (
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
                              No package
                            </span>
                          )}
                        </td>

                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/admin/clients/${client.id}`}
                            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                          >
                            View Client
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <PaginationBlock
              totalPages={totalPages}
              currentPage={currentPage}
            />
          </>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-xl">
              👥
            </div>

            <h3 className="mt-4 text-base font-semibold text-slate-950">
              No clients yet
            </h3>

            <p className="mt-1 max-w-sm text-sm text-slate-500">
              Create your first client and assign their initial support hours.
            </p>

            <Link
              href="/admin/clients/new"
              className="mt-5 inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Add New Client
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}