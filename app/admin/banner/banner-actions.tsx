"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { deleteBanner, toggleBannerStatus } from "@/actions/Banners";

import { Button } from "@/components/ui/button";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type Props = {
  id: string;
  isActive: boolean;
};

export default function BannerActions({ id, isActive }: Props) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleToggle() {
    startTransition(async () => {
      await toggleBannerStatus(id, !isActive);
      router.refresh();
    });
  }

  function handleDelete() {
    startTransition(async () => {
      await deleteBanner(id);
      router.refresh();
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        disabled={pending}
        onClick={handleToggle}
      >
        {pending ? "Processing..." : isActive ? "Deactivate" : "Activate"}
      </Button>

      <AlertDialog>
        <AlertDialogTrigger>
          <Button variant="destructive" size="sm" disabled={pending}>
            Delete
          </Button>
        </AlertDialogTrigger>

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this banner?</AlertDialogTitle>

            <AlertDialogDescription>
              This action permanently deletes the banner and attempts to remove
              its Cloudinary image.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>

            <AlertDialogAction onClick={handleDelete} disabled={pending}>
              Delete Banner
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
