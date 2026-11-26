"use client";

import { toast } from "sonner";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import Link from "next/link";
import InputField from "./form-fields/InputField";
import {
  createClientSchema,
  type CreateClientInput,
} from "@/lib/validations/validations";
import { createClientAction } from "@/actions/create-client-action";

export function CreateClientForm() {
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset
  } = useForm<z.input<typeof createClientSchema>, unknown, CreateClientInput>({
    resolver: zodResolver(createClientSchema),
    defaultValues: {
      name: "",
      website: "",
      phone: "",
      email: "",
      username: "",
      password: "",
      totalHours: 20,
    },
  });

  function onSubmit(values: CreateClientInput) {
    startTransition(async () => {
      const result = await createClientAction(values);

      if (result?.success === false) {
        toast.error(result.message);

        setError("root", {
          message: result.message,
        });

        return;
      }

      if (result?.success === true) {
        toast.success(result.message);
        reset();
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      {errors.root?.message && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {errors.root.message}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <InputField
            id="name"
            type="text"
            placeholder="John Smith"
            registerProps={register("name")}
            htmlFor="name"
            label="Client Name"
          />
          {errors.name && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <InputField
            id="email"
            type="email"
            placeholder="Email"
            registerProps={register("email")}
            htmlFor="email"
            label="Client Email"
          />
          {errors.email && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <InputField
            id="website"
            type="url"
            placeholder="https://example.com"
            registerProps={register("website")}
            htmlFor="website"
            label="Website"
          />
          {errors.website && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {errors.website.message}
            </p>
          )}
        </div>

        <div>
          <InputField
            id="phone"
            type="text"
            placeholder="+30 6900000000"
            registerProps={register("phone")}
            htmlFor="phone"
            label="Phone"
          />
          {errors.phone && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <InputField
            id="username"
            type="text"
            placeholder="client_username"
            registerProps={register("username")}
            htmlFor="username"
            label="Username"
          />
          {errors.username && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {errors.username.message}
            </p>
          )}
        </div>

        <div>
          <InputField
            id="password"
            type="password"
            placeholder="••••••••"
            registerProps={register("password")}
            htmlFor="password"
            label="Password"
          />
          {errors.password && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <InputField
            id="totalHours"
            type="number"
            placeholder="20"
            registerProps={register("totalHours", { valueAsNumber: true })}
            htmlFor="totalHours"
            label="Initial Package Hours"
          />
          {errors.totalHours && (
            <p className="mt-2 text-xs font-medium text-red-600">
              {errors.totalHours.message}
            </p>
          )}
          <p className="mt-2 text-xs text-slate-500">
            Example: 20 means 20 support hours.
          </p>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-end gap-3 border-t border-slate-100 pt-6">
        <Link
          href="/admin/clients"
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isPending}
          className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Creating..." : "Create Client"}
        </button>
      </div>
    </form>
  );
}