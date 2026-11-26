import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { getHomeForRole, getSession } from "@/lib/auth/access";

export const metadata: Metadata = { title: "Σύνδεση | SupportFlow" };

export default async function Home() {
  const session = await getSession();
  if (session?.user.role) redirect(getHomeForRole(session.user.role));

  return (
    <main lang="el" className="grid min-h-dvh place-items-center bg-[#edf2fa] px-4 py-7 sm:px-8 sm:py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-[0_30px_90px_-46px_#20376680] md:grid-cols-[0.9fr_1.1fr]">
        <div className="relative isolate flex flex-col justify-between overflow-hidden bg-[#101e3d] px-6 py-6 text-white sm:px-10 md:min-h-[32rem] md:py-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -bottom-46 -z-10 size-112 rounded-full border border-blue-300/20 bg-[radial-gradient(circle_at_center,#3564ce_0%,#1c376d_52%,transparent_73%)]">
            <div className="absolute inset-9 rounded-full border border-blue-200/20" />
            <div className="absolute inset-18 rounded-full border border-blue-200/20" />
            <div className="absolute inset-27 rounded-full border border-blue-200/20" />
          </div>

          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="grid size-10 place-items-center rounded-xl bg-blue-600 text-sm font-bold tracking-tight">SF</span>
            <span className="text-lg font-semibold tracking-tight">SupportFlow</span>
          </div>

          <p className="relative hidden max-w-[15ch] text-3xl leading-tight font-medium tracking-[-0.035em] text-blue-50 md:block lg:text-4xl">
            Διαχείριση υποστήριξης πελατών
          </p>
        </div>

        <div className="grid place-items-center px-6 py-9 sm:px-12 md:py-14">
          <div className="w-full max-w-sm">
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">Σύνδεση</h1>
            <LoginForm />
          </div>
        </div>
      </div>
    </main>
  );
}