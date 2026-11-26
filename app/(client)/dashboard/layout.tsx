import { AppSidebar } from "@/components/dashboard/AppSidebar";
import { AppTopbar } from "@/components/dashboard/AppTopbar";
import clientAdminSidebarMenu from "@/components/dashboard/ClientSidebarMenu";
import { requireRole } from "@/lib/auth/access";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireRole("CLIENT");
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <div className="flex min-h-screen">
        <AppSidebar homeHref="/dashboard" menu={clientAdminSidebarMenu}/>

        <div className="flex min-w-0 flex-1 flex-col">
          <AppTopbar />

          <main className="flex-1 px-6 py-6 lg:px-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}