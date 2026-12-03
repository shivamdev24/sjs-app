import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";

type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
};

export default function LegalPage({
  title,
  description,
  lastUpdated,
  sections,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-[#f7f6f2] px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#777168] transition hover:text-[#741010]"
        >
          <ArrowLeft className="size-4" />
          Back to Home
        </Link>

        <header className="relative overflow-hidden rounded-3xl bg-[#252b38] px-6 py-9 text-white shadow-[0_12px_35px_rgba(37,43,56,0.10)] sm:px-10 sm:py-12">
          <div className="absolute -right-16 -top-24 size-72 rounded-full border border-white/10" />
          <div className="absolute -right-4 -top-12 size-52 rounded-full border border-white/10" />

          <div className="relative z-10 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/80">
              <ShieldCheck className="size-3.5" />
              Refinix Solutions
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {title}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
              {description}
            </p>

            <p className="mt-6 text-xs font-medium text-white/45">
              Last updated: {lastUpdated}
            </p>
          </div>
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-[#e9e5dc] bg-white p-5 shadow-[0_4px_20px_rgba(37,43,56,0.025)] lg:sticky lg:top-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[#9b865c]">
              Legal information
            </p>

            <nav className="space-y-1.5 text-sm">
              <Link
                href="/privacy-policy"
                className={`block rounded-xl px-3 py-2.5 transition ${
                  title === "Privacy Policy"
                    ? "bg-[#741010]/[0.07] font-semibold text-[#741010]"
                    : "text-[#777168] hover:bg-[#faf9f6] hover:text-[#252b38]"
                }`}
              >
                Privacy Policy
              </Link>

              <Link
                href="/refund-policy"
                className={`block rounded-xl px-3 py-2.5 transition ${
                  title === "Refund Policy"
                    ? "bg-[#741010]/[0.07] font-semibold text-[#741010]"
                    : "text-[#777168] hover:bg-[#faf9f6] hover:text-[#252b38]"
                }`}
              >
                Refund Policy
              </Link>

              <Link
                href="/terms-of-service"
                className={`block rounded-xl px-3 py-2.5 transition ${
                  title === "Terms of Service"
                    ? "bg-[#741010]/[0.07] font-semibold text-[#741010]"
                    : "text-[#777168] hover:bg-[#faf9f6] hover:text-[#252b38]"
                }`}
              >
                Terms of Service
              </Link>
            </nav>

            <div className="mt-6 border-t border-[#eeeae2] pt-5">
              <p className="text-xs leading-5 text-[#858078]">
                Have a question about our policies?
              </p>
              <a
                href="mailto:info@refinix.in"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#741010] hover:underline"
              >
                Contact support
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </aside>

          <article className="min-w-0 rounded-3xl border border-[#e9e5dc] bg-white px-5 py-7 shadow-[0_4px_24px_rgba(37,43,56,0.035)] sm:px-8 sm:py-9">
            <div className="space-y-9">
              {sections.map((section, index) => (
                <section
                  key={section.heading}
                  id={`section-${index + 1}`}
                  className="scroll-mt-8"
                >
                  <h2 className="text-lg font-bold tracking-tight text-[#252b38]">
                    {index + 1}. {section.heading}
                  </h2>

                  {section.paragraphs?.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="mt-3 text-sm leading-7 text-[#68645d]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="mt-3 space-y-2.5 pl-5 text-sm leading-7 text-[#68645d] marker:text-[#9b865c]">
                      {section.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex} className="list-disc">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-[#eee5d8] bg-[#faf8f3] p-5">
              <h3 className="font-semibold text-[#252b38]">
                Need further assistance?
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#777168]">
                If you have questions about this policy, our team is available
                to help.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                <a
                  href="mailto:info@sjs.in"
                  className="text-[#741010] hover:underline"
                >
                  info@sjs.in
                </a>
                <a
                  href="https://wa.me/7017885425"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#741010] hover:underline"
                >
                  WhatsApp Support
                </a>
              </div>
            </div>
          </article>
        </div>

        <footer className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#e5e0d6] pt-6 text-center text-xs text-[#89847b] sm:flex-row sm:text-left">
          <p>© 2026 Refinix Solutions. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#741010]">
              Privacy
            </Link>
            <Link href="/refund-policy" className="hover:text-[#741010]">
              Refunds
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#741010]">
              Terms
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
