// "use client";

// import { useTransition } from "react";
// import { useRouter } from "next/navigation";

// import { deleteBanner, toggleBannerStatus } from "@/actions/Banners";

// import { Button } from "@/components/ui/button";

// import {
//   AlertDialog,
//   AlertDialogAction,
//   AlertDialogCancel,
//   AlertDialogContent,
//   AlertDialogDescription,
//   AlertDialogFooter,
//   AlertDialogHeader,
//   AlertDialogTitle,
//   AlertDialogTrigger,
// } from "@/components/ui/alert-dialog";

// import { Power, Trash2, Loader2, CheckCircle2, XCircle } from "lucide-react";

// type Props = {
//   id: string;
//   isActive: boolean;
// };

// export default function BannerActions({ id, isActive }: Props) {
//   const [pending, startTransition] = useTransition();
//   const router = useRouter();

//   function handleToggle() {
//     startTransition(async () => {
//       await toggleBannerStatus(id, !isActive);
//       router.refresh();
//     });
//   }

//   function handleDelete() {
//     startTransition(async () => {
//       await deleteBanner(id);
//       router.refresh();
//     });
//   }

//   return (
//     <div className="flex flex-wrap items-center gap-2">
//       {/* Activate / Deactivate */}
//       <Button
//         variant="outline"
//         size="sm"
//         disabled={pending}
//         onClick={handleToggle}
//         className="gap-2"
//       >
//         {pending ? (
//           <Loader2 className="size-4 animate-spin" />
//         ) : isActive ? (
//           <XCircle className="size-4 text-amber-500" />
//         ) : (
//           <CheckCircle2 className="size-4 text-emerald-500" />
//         )}

//         {pending ? "Processing..." : isActive ? "Deactivate" : "Activate"}
//       </Button>

//       {/* Delete */}
//       <AlertDialog>
//         <AlertDialogTrigger>
//           <Button
//             variant="destructive"
//             size="sm"
//             disabled={pending}
//             className="gap-2"
//           >
//             <Trash2 className="size-4" />
//             Delete
//           </Button>
//         </AlertDialogTrigger>

//         <AlertDialogContent>
//           <AlertDialogHeader>
//             <AlertDialogTitle className="flex items-center gap-2">
//               <Trash2 className="size-5 text-destructive" />
//               Delete this banner?
//             </AlertDialogTitle>

//             <AlertDialogDescription>
//               This action permanently deletes the banner and attempts to remove
//               its Cloudinary image. This action cannot be undone.
//             </AlertDialogDescription>
//           </AlertDialogHeader>

//           <AlertDialogFooter>
//             <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>

//             <AlertDialogAction
//               onClick={handleDelete}
//               disabled={pending}
//               className="gap-2 bg-destructive text-destructive-foreground hover:bg-destructive/90"
//             >
//               {pending ? (
//                 <>
//                   <Loader2 className="size-4 animate-spin" />
//                   Deleting...
//                 </>
//               ) : (
//                 <>
//                   <Trash2 className="size-4" />
//                   Delete Banner
//                 </>
//               )}
//             </AlertDialogAction>
//           </AlertDialogFooter>
//         </AlertDialogContent>
//       </AlertDialog>
//     </div>
//   );
// }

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

