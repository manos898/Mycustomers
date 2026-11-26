"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { toast } from "sonner";

import { formatMinutesToHours } from "@/lib/format-time";
import {
  updateClientPackageSchema,
  type UpdateClientPackageInput,
} from "@/lib/validations/validations";
import { updateClientPackageAction } from "@/actions/edit-package-hours";

type ClientPackage = {
  id: string;
  name: string;
  totalMinutes: number;
  status: "ACTIVE" | "EXPIRED" | "PAUSED";
};

type ClientPackageTabProps = {
  clientId: string;
  package: ClientPackage | null;
};

const ClientPackageTab = ({
  clientId,
  package: clientPackage,
}: ClientPackageTabProps) => {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm<z.input<typeof updateClientPackageSchema>, unknown, UpdateClientPackageInput>({
    resolver: zodResolver(updateClientPackageSchema),
    defaultValues: {
      clientId,
      packageId: clientPackage?.id ?? "",
      hoursToAdd: 0,
      minutesToAdd: 0,
      status: clientPackage?.status ?? "ACTIVE",
    },
  });

  if (!clientPackage) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Package</h2>
        <p className="mt-2 text-sm text-slate-500">
          This client does not have a package yet.
        </p>
      </div>
    );
  }
const packageId = clientPackage.id;
  function onSubmit(values: UpdateClientPackageInput) {
    startTransition(async () => {
      const result = await updateClientPackageAction(values);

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
        packageId,
        hoursToAdd: 0,
        minutesToAdd: 0,
        status: values.status,
      });

      setIsEditing(false);
      router.refresh();
    });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Package</h2>
          <p className="mt-1 text-sm text-slate-500">
            Manage the client&apos;s support package hours and status.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsEditing((current) => !current)}
          className="inline-flex h-10 items-center justify-center rounded-xl bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          {isEditing ? "Cancel edit" : "Edit package"}
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Package name</p>
          <p className="mt-2 font-semibold text-slate-900">
            {clientPackage.name}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Total hours</p>
          <p className="mt-2 font-semibold text-slate-900">
            {formatMinutesToHours(clientPackage.totalMinutes)}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Status</p>
          <p className="mt-2">
            <span
              className={
                clientPackage.status === "ACTIVE"
                  ? "inline-flex rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700"
                  : clientPackage.status === "PAUSED"
                    ? "inline-flex rounded-full bg-orange-100 px-2.5 py-1 text-xs font-semibold text-orange-700"
                    : "inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600"
              }
            >
              {clientPackage.status}
            </span>
          </p>
        </div>
      </div>

      {isEditing && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5"
        >
          <h3 className="text-base font-semibold text-slate-900">
            Edit package
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Add extra time to this package and update its status.
          </p>

          {errors.root?.message && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {errors.root.message}
            </div>
          )}

          <input type="hidden" {...register("clientId")} />
          <input type="hidden" {...register("packageId")} />

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            <div>
              <label
                htmlFor="hoursToAdd"
                className="block text-sm font-medium text-slate-700"
              >
                Hours to add
              </label>
              <input
                id="hoursToAdd"
                type="number"
                min="0"
                step="1"
                {...register("hoursToAdd", { valueAsNumber: true })}
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {errors.hoursToAdd && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {errors.hoursToAdd.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="minutesToAdd"
                className="block text-sm font-medium text-slate-700"
              >
                Minutes to add
              </label>
              <input
                id="minutesToAdd"
                type="number"
                min="0"
                max="59"
                step="1"
                {...register("minutesToAdd", { valueAsNumber: true })}
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />
              {errors.minutesToAdd && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {errors.minutesToAdd.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="status"
                className="block text-sm font-medium text-slate-700"
              >
                Status
              </label>
              <select
                id="status"
                {...register("status")}
                className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              >
                <option value="ACTIVE">Active</option>
                <option value="PAUSED">Paused</option>
                <option value="EXPIRED">Expired</option>
              </select>
              {errors.status && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {errors.status.message}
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
              {isPending ? "Saving..." : "Save package changes"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ClientPackageTab;