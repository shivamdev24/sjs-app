"use client";

import {
  createSavedAddress,
  updateSavedAddress,
  deleteSavedAddress,
} from "@/actions/profile";

import { AddressType } from "@/generated/prisma/client";

import {
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Home,
  BriefcaseBusiness,
  MapPinned,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { useFormStatus } from "react-dom";

type SavedAddress = {
  id: string;
  type: AddressType;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  country: string;
  postalCode: string;
};

type Props = {
  addresses: SavedAddress[];
};

const inputClass =
  "w-full rounded-xl border border-[#e8d9c4] bg-white px-4 py-3 text-sm text-[#5c201d] outline-none transition placeholder:text-[#a58c7c] focus:border-[#a80707] focus:ring-2 focus:ring-[#a80707]/10 dark:border-[#57302b] dark:bg-[#1b0909] dark:text-[#f7e9d2]";

function SubmitButton({
  children,
  loadingText,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  loadingText: string;
  variant?: "default" | "outline";
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      variant={variant}
      className={className}
    >
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </Button>
  );
}

function AddressFields({ address }: { address?: SavedAddress }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-[#5c201d] dark:text-[#f2d8a5]">
          Address Type *
        </label>
        <select
          name="type"
          defaultValue={address?.type ?? "SHIPPING"}
          required
          className={inputClass}
        >
          <option value="SHIPPING">Shipping Address</option>
          <option value="BILLING">Billing Address</option>
        </select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-[#5c201d] dark:text-[#f2d8a5]">
          Postal Code *
        </label>
        <input
          name="postalCode"
          defaultValue={address?.postalCode ?? ""}
          placeholder="Enter postal code"
          maxLength={20}
          required
          className={inputClass}
        />
      </div>

      <div className="space-y-2 sm:col-span-2">
        <label className="text-sm font-semibold text-[#5c201d] dark:text-[#f2d8a5]">
          Address Line 1 *
        </label>
        <input
          name="line1"
          defaultValue={address?.line1 ?? ""}
          placeholder="House number, building, street"
          maxLength={200}
          required
          className={inputClass}
        />
      </div>

      <div className="space-y-2 sm:col-span-2">
        <label className="text-sm font-semibold text-[#5c201d] dark:text-[#f2d8a5]">
          Address Line 2
        </label>
        <input
          name="line2"
          defaultValue={address?.line2 ?? ""}
          placeholder="Landmark, area, locality (optional)"
          maxLength={200}
          className={inputClass}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-[#5c201d] dark:text-[#f2d8a5]">
          City *
        </label>
        <input
          name="city"
          defaultValue={address?.city ?? ""}
          placeholder="City"
          maxLength={100}
          required
          className={inputClass}
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-[#5c201d] dark:text-[#f2d8a5]">
          State *
        </label>
        <input
          name="state"
          defaultValue={address?.state ?? ""}
          placeholder="State"
          maxLength={100}
          required
          className={inputClass}
        />
      </div>

      <div className="space-y-2 sm:col-span-2">
        <label className="text-sm font-semibold text-[#5c201d] dark:text-[#f2d8a5]">
          Country *
        </label>
        <input
          name="country"
          defaultValue={address?.country ?? "India"}
          placeholder="Country"
          maxLength={100}
          required
          className={inputClass}
        />
      </div>
    </div>
  );
}

export default function SavedAddressesManager({ addresses }: Props) {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <MapPinned className="h-5 w-5 text-[#a80707] dark:text-[#f2b84b]" />
            <h2 className="text-xl font-bold text-[#5c201d] dark:text-[#f7e9d2]">
              Saved Addresses
            </h2>
          </div>
          <p className="mt-1 text-sm text-[#8b7165] dark:text-[#c9a99a]">
            Manage your shipping and billing addresses.
          </p>
        </div>

        <span className="rounded-full bg-[#f5e8cf] px-3 py-1 text-xs font-bold text-[#80520d] dark:bg-[#493017] dark:text-[#f2c66f]">
          {addresses.length} Saved
        </span>
      </div>

      <div className="rounded-2xl border border-[#eadcc9] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110] sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-[#fce8e5] p-3 text-[#a80707] dark:bg-[#4a201c] dark:text-[#f2b84b]">
            <Plus className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-[#5c201d] dark:text-[#f7e9d2]">
              Add New Address
            </h3>
            <p className="text-xs text-[#8b7165] dark:text-[#c9a99a]">
              Save another delivery or billing address.
            </p>
          </div>
        </div>

        <form action={createSavedAddress} className="space-y-5">
          <AddressFields />

          <SubmitButton
            loadingText="Saving Address..."
            className="rounded-xl bg-[#a80707] px-6 text-white hover:bg-[#850505] dark:bg-[#f2b84b] dark:text-[#32100d] dark:hover:bg-[#e4a832]"
          >
            <Plus className="mr-2 h-4 w-4" />
            Save Address
          </SubmitButton>
        </form>
      </div>

      {addresses.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#ddc9b5] bg-[#fffaf2] px-6 py-12 text-center dark:border-[#57302b] dark:bg-[#24100f]">
          <MapPin className="mx-auto mb-3 h-9 w-9 text-[#c89222]" />
          <h3 className="font-bold text-[#5c201d] dark:text-[#f7e9d2]">
            No saved addresses yet
          </h3>
          <p className="mt-1 text-sm text-[#8b7165] dark:text-[#c9a99a]">
            Add your first address using the form above.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {addresses.map((address) => (
            <div
              key={address.id}
              className="rounded-2xl border border-[#eadcc9] bg-white p-5 shadow-sm dark:border-[#57302b] dark:bg-[#2b1110]"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#fff1d8] p-3 text-[#a66c12] dark:bg-[#493017] dark:text-[#f2b84b]">
                    {address.type === "SHIPPING" ? (
                      <Home className="h-5 w-5" />
                    ) : (
                      <BriefcaseBusiness className="h-5 w-5" />
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-[#5c201d] dark:text-[#f7e9d2]">
                      {address.type === "SHIPPING"
                        ? "Shipping Address"
                        : "Billing Address"}
                    </h3>
                    <span className="text-xs text-[#a17d55]">
                      {address.type}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-1 text-sm leading-relaxed text-[#70574c] dark:text-[#d8bdb0]">
                <p className="font-semibold text-[#5c201d] dark:text-[#f7e9d2]">
                  {address.line1}
                </p>
                {address.line2 && <p>{address.line2}</p>}
                <p>
                  {address.city}, {address.state} {address.postalCode}
                </p>
                <p>{address.country}</p>
              </div>

              <div className="my-5 border-t border-[#eee1d2] dark:border-[#57302b]" />

              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-center gap-2 rounded-xl border border-[#eadcc9] px-4 py-2.5 text-sm font-semibold text-[#8b2922] transition hover:bg-[#fff6eb] dark:border-[#57302b] dark:text-[#f2b84b] dark:hover:bg-[#3a1917]">
                  <Pencil className="h-4 w-4" />
                  Edit Address
                </summary>

                <form action={updateSavedAddress} className="mt-5 space-y-4">
                  <input type="hidden" name="addressId" value={address.id} />

                  <AddressFields address={address} />

                  <SubmitButton
                    loadingText="Updating Address..."
                    className="w-full rounded-xl bg-[#a80707] text-white hover:bg-[#850505] dark:bg-[#f2b84b] dark:text-[#32100d]"
                  >
                    Update Address
                  </SubmitButton>
                </form>
              </details>

              <form action={deleteSavedAddress} className="mt-3">
                <input type="hidden" name="addressId" value={address.id} />

                <SubmitButton
                  variant="outline"
                  loadingText="Deleting Address..."
                  className="w-full rounded-xl border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete Address
                </SubmitButton>
              </form>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