import {
  Power,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  X,
} from "lucide-react";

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
    <div className="flex items-center gap-2 rounded-2xl border border-[#eadbc8] bg-[#faf6ef] p-2 dark:border-[#57302b] dark:bg-[#1b0c0b]">
      {/* Status action */}
      <Button
        type="button"
        disabled={pending}
        onClick={handleToggle}
        variant="ghost"
        size="sm"
        className={`h-9 gap-2 rounded-xl px-3 text-xs font-bold transition-all duration-200 ${
          isActive
            ? "bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20"
            : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:hover:bg-emerald-500/20"
        }`}
      >
        {pending ? (
          <Loader2 className="size-3.5 animate-spin" />
        ) : isActive ? (
          <Power className="size-3.5" />
        ) : (
          <CheckCircle2 className="size-3.5" />
        )}

        {pending ? "Updating" : isActive ? "Deactivate" : "Activate"}
      </Button>

      <div className="h-6 w-px bg-[#e4d5c2] dark:bg-[#57302b]" />

      {/* Delete action */}
      <AlertDialog>
        <AlertDialogTrigger>
          <Button
            type="button"
            disabled={pending}
            variant="ghost"
            size="sm"
            className="h-9 gap-2 rounded-xl px-3 text-xs font-bold text-red-600 transition-all duration-200 hover:bg-red-100 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-500/10 dark:hover:text-red-300"
          >
            <Trash2 className="size-3.5" />
            Delete
          </Button>
        </AlertDialogTrigger>

        <AlertDialogContent className="max-w-[420px] overflow-hidden rounded-3xl border border-[#eadbc8] bg-[#fffaf2] p-0 shadow-2xl dark:border-[#57302b] dark:bg-[#24100f]">
          <div className="relative overflow-hidden border-b border-red-100 bg-gradient-to-br from-red-50 via-[#fff5eb] to-[#f8ead7] p-6 dark:border-red-950/50 dark:from-red-950/40 dark:via-[#351715] dark:to-[#24100f]">
            <div className="absolute -right-8 -top-10 size-36 rounded-full bg-red-200/30 blur-2xl dark:bg-red-500/10" />

            <div className="relative flex items-start justify-between">
              <div className="flex size-14 items-center justify-center rounded-2xl border border-red-200 bg-white text-red-600 shadow-sm dark:border-red-900 dark:bg-red-950/50 dark:text-red-400">
                <Trash2 className="size-6" />
              </div>

              <AlertDialogCancel className="size-8 rounded-full border-0 bg-white/70 p-0 text-[#80564a] hover:bg-white hover:text-red-600 dark:bg-[#2b1110] dark:text-[#d6b8a7] dark:hover:bg-[#421c19]">
                <X className="size-4" />
                <span className="sr-only">Close</span>
              </AlertDialogCancel>
            </div>

            <div className="relative mt-5 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-red-600 dark:text-red-400">
                Permanent action
              </p>
              <AlertDialogTitle className="text-xl font-black tracking-tight text-[#5c201d] dark:text-[#fff1dc]">
                Delete this banner?
              </AlertDialogTitle>
            </div>
          </div>

          <div className="space-y-5 p-6">
            <AlertDialogHeader>
              <AlertDialogDescription className="text-sm leading-6 text-[#80564a] dark:text-[#d6b8a7]">
                You are about to permanently remove this banner. Its associated
                Cloudinary image will also be targeted for removal.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-900/60 dark:bg-amber-950/20">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <p className="text-xs leading-5 text-amber-800 dark:text-amber-300">
                This operation cannot be undone. Make sure you no longer need
                this banner.
              </p>
            </div>

            <AlertDialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:gap-2">
              <AlertDialogCancel
                disabled={pending}
                className="h-10 flex-1 rounded-xl border-[#e4d5c2] bg-white font-semibold text-[#78332b] hover:bg-[#f8eee0] dark:border-[#57302b] dark:bg-[#2b1110] dark:text-[#f8e9d5] dark:hover:bg-[#351715]"
              >
                Keep Banner
              </AlertDialogCancel>

              <AlertDialogAction
                onClick={handleDelete}
                disabled={pending}
                className="h-10 flex-1 gap-2 rounded-xl bg-red-600 font-bold text-white shadow-sm shadow-red-600/20 hover:bg-red-700 dark:bg-red-700 dark:hover:bg-red-600"
              >
                {pending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 className="size-4" />
                    Delete Banner
                  </>
                )}
              </AlertDialogAction>
            </AlertDialogFooter>

            <div className="flex items-center justify-center gap-1.5 text-[10px] font-medium text-[#9b8170] dark:text-[#a98b7b]">
              <ShieldCheck className="size-3" />
              Admin action · Confirmation required
            </div>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
