import Welcome from "@/components/dashboard/Welcome";
const stats = [
  {
    label: "Total Hours Purchased",
    value: "50.0h",
    description: "Across all packages",
  },
  {
    label: "Hours Remaining",
    value: "0.8h",
    description: "Very low balance",
    featured: true,
  },
  {
    label: "Hours Used",
    value: "49.2h",
    description: "Across all packages",
  },
  {
    label: "Active Packages",
    value: "2",
    description: "Currently active",
  },
];

const packages = [
  {
    name: "Website Support Retainer",
    status: "Running Low",
    purchased: "20.0h",
    used: "19.2h",
    remaining: "0.8h",
    startDate: "Apr 15, 2026",
    endDate: "May 15, 2026",
  },
  {
    name: "Design Support Pack",
    status: "Active",
    purchased: "15.0h",
    used: "10.0h",
    remaining: "5.0h",
    startDate: "May 1, 2026",
    endDate: "Jun 1, 2026",
  },
  {
    name: "Development Support Pack",
    status: "Expired",
    purchased: "15.0h",
    used: "15.0h",
    remaining: "0h",
    startDate: "Mar 1, 2026",
    endDate: "Mar 31, 2026",
  },
];

const timeLogs = [
  {
    task: "Homepage text updates",
    date: "May 13, 2026",
    hours: "0.5h",
  },
  {
    task: "Replace product images",
    date: "May 10, 2026",
    hours: "0.75h",
  },
  {
    task: "Contact form issue fix",
    date: "May 8, 2026",
    hours: "1.0h",
  },
  {
    task: "Add new section to landing page",
    date: "May 6, 2026",
    hours: "1.5h",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <Welcome title="Client Dashboard" message = "Welcome back, John." />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={
              stat.featured
                ? "rounded-2xl bg-blue-600 p-5 text-white shadow-sm"
                : "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            }
          >
            <p
              className={
                stat.featured
                  ? "text-sm text-blue-100"
                  : "text-sm text-slate-500"
              }
            >
              {stat.label}
            </p>
            <p className="mt-4 text-3xl font-bold">{stat.value}</p>
            <p
              className={
                stat.featured
                  ? "mt-2 text-sm text-blue-100"
                  : "mt-2 text-sm text-slate-500"
              }
            >
              {stat.description}
            </p>

            {stat.featured && (
              <div className="mt-5">
                <div className="h-2 rounded-full bg-blue-400">
                  <div className="h-2 w-[8%] rounded-full bg-white" />
                </div>
                <p className="mt-2 text-xs text-blue-100">
                  0.8h remaining of 50.0h purchased
                </p>
              </div>
            )}
          </div>
        ))}
      </section>

      <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-red-700">
              Low balance alert: only 0.8h left in Website Support Retainer
            </p>
            <p className="mt-1 text-sm text-red-600/80">
              You&apos;re running low on hours. Get more time to keep your
              projects moving.
            </p>
          </div>

          <button className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700">
            Buy New Package
          </button>
        </div>
      </div>

      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-semibold text-slate-950">
                My Packages
              </h2>
              <a
                href="/dashboard/packages"
                className="text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                View all packages
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Package</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3 font-semibold">Purchased</th>
                    <th className="px-5 py-3 font-semibold">Used</th>
                    <th className="px-5 py-3 font-semibold">Remaining</th>
                    <th className="px-5 py-3 font-semibold">End Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {packages.map((item) => (
                    <tr key={item.name}>
                      <td className="px-5 py-4 font-medium text-slate-950">
                        {item.name}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                          {item.status}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {item.purchased}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {item.used}
                      </td>
                      <td className="px-5 py-4 font-semibold text-slate-950">
                        {item.remaining}
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        {item.endDate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="text-base font-semibold text-slate-950">
                Recent Time Logs
              </h2>
              <a
                href="/dashboard/time-logs"
                className="text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                View all time logs
              </a>
            </div>

            <div className="divide-y divide-slate-100">
              {timeLogs.map((log) => (
                <div
                  key={log.task}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div>
                    <p className="font-medium text-slate-950">{log.task}</p>
                    <p className="mt-1 text-sm text-slate-500">{log.date}</p>
                  </div>
                  <p className="font-semibold text-slate-950">{log.hours}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-950">
                Current Package
              </h2>
              <span className="rounded-full bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-700">
                Running Low
              </span>
            </div>

            <p className="mt-6 text-sm text-slate-500">Package Name</p>
            <p className="mt-1 font-semibold text-slate-950">
              Website Support Retainer
            </p>

            <div className="mt-5 space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Remaining</span>
                <span className="text-sm font-semibold text-red-600">
                  0.8h / 20.0h
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-slate-500">Expires In</span>
                <span className="text-sm font-semibold text-red-600">
                  2 days
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-slate-500">
                  Auto Email Alert
                </span>
                <span className="text-sm font-semibold text-blue-600">On</span>
              </div>
            </div>

            <button className="mt-6 w-full rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100">
              View Package Details
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-slate-950">
              Hours Usage
            </h2>
            <div className="mt-6 flex h-44 items-end gap-3">
              {[40, 65, 95, 120, 80, 50].map((height, index) => (
                <div
                  key={index}
                  className="flex flex-1 items-end rounded-t-lg bg-blue-100"
                  style={{ height }}
                >
                  <div className="h-full w-full rounded-t-lg bg-blue-600" />
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}