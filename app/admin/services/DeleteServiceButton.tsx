"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { deleteServiceAction } from "@/actions/services/actions";

type DeleteServiceButtonProps = {
  serviceId: string;
  serviceName: string;
};

export default function DeleteServiceButton({
  serviceId,
  serviceName,
}: DeleteServiceButtonProps) {
  const [isDeleting, startTransition] = useTransition();
  const router = useRouter();

  function handleDelete() {
    if (isDeleting) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${serviceName}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    startTransition(async () => {
      try {
        const result = await deleteServiceAction(serviceId);

        if (!result.success) {
          toast.error(result.message || "Failed to delete service.");
          return;
        }

        toast.success(result.message || "Service deleted successfully.");
        router.refresh();
      } catch (error) {
        console.error("Delete service error:", error);
        toast.error("Failed to delete service. Please try again.");
      }
    });
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={handleDelete}
      disabled={isDeleting}
      aria-label={`Delete ${serviceName}`}
      title={`Delete ${serviceName}`}
      className="size-11 shrink-0 rounded-xl border-red-200 bg-white text-red-600 shadow-sm transition-all duration-200 hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2"
    >
      {isDeleting ? (
        <Loader2 className="size-4 animate-spin" />
      ) : (
        <Trash2 className="size-4" />
      )}
    </Button>
  );
}
