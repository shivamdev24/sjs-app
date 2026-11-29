import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { requireMatrimonialStaff } from "@/lib/auth/require-matrimonial-staff";
import { updateMatrimonialStatus } from "@/actions/Matrimonial";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function MatrimonialProfileDetail({ params }: Props) {
  await requireMatrimonialStaff();

  const { id } = await params;

  const profile = await prisma.matrimonialProfile.findUnique({
    where: { id },
    include: {
      user: {
        include: {
          profile: {
            include: {
              address: true,
            },
          },
          matrimonialSubscriptions: {
            orderBy: {
              createdAt: "desc",
            },
          },
          matrimonialPurchases: {
            orderBy: { createdAt: "desc" },
            include: {
              matrimonialProfile: {
                select: {
                  id: true,
                  fullName: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!profile) notFound();

  const owner = profile.user;
  const userProfile = owner.profile;
  const subscription = owner.matrimonialSubscriptions[0] ?? null;

  console.log("subscription in matrimonial admin / [id] page :", subscription);

  return (
    <main className="mx-auto max-w-5xl space-y-6 p-6">
      <div>
        <Link
          href="/admin/matrimonial/matrimonial-profiles"
          className="text-sm text-muted-foreground"
        >
          ← Back to profiles
        </Link>

        <h1 className="mt-3 text-2xl font-bold">{profile.fullName}</h1>

        <p className="text-muted-foreground">Profile ID: {profile.id}</p>
      </div>

      <section className="rounded-lg border p-5 bg-white">
        <h2 className="mb-4 text-lg font-semibold">Profile Moderation</h2>

        <p className="mb-4">
          Current status: <strong>{profile.status}</strong>
        </p>

        <form
          action={updateMatrimonialStatus}
          className="bg-white flex flex-wrap gap-3"
        >
          <input type="hidden" name="profileId" value={profile.id} />

          <select
            name="status"
            defaultValue={profile.status}
            className="rounded-md border px-3 py-2"
          >
            <option value="DRAFT">Draft</option>
            <option value="ACTIVE">Active</option>
            <option value="HIDDEN">Hidden</option>
            <option value="BLOCKED">Blocked</option>
          </select>

          <button className="rounded-md bg-primary px-4 py-2 text-primary-foreground">
            Update Status
          </button>
        </form>
      </section>

      <Section title="Account Information">
        <Info label="User ID" value={owner.id} />
        <Info label="Username" value={owner.username} />
        <Info label="Email" value={owner.email} />
        <Info
          label="Email Verified"
          value={owner.emailVerified?.toLocaleString("en-IN")}
        />
        <Info label="Account Active" value={owner.isActive ? "Yes" : "No"} />
        <Info label="Account Role" value={owner.role} />
        <Info
          label="Account Created"
          value={owner.createdAt.toLocaleString("en-IN")}
        />
      </Section>

      <Section title="Matrimonial Profile">
        <Info label="Full Name" value={profile.fullName} />
        <Info label="Gender" value={profile.gender} />
        <Info
          label="Date of Birth"
          value={profile.dateOfBirth.toLocaleDateString("en-IN")}
        />
        <Info label="Religion" value={profile.religion} />
        <Info label="Caste" value={profile.caste} />
        <Info label="Mother Tongue" value={profile.motherTongue} />
        <Info
          label="Height"
          value={profile.heightCm ? `${profile.heightCm} cm` : null}
        />
        <Info label="Marital Status" value={profile.maritalStatus} />
        <Info label="Education" value={profile.education} />
        <Info label="Occupation" value={profile.occupation} />
        <Info label="Annual Income" value={profile.annualIncome} />
        <Info label="City" value={profile.city} />
        <Info label="State" value={profile.state} />
        <Info label="Country" value={profile.country} />
        <Info label="Status" value={profile.status} />
        <Info
          label="Created"
          value={profile.createdAt.toLocaleString("en-IN")}
        />
        <Info
          label="Updated"
          value={profile.updatedAt.toLocaleString("en-IN")}
        />
      </Section>

      <Section title="About Me">
        <p className="whitespace-pre-wrap">
          {profile.aboutMe || "Not provided"}
        </p>
      </Section>

      <Section title="Partner Preferences">
        <pre className="overflow-x-auto whitespace-pre-wrap text-sm">
          {profile.partnerPreferences
            ? JSON.stringify(profile.partnerPreferences, null, 2)
            : "Not provided"}
        </pre>
      </Section>

      <Section title="Contact & User Profile">
        <Info label="Profile Name" value={userProfile?.name} />
        <Info label="Profile Email" value={userProfile?.email} />
        <Info label="Phone" value={userProfile?.phone} />
        <Info label="City" value={userProfile?.city} />
        <Info label="State" value={userProfile?.state} />
        <Info label="Country" value={userProfile?.country} />
        <Info label="Postal Code" value={userProfile?.postalCode} />
      </Section>

      <Section title="Saved Addresses">
        {userProfile?.address.length ? (
          userProfile.address.map((address) => (
            <div key={address.id} className="border-b py-3 last:border-0">
              <p className="font-medium">{address.type}</p>
              <p>
                {[
                  address.line1,
                  address.line2,
                  address.city,
                  address.state,
                  address.country,
                  address.postalCode,
                ]
                  .filter(Boolean)
                  .join(", ")}
              </p>
            </div>
          ))
        ) : (
          <p>No saved addresses.</p>
        )}
      </Section>

      <Section title="Matrimonial Subscription">
        {subscription ? (
          <>
            <Info label="Plan" value={subscription.planName} />
            <Info label="Amount" value={`₹${subscription.amount.toString()}`} />
            <Info label="Status" value={subscription.status} />
            <Info
              label="Starts At"
              value={subscription.startsAt.toLocaleDateString("en-IN")}
            />
            <Info
              label="Expires At"
              value={subscription.expiresAt.toLocaleDateString("en-IN")}
            />
            <Info
              label="Payment Reference"
              value={subscription.paymentReference}
            />
          </>
        ) : (
          <p>No subscription.</p>
        )}
      </Section>

      <Section title="Profile Purchases">
        {owner.matrimonialPurchases.length ? (
          owner.matrimonialPurchases.map((purchase) => (
            <div key={purchase.id} className="border-b py-3 last:border-0">
              <p className="font-medium">
                {purchase.matrimonialProfile.fullName}
              </p>
              <p>
                Amount: ₹{purchase.amount.toString()} · Status:{" "}
                {purchase.status}
              </p>
              <p className="text-sm text-muted-foreground">
                {purchase.createdAt.toLocaleDateString("en-IN")}
              </p>
            </div>
          ))
        ) : (
          <p>No purchases.</p>
        )}
      </Section>
    </main>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3 rounded-lg border p-5 bg-white">
      <h2 className="text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Info({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="grid gap-1 border-b py-2 last:border-0 sm:grid-cols-[180px_1fr]">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="break-words text-sm">{value || "Not provided"}</p>
    </div>
  );
}
