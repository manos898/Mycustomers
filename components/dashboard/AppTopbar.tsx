import { SignOutButton } from "@/components/auth/SignOutButton";

export function AppTopbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-slate-500">Dashboard</p>
        </div>

        <div className="flex flex-1 justify-end gap-4">
          <SignOutButton />
          {/* <div className="hidden w-full max-w-md md:block">
            <input
              type="search"
              placeholder="Search requests, packages, time logs..."
              className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </div> */}

          {/* <button className="relative flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50">
            <span className="text-lg">🔔</span>
            <span className="absolute right-2 top-2 size-2 rounded-full bg-blue-600" />
          </button> */}

          {/* <button className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 transition hover:bg-slate-50">
            <div className="size-8 rounded-full bg-slate-200" />
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold leading-none text-slate-950">
                John Smith
              </p>
              <p className="mt-1 text-xs text-slate-500">Client</p>
            </div>
          </button> */}
        </div>
      </div>
    </header>
  );
}