// "use client";

// import { useState } from "react";
// import Script from "next/script";
// import { useRouter } from "next/navigation";
// import { Loader2, LockKeyhole } from "lucide-react";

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
//   const [sdkReady, setSdkReady] = useState(false);
//   const [error, setError] = useState("");

//   async function handlePayment() {
//     if (loading || !sdkReady) return;

//     try {
//       setLoading(true);
//       setError("");

//       // Create payment and Razorpay order.
//       const response = await fetch("/api/v1/matrimonial/profile/create", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ profileId }),
//       });

//       const result = await response.json();

//       if (!response.ok || !result.success) {
//         throw new Error(result.message || "Unable to initialize payment.");
//       }

//       if (
//         !result.purchaseId ||
//         !result.gatewayOrderId ||
//         !result.clientData?.key
//       ) {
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
//           contact: result.clientData.customer?.phone || "",
//         },

//         handler: async (paymentResponse) => {
//           try {
//             setLoading(true);
//             setError("");

//             // Verify payment on the server.
//             const verifyResponse = await fetch(
//               "/api/v1/matrimonial/profile/verify",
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
//         onLoad={() => setSdkReady(true)}
//         onError={() => {
//           setError("Unable to load Razorpay. Please refresh and try again.");
//         }}
//       />

//       <button
//         type="button"
//         onClick={handlePayment}
//         disabled={loading || !sdkReady}
//         className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
//       >
//         {loading || !sdkReady ? (
//           <>
//             <Loader2 className="h-5 w-5 animate-spin" />
//             {loading ? "Processing..." : "Loading payment..."}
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
import { Loader2, LockKeyhole, ShieldCheck, AlertCircle } from "lucide-react";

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
      const response = await fetch(
        "/api/v1/matrimonial/profile-purchases/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ profileId }),
        },
      );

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
              "/api/v1/matrimonial/profile-purchases/verify",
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
          color: "#252b38",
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
        className="group flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#252b38] px-5 py-4 text-sm font-bold text-white shadow-lg shadow-[#252b38]/10 transition hover:bg-[#343c4c] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading || !sdkReady ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            {loading ? "Processing payment..." : "Loading payment..."}
          </>
        ) : (
          <>
            <LockKeyhole className="h-4 w-4 text-[#d5bc89]" />
            Pay {currency} {amount}
            <span className="text-[#d5bc89]">·</span>
            Unlock profile
          </>
        )}
      </button>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span className="leading-5">{error}</span>
        </div>
      )}

      <div className="flex items-center justify-center gap-2 text-[11px] text-[#92939a]">
        <ShieldCheck className="h-3.5 w-3.5 text-[#9b865c]" />
        Your payment details are securely processed.
      </div>
    </div>
  );
}
