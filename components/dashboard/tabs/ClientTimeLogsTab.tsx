"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type { z } from "zod";

import { formatMinutesToHours } from "@/lib/format-time";
import {
  createTimeLogSchema,
  type CreateTimeLogInput,
} from "@/lib/validations/validations";
import { createTimeLogAction } from "@/actions/add-client-time-log";

type TimeLog = {
  id: string;
  title: string;
  description: string | null;
  durationMinutes: number;
  createdAt: string;
};

type ClientTimeLogsTabProps = {
  clientId: string;
  packageId: string | null;
  timeLogs: TimeLog[];
};

const ClientTimeLogsTab = ({
  clientId,
  packageId,
  timeLogs,
}: ClientTimeLogsTabProps) => {
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm<z.input<typeof createTimeLogSchema>, unknown, CreateTimeLogInput>({
    resolver: zodResolver(createTimeLogSchema),
    defaultValues: {
      clientId,
      packageId: packageId ?? "",
      title: "",
      description: "",
      hours: 0,
      minutes: 0,
    },
  });

  function onSubmit(values: CreateTimeLogInput) {
    startTransition(async () => {
      const result = await createTimeLogAction(values);

      if (result.success === false) {
        toast.error(result.message);

        setError("root", {
          message: result.message,
        });

        return;
      }

      toast.success(result.message);

      reset({
        clientId,
        packageId: packageId ?? "",
        title: "",
        description: "",
        hours: 0,
        minutes: 0,
      });

      setIsAdding(false);
      router.refresh();
    });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Time Logs</h2>
          <p className="mt-1 text-sm text-slate-500">
            View and add time spent for this client.
          </p>
        </div>

        <button
          type="button"
          disabled={!packageId}
          onClick={() => setIsAdding((current) => !current)}
          className="inline-flex h-10 items-center justify-center rounded-xl bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isAdding ? "Cancel" : "Add new time log"}
        </button>
      </div>

      {!packageId && (
        <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm text-orange-700">
          This client does not have a package yet. Add a package before creating
          time logs.
        </div>
      )}

      {isAdding && packageId && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5"
        >
          <h3 className="text-base font-semibold text-slate-900">
            Add new time log
          </h3>

          {errors.root?.message && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {errors.root.message}
            </div>
          )}

          <input type="hidden" {...register("clientId")} />
          <input type="hidden" {...register("packageId")} />

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label
                htmlFor="title"
                className="block text-sm font-medium text-slate-700"
              >
                Title
              </label>
              <input
                id="title"
                type="text"
                placeholder="Homepage text updates"
                {...register("title")}
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {errors.title && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-slate-700"
              >
                Description
              </label>
              <textarea
                id="description"
                rows={4}
                placeholder="Describe what you worked on..."
                {...register("description")}
                className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {errors.description && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="hours"
                className="block text-sm font-medium text-slate-700"
              >
                Hours
              </label>
              <input
                id="hours"
                type="number"
                min="0"
                step="1"
                {...register("hours", { valueAsNumber: true })}
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {errors.hours && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {errors.hours.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="minutes"
                className="block text-sm font-medium text-slate-700"
              >
                Minutes
              </label>
              <input
                id="minutes"
                type="number"
                min="0"
                max="59"
                step="1"
                {...register("minutes", { valueAsNumber: true })}
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {errors.minutes && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {errors.minutes.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={isPending}
              className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Saving..." : "Save time log"}
            </button>
          </div>
        </form>
      )}

      <div className="mt-6">
        {timeLogs.length > 0 ? (
          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Title</th>
                  <th className="px-5 py-3 font-semibold">Description</th>
                  <th className="px-5 py-3 font-semibold">Duration</th>
                  <th className="px-5 py-3 font-semibold">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 bg-white">
                {timeLogs.map((timeLog) => (
                  <tr key={timeLog.id} className="transition hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-900">
                      {timeLog.title}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {timeLog.description || (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-900">
                      {formatMinutesToHours(timeLog.durationMinutes)}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {new Intl.DateTimeFormat("el-GR", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      }).format(new Date(timeLog.createdAt))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <h3 className="text-base font-semibold text-slate-900">
              No time logs yet
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Add the first time log for this client.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientTimeLogsTab;