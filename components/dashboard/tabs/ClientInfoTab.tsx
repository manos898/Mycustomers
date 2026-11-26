"use client";

import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import InputField from "@/components/dashboard/form-fields/InputField";
import {
  updateClientInfoSchema,
  updateClientPasswordSchema,
  type UpdateClientInfoInput,
  type UpdateClientPasswordInput,
} from "@/lib/validations/validations";
import {
  updateClientInfoAction,
  updateClientPasswordAction,
} from "@/actions/edit-client-action";

type ClientInfoTabProps = {
  client: {
    id: string;
    name: string;
    email: string | null;
    phone: string | null;
    website: string | null;
    createdAt: string;
  };
};

const ClientInfoTab = ({ client }: ClientInfoTabProps) => {
  const [isInfoPending, startInfoTransition] = useTransition();
  const [isPasswordPending, startPasswordTransition] = useTransition();

  const formattedCreatedAt = new Intl.DateTimeFormat("el-GR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(client.createdAt));

  const {
    register: registerInfo,
    handleSubmit: handleInfoSubmit,
    formState: { errors: infoErrors },
    setError: setInfoError,
  } = useForm<UpdateClientInfoInput>({
    resolver: zodResolver(updateClientInfoSchema),
    defaultValues: {
      clientId: client.id,
      name: client.name,
      email: client.email ?? "",
      phone: client.phone ?? "",
      website: client.website ?? "",
    },
  });

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    setError: setPasswordError,
    reset: resetPasswordForm,
  } = useForm<UpdateClientPasswordInput>({
    resolver: zodResolver(updateClientPasswordSchema),
    defaultValues: {
      clientId: client.id,
      password: "",
      confirmPassword: "",
    },
  });

  function onInfoSubmit(values: UpdateClientInfoInput) {
    startInfoTransition(async () => {
      const result = await updateClientInfoAction(values);

      if (result.success === false) {
        toast.error(result.message);

        setInfoError("root", {
          message: result.message,
        });

        return;
      }

      toast.success(result.message);
    });
  }

  function onPasswordSubmit(values: UpdateClientPasswordInput) {
    startPasswordTransition(async () => {
      const result = await updateClientPasswordAction(values);

      if (result.success === false) {
        toast.error(result.message);

        setPasswordError("root", {
          message: result.message,
        });

        return;
      }

      toast.success(result.message);
      resetPasswordForm();
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form
        onSubmit={handleInfoSubmit(onInfoSubmit)}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Client details
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Update the client&apos;s basic information.
            </p>
          </div>

          <button
            type="submit"
            disabled={isInfoPending}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-blue-600 px-4 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isInfoPending ? "Saving..." : "Save changes"}
          </button>
        </div>

        {infoErrors.root?.message && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {infoErrors.root.message}
          </div>
        )}

        <div className="mt-6 space-y-5">
          <input type="hidden" {...registerInfo("clientId")} />

          <div>
            <InputField
              id="client-name"
              htmlFor="client-name"
              label="Name"
              type="text"
              placeholder="Client name"
              registerProps={registerInfo("name")}
            />
            {infoErrors.name && (
              <p className="mt-2 text-xs font-medium text-red-600">
                {infoErrors.name.message}
              </p>
            )}
          </div>

          <div>
            <InputField
              id="client-email"
              htmlFor="client-email"
              label="Email"
              type="email"
              placeholder="client@example.com"
              registerProps={registerInfo("email")}
            />
            {infoErrors.email && (
              <p className="mt-2 text-xs font-medium text-red-600">
                {infoErrors.email.message}
              </p>
            )}
          </div>

          <div>
            <InputField
              id="client-phone"
              htmlFor="client-phone"
              label="Phone"
              type="text"
              placeholder="+30 6900000000"
              registerProps={registerInfo("phone")}
            />
            {infoErrors.phone && (
              <p className="mt-2 text-xs font-medium text-red-600">
                {infoErrors.phone.message}
              </p>
            )}
          </div>

          <div>
            <InputField
              id="client-website"
              htmlFor="client-website"
              label="Website"
              type="url"
              placeholder="https://example.com"
              registerProps={registerInfo("website")}
            />
            {infoErrors.website && (
              <p className="mt-2 text-xs font-medium text-red-600">
                {infoErrors.website.message}
              </p>
            )}
          </div>

          <InputField
            id="client-created-at"
            htmlFor="client-created-at"
            label="Created at"
            type="text"
            placeholder=""
            registerProps={{
              value: formattedCreatedAt,
              readOnly: true,
            }}
          />
        </div>
      </form>

      <form
        onSubmit={handlePasswordSubmit(onPasswordSubmit)}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-lg font-semibold text-slate-900">
          Change password
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Set a new password for this client&apos;s account.
        </p>

        {passwordErrors.root?.message && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {passwordErrors.root.message}
          </div>
        )}

        <div className="mt-6 space-y-5">
          <input type="hidden" {...registerPassword("clientId")} />

          <div>
            <InputField
              id="password"
              htmlFor="password"
              label="New password"
              type="password"
              placeholder="Enter new password"
              registerProps={registerPassword("password")}
            />
            {passwordErrors.password && (
              <p className="mt-2 text-xs font-medium text-red-600">
                {passwordErrors.password.message}
              </p>
            )}
          </div>

          <div>
            <InputField
              id="confirmPassword"
              htmlFor="confirmPassword"
              label="Confirm password"
              type="password"
              placeholder="Confirm new password"
              registerProps={registerPassword("confirmPassword")}
            />
            {passwordErrors.confirmPassword && (
              <p className="mt-2 text-xs font-medium text-red-600">
                {passwordErrors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPasswordPending}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPasswordPending ? "Changing..." : "Change password"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ClientInfoTab;