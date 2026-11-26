import { CreateClientForm } from "@/components/dashboard/CreateClientForm";

export default function NewClientPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">
          Add New Client
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Create a new client account and assign their initial support hours.
        </p>
      </div>

      <CreateClientForm />
    </div>
  );
}