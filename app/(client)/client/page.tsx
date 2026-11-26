import type { Metadata } from "next";
import { SignOutButton } from "@/components/auth/SignOutButton";
import { requireRole } from "@/lib/auth/access";

export const metadata: Metadata = { title: "Χώρος πελάτη | SupportFlow" };

export default async function ClientPage() {
  await requireRole("CLIENT");

  return (
    <main lang="el" className="grid min-h-dvh place-items-center bg-slate-50 p-6">
      <section className="w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950">Χώρος πελάτη</h1>
        <p className="text-sm leading-relaxed text-slate-600">Συνδέθηκες επιτυχώς στο SupportFlow.</p>
        <SignOutButton />
      </section>
    </main>
  );
}