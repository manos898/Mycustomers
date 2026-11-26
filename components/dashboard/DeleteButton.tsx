"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { deleteClientAction } from "@/actions/delete-client-action";

type DeleteClientButtonProps = {
  clientId: string;
  clientName: string;
};

const DeleteClientButton = ({
  clientId,
  clientName,
}: DeleteClientButtonProps) => {
  const router = useRouter();

  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${clientName}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    startTransition(async () => {
      const result = await deleteClientAction(clientId);

      if (result.success === false) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);

      router.push("/admin/clients");
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={isPending}
      className="inline-flex h-10 items-center justify-center rounded-xl border border-red-200 bg-white px-4 text-sm font-medium text-red-600 transition hover:border-red-300 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {isPending ? "Deleting..." : "Delete client"}
    </button>
  );
};

export default DeleteClientButton;