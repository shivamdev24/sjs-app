// "use client";

// import { useState } from "react";
// import Script from "next/script";
// import { useRouter } from "next/navigation";
// import { Loader2, LockKeyhole } from "lucide-react";

// interface Window {
//   Razorpay?: new (options: {
//     key: string;
//     amount: number;
//     currency: string;
//     name: string;
//     description: string;
//     order_id: string;
//     prefill: {
//       name?: string;
//       email?: string;
//       contact?: string;
//     };
//     handler: (response: {
//       razorpay_payment_id: string;
//       razorpay_order_id: string;
//       razorpay_signature: string;
//     }) => void;
//     modal?: {
//       ondismiss?: () => void;
//     };
//     theme?: {
//       color: string;
//     };
//   }) => {
//     open: () => void;
//   };
// }

// interface Props {
//   profileId: string;
//   profileName: string;
//   amount: string;
//   currency: string;
// }

// export default function BuyProfileCheckout({
//   profileId,
//   profileName,
//   amount,
//   currency,
// }: Props) {
//   const router = useRouter();

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   async function handlePayment() {
//     if (loading) return;

//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         "/api/v1/matrimonial/profile-purchases/create",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ profileId }),
//         },
//       );

//       const result = await response.json();

//       if (!response.ok || !result.success) {
//         throw new Error(result.message || "Unable to initialize payment.");
//       }

//       if (!result.gatewayOrderId || !result.clientData?.key) {
//         throw new Error("Payment configuration is missing.");
//       }

//       if (!window.Razorpay) {
//         throw new Error("Razorpay SDK is not available.");
//       }

//       const razorpay = new window.Razorpay({
//         key: result.clientData.key,
//         amount: result.clientData.amount,
//         currency: result.clientData.currency,
//         name: "Sanskar Jyotish Sagar",
//         description: `Profile access: ${profileName}`,
//         order_id: result.gatewayOrderId,

//         prefill: {
//           name: result.clientData.customer?.name || "",
//           email: result.clientData.customer?.email || "",
//           contact: result.clientData.customer?.contact || "",
//         },

//         handler: async (paymentResponse) => {
//           try {
//             setLoading(true);
//             setError("");

//             const verifyResponse = await fetch(
//               "/api/v1/matrimonial/profile-purchases/verify",
//               {
//                 method: "POST",
//                 headers: {
//                   "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                   purchaseId: result.purchaseId,
//                   paymentId: paymentResponse.razorpay_payment_id,
//                   gatewayOrderId: paymentResponse.razorpay_order_id,
//                   signature: paymentResponse.razorpay_signature,
//                 }),
//               },
//             );

//             const verification = await verifyResponse.json();

//             if (!verifyResponse.ok || !verification.success) {
//               throw new Error(
//                 verification.message || "Payment verification failed.",
//               );
//             }

//             router.replace(`/dashboard/matrimonial/profile/${profileId}`);
//             router.refresh();
//           } catch (verificationError) {
//             setError(
//               verificationError instanceof Error
//                 ? verificationError.message
//                 : "Payment verification failed.",
//             );
//             setLoading(false);
//           }
//         },

//         modal: {
//           ondismiss: () => {
//             setLoading(false);
//             setError("Payment cancelled. You can try again.");
//           },
//         },

//         theme: {
//           color: "#391711",
//         },
//       });

//       setLoading(false);
//       razorpay.open();
//     } catch (paymentError) {
//       setError(
//         paymentError instanceof Error
//           ? paymentError.message
//           : "Something went wrong.",
//       );
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="space-y-3">
//       <Script
//         src="https://checkout.razorpay.com/v1/checkout.js"
//         strategy="afterInteractive"
//       />

//       <button
//         type="button"
//         onClick={handlePayment}
//         disabled={loading}
//         className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
//       >
//         {loading ? (
//           <>
//             <Loader2 className="h-5 w-5 animate-spin" />
//             Processing...
//           </>
//         ) : (
//           <>
//             <LockKeyhole className="h-4 w-4" />
//             Pay {currency} {amount} & Unlock Profile
//           </>
//         )}
//       </button>

//       {error && (
//         <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
//           {error}
//         </div>
//       )}
//     </div>
//   );
// }

"use client";

import { useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { Loader2, LockKeyhole } from "lucide-react";

interface Props {
  profileId: string;
  profileName: string;
  amount: string;
  currency: string;
}

export default function BuyProfileCheckout({
  profileId,
  profileName,
  amount,
  currency,
}: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [sdkReady, setSdkReady] = useState(false);
  const [error, setError] = useState("");

  async function handlePayment() {
    if (loading || !sdkReady) return;

    try {
      setLoading(true);
      setError("");

      // Create payment and Razorpay order.
      const response = await fetch("/api/v1/matrimonial/profile/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ profileId }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to initialize payment.");
      }

      if (
        !result.purchaseId ||
        !result.gatewayOrderId ||
        !result.clientData?.key
      ) {
        throw new Error("Payment configuration is missing.");
      }

      if (!window.Razorpay) {
        throw new Error("Razorpay SDK is not available.");
      }

      const razorpay = new window.Razorpay({
        key: result.clientData.key,
        amount: result.clientData.amount,
        currency: result.clientData.currency,
        name: "Sanskar Jyotish Sagar",
        description: `Profile access: ${profileName}`,
        order_id: result.gatewayOrderId,

        prefill: {
          name: result.clientData.customer?.name || "",
          email: result.clientData.customer?.email || "",
          contact: result.clientData.customer?.phone || "",
        },

        handler: async (paymentResponse) => {
          try {
            setLoading(true);
            setError("");

            // Verify payment on the server.
            const verifyResponse = await fetch(
              "/api/v1/matrimonial/profile/verify",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  purchaseId: result.purchaseId,
                  paymentId: paymentResponse.razorpay_payment_id,
                  gatewayOrderId: paymentResponse.razorpay_order_id,
                  signature: paymentResponse.razorpay_signature,
                }),
              },
            );

            const verification = await verifyResponse.json();

            if (!verifyResponse.ok || !verification.success) {
              throw new Error(
                verification.message || "Payment verification failed.",
              );
            }

            router.replace(`/dashboard/matrimonial/profile/${profileId}`);
            router.refresh();
          } catch (verificationError) {
            setError(
              verificationError instanceof Error
                ? verificationError.message
                : "Payment verification failed.",
            );
            setLoading(false);
          }
        },

        modal: {
          ondismiss: () => {
            setLoading(false);
            setError("Payment cancelled. You can try again.");
          },
        },

        theme: {
          color: "#391711",
        },
      });

      razorpay.open();
    } catch (paymentError) {
      setError(
        paymentError instanceof Error
          ? paymentError.message
          : "Something went wrong.",
      );
      setLoading(false);
    }
  }

  return (
    <div className="space-y-3">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
        onLoad={() => setSdkReady(true)}
        onError={() => {
          setError("Unable to load Razorpay. Please refresh and try again.");
        }}
      />

      <button
        type="button"
        onClick={handlePayment}
        disabled={loading || !sdkReady}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading || !sdkReady ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            {loading ? "Processing..." : "Loading payment..."}
          </>
        ) : (
          <>
            <LockKeyhole className="h-4 w-4" />
            Pay {currency} {amount} & Unlock Profile
          </>
        )}
      </button>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}
    </div>
  );
}
