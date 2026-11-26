import Welcome from "@/components/dashboard/Welcome";
import Card from "@/components/dashboard/Card";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { requireRole } from "@/lib/auth/access";

export default async function DashboardPage() {
  await requireRole("ADMIN");
  const totalClients = await prisma.client.count();

  return (
    <div className="space-y-6">
      <Welcome title="Admin Dashboard" />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card title="Number of Clients" number={totalClients} />
      </section>

    </div>
  );
}