// import Link from "next/link";
// import { CircleHelp, Mail, MessageCircle, ArrowRight } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// export default function HelpPage() {
//   return (
//     <main className="space-y-8 p-6 mx-auto max-w-7xl">
//       <div>
//         <h1 className="text-2xl font-bold tracking-tight">Help & Support</h1>
//         <p className="mt-1 text-sm text-muted-foreground">
//           Find answers or contact the Refinix Solutions support team.
//         </p>
//       </div>

//       <div className="grid gap-4 md:grid-cols-2">
//         <Card>
//           <CardHeader>
//             <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
//               <CircleHelp className="size-5 text-primary" />
//             </div>
//             <CardTitle>Frequently Asked Questions</CardTitle>
//             <CardDescription>
//               Find answers to common questions about managing your website and
//               admin dashboard.
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <Button variant="outline">
//               <Link href="/faq" className="flex gap-2 items-center">
//                 <span> View FAQs</span> <ArrowRight className="ml-2 size-4" />
//               </Link>
//             </Button>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
//               <MessageCircle className="size-5 text-primary" />
//             </div>
//             <CardTitle>WhatsApp Support</CardTitle>
//             <CardDescription>
//               Contact our support team directly for assistance.
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <Button variant="outline">
//               <a
//                 href="https://wa.me/919412190210"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex gap-2 items-center"
//               >
//                 <span>Contact Support</span>{" "}
//                 <ArrowRight className="ml-2 size-4" />
//               </a>
//             </Button>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10">
//               <Mail className="size-5 text-primary" />
//             </div>
//             <CardTitle>Email Support</CardTitle>
//             <CardDescription>
//               Send us your questions or report a technical issue.
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <Button variant="outline">
//               <a
//                 href="mailto:info@refinix.in"
//                 className="flex gap-2 items-center"
//               >
//                 <span>Send Email</span> <ArrowRight className="ml-2 size-4" />
//               </a>
//             </Button>
//           </CardContent>
//         </Card>
//       </div>
//     </main>
//   );
// }

import Link from "next/link";
import {
  ArrowUpRight,
  CircleHelp,
  Mail,
  MessageCircle,
  Headphones,
  ShieldCheck,
  Clock3,
} from "lucide-react";

const supportOptions = [
  {
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions about managing your website and admin dashboard.",
    action: "View FAQs",
    href: "/faq",
    icon: CircleHelp,
    external: false,
    accent: "bg-[#f4eee4] text-[#9b865c]",
  },
  {
    title: "WhatsApp Support",
    description:
      "Connect directly with our support team for quick assistance and guidance.",
    action: "Contact Support",
    href: "https://wa.me/919412190210",
    icon: MessageCircle,
    external: true,
    accent: "bg-[#edf5ee] text-[#398354]",
  },
  {
    title: "Email Support",
    description:
      "Send us your questions, feedback, or details about a technical issue.",
    action: "Send Email",
    href: "mailto:info@refinix.in",
    icon: Mail,
    external: false,
    accent: "bg-[#f1edf7] text-[#79619b]",
  },
];

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <section className="relative overflow-hidden rounded-3xl bg-[#252b38] px-6 py-8 text-white shadow-[0_12px_35px_rgba(37,43,56,0.12)] sm:px-9 sm:py-10">
          <div className="absolute -right-16 -top-24 size-72 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-12 size-52 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80">
              <Headphones className="size-3.5" />
              Sanskkar Jyotish Sagar Support
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Help & Support
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/65 sm:text-base">
              Need assistance? We’re here to help you find answers and resolve
              issues. Choose the support option that works best for you.
            </p>
          </div>
        </section>

        {/* Support options */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-[#252b38]">
              How can we help?
            </h2>
            <p className="mt-1 text-sm text-[#858078]">
              Select an option below to get the assistance you need.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {supportOptions.map((option) => {
              const Icon = option.icon;

              return (
                <div
                  key={option.title}
                  className="group flex flex-col rounded-3xl border border-[#e9e5dc] bg-white p-6 shadow-[0_4px_24px_rgba(37,43,56,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d8c9aa] hover:shadow-[0_12px_30px_rgba(37,43,56,0.07)]"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex size-12 items-center justify-center rounded-2xl ${option.accent}`}
                    >
                      <Icon className="size-5" />
                    </div>

                    <span className="flex size-8 items-center justify-center rounded-full bg-[#f7f6f2] text-[#aaa49a] transition-all group-hover:bg-[#741010] group-hover:text-white">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>

                  <div className="mt-6 flex-1">
                    <h3 className="text-base font-semibold text-[#252b38]">
                      {option.title}
                    </h3>

                    <p className="mt-2 min-h-[48px] text-sm leading-6 text-[#858078]">
                      {option.description}
                    </p>
                  </div>

                  {option.external ? (
                    <a
                      href={option.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#e9e5dc] bg-[#faf9f6] px-4 text-sm font-semibold text-[#252b38] transition-all hover:border-[#741010] hover:bg-[#741010] hover:text-white"
                    >
                      {option.action}
                      <ArrowUpRight className="size-4" />
                    </a>
                  ) : option.href.startsWith("mailto:") ? (
                    <a
                      href={option.href}
                      className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#e9e5dc] bg-[#faf9f6] px-4 text-sm font-semibold text-[#252b38] transition-all hover:border-[#741010] hover:bg-[#741010] hover:text-white"
                    >
                      {option.action}
                      <ArrowUpRight className="size-4" />
                    </a>
                  ) : (
                    <Link
                      href={option.href}
                      className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#e9e5dc] bg-[#faf9f6] px-4 text-sm font-semibold text-[#252b38] transition-all hover:border-[#741010] hover:bg-[#741010] hover:text-white"
                    >
                      {option.action}
                      <ArrowUpRight className="size-4" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact information */}
        <section className="rounded-3xl border border-[#e9e5dc] bg-white p-6 shadow-[0_4px_24px_rgba(37,43,56,0.035)] sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#f4eee4] text-[#9b865c]">
                <ShieldCheck className="size-5" />
              </div>

              <div>
                <h2 className="font-semibold text-[#252b38]">
                  Refinix Solutions
                </h2>
                <p className="mt-1 text-sm leading-6 text-[#858078]">
                  Your support requests matter to us. Reach out through our
                  official support channels whenever you need assistance.
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 rounded-xl bg-[#faf9f6] px-4 py-3 text-sm text-[#777168]">
              <Clock3 className="size-4 text-[#9b865c]" />
              <span>Support assistance</span>
            </div>
          </div>

          <div className="mt-6 grid gap-3 border-t border-[#eeeae2] pt-5 sm:grid-cols-2">
            <a
              href="mailto:info@refinix.in"
              className="flex items-center gap-3 text-sm text-[#666158] transition-colors hover:text-[#741010]"
            >
              <Mail className="size-4 text-[#9b865c]" />
              info@refinix.in
            </a>

            <a
              href="https://wa.me/919412190210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-[#666158] transition-colors hover:text-[#741010]"
            >
              <MessageCircle className="size-4 text-[#9b865c]" />
              +91 94121 90210
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
