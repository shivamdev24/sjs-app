"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Send,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export default function KundliForm() {
  const [submitted, setSubmitted] = useState(false);
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const [maxBirthDate, setMaxBirthDate] = useState("");

  useEffect(() => {
    const updateMaxBirthDate = () => {
      const today = new Date();

      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, "0");
      const day = String(today.getDate()).padStart(2, "0");

      setMaxBirthDate(`${year}-${month}-${day}`);
    };

    queueMicrotask(updateMaxBirthDate);
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Connect your API or form service here to submit the data.
    setSubmitted(true);
  }

  const inputClass =
    "mt-2 h-12 w-full rounded-xl border border-[#e8dfd6] bg-[#fdfbf9] px-3.5 text-sm text-[#392b27] outline-none transition placeholder:text-[#aaa09a] hover:border-[#d9c5b5] focus:border-[#a80707] focus:bg-white focus:ring-4 focus:ring-[#a80707]/[0.06]";

  return (
    <section
      id="kundli"
      className="relative isolate overflow-hidden bg-[#fffbf6] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#d5ad59]/[0.09] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#a80707]/[0.06] blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <header className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ead9b8] bg-white/80 px-4 py-2">
            <Sparkles size={14} className="text-[#b78322]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#936b20] sm:text-[11px]">
              Free Vedic Guidance
            </span>
          </div>

          <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#4d0908] sm:text-4xl lg:text-5xl">
            Discover What Your
            <span className="mt-1 block text-[#a80707]">
              Birth Chart Reveals
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#766963] sm:text-base">
            Share your birth details to request an initial Vedic astrology
            reading tailored to your birth date, time, and location.
          </p>
        </header>

        {/* Main layout */}
        <div className="mx-auto mt-10 grid  items-start gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-7">
          {/* Form card */}
          <div className="min-w-0 rounded-3xl border border-[#eee4da] bg-white p-5 shadow-[0_16px_55px_rgba(70,35,20,0.06)] sm:p-8 lg:p-13">
            <div className="mb-7 flex items-start gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[#fff3dc]">
                <CalendarDays size={20} className="text-[#a8781e]" />
              </div>

              <div className="min-w-0 pt-0.5">
                <h3 className="text-lg font-bold text-[#4d0908]">
                  Your Birth Details
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#82746d] sm:text-sm">
                  Please enter your information accurately.
                </p>
              </div>
            </div>

            {submitted ? (
              <div
                role="status"
                className="rounded-2xl border border-[#d9e9d9] bg-[#f5faf3] px-5 py-8 text-center"
              >
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white shadow-sm">
                  <CheckCircle2 size={28} className="text-[#39834a]" />
                </div>
                <h4 className="mt-4 text-lg font-bold text-[#285d34]">
                  Details submitted
                </h4>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#5e7561]">
                  Your form has been submitted in this demo. Connect your
                  submission API to deliver the details to your team.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 text-sm font-semibold text-[#8b1611] underline underline-offset-4"
                >
                  Edit birth details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
                  <label className="block min-w-0">
                    <span className="text-xs font-semibold text-[#51423c]">
                      Full name <Required />
                    </span>
                    <input
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </label>

                  <label className="block min-w-0">
                    <span className="text-xs font-semibold text-[#51423c]">
                      Phone number <Required />
                    </span>
                    <input
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      pattern="[0-9]{10}"
                      minLength={10}
                      maxLength={10}
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                      }
                      required
                      placeholder="10-digit mobile number"
                      title="Enter a 10-digit mobile number"
                      className={inputClass}
                    />
                  </label>

                  <label className="block min-w-0">
                    <span className="text-xs font-semibold text-[#51423c]">
                      Date of birth <Required />
                    </span>
                    <input
                      name="birthDate"
                      type="date"
                      autoComplete="bday"
                      required
                      max={maxBirthDate || undefined}
                      className={inputClass}
                    />
                  </label>

                  <label className="block min-w-0">
                    <span className="text-xs font-semibold text-[#51423c]">
                      Time of birth <Required />
                    </span>
                    <input
                      name="birthTime"
                      type="time"
                      required
                      className={inputClass}
                    />
                  </label>

                  <label className="block min-w-0">
                    <span className="text-xs font-semibold text-[#51423c]">
                      Place of birth <Required />
                    </span>
                    <input
                      name="birthPlace"
                      autoComplete="off"
                      required
                      placeholder="City, district or town"
                      className={inputClass}
                    />
                  </label>

                  <label className="block min-w-0">
                    <span className="text-xs font-semibold text-[#51423c]">
                      WhatsApp number
                    </span>
                    <input
                      name="whatsapp"
                      type="tel"
                      inputMode="numeric"
                      value={whatsapp}
                      onChange={(e) =>
                        setWhatsapp(
                          e.target.value.replace(/\D/g, "").slice(0, 10),
                        )
                      }
                      pattern="[0-9]{10}"
                      maxLength={10}
                      placeholder="10-digit number (optional)"
                      title="Enter a 10-digit number or leave blank"
                      className={inputClass}
                    />
                  </label>
                </div>

                <div className="mt-7 border-t border-[#f0e8e1] pt-5">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck
                      size={17}
                      className="mt-0.5 shrink-0 text-[#9b792f]"
                    />
                    <p className="text-xs leading-5 text-[#82756e]">
                      Your details should be handled securely and used only for
                      the purpose described in your privacy policy.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#a80707] px-5 py-3.5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(168,7,7,0.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#870606] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#a80707]/20 active:translate-y-0 sm:w-auto sm:min-w-[240px]"
                  >
                    Request Free Kundli Reading
                    <Send size={15} />
                  </button>

                  <p className="mt-3 text-center text-[11px] text-[#948780] sm:text-left">
                    No payment required to submit your request.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Birth chart preview */}
          <aside className="relative min-w-0 overflow-hidden rounded-3xl bg-gradient-to-bl from-[#f6d8b8] via-[#fff0e5] to-[#f4d0a9] p-5 text-black shadow-[#f79c3b] shadow-2xl sm:p-7 lg:p-8">
            {/* Background rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border-[32px] border-[#550505]/[0.25]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -left-24 h-64 w-64 rounded-full border-[28px] border-[#550505]/[0.06]"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5c65f]/25 bg-white/[0.7] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.13em] text-[#5e4305]">
                  <Sparkles size={12} />
                  Vedic Astrology
                </span>
                <CalendarDays size={19} className="shrink-0 text-[#550505]" />
              </div>

              <div className=" gap-2 items-center">
                <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl flex gap-2 text-[#000000]">
                  Your Vedic
                  <span className="block text-[#f10000]">Birth Chart</span>
                </h3>

                <p className=" max-w-sm text-sm leading-6 text-black/60">
                  A traditional Kundli maps the planetary positions at your
                  birth. Accurate birth details help prepare an individual
                  chart.
                </p>
              </div>

              {/* Decorative Kundli illustration */}
              <div className="mx-auto mt-7 w-full max-w-[290px] sm:mt-8">
                <div className="rounded-2xl border border-[#f5d78c]/25 bg-[#d00000] p-3 shadow-[0_12px_35px_rgba(0,0,0,0.12)] sm:p-4">
                  <svg
                    viewBox="0 0 300 300"
                    className="block h-auto w-full"
                    fill="none"
                    role="img"
                    aria-label="Decorative illustration of a traditional North Indian birth chart"
                  >
                    <rect
                      x="8"
                      y="8"
                      width="284"
                      height="284"
                      rx="3"
                      stroke="#f6d98e"
                      strokeOpacity=".7"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M8 8 L292 292 M292 8 L8 292"
                      stroke="#f6d98e"
                      strokeOpacity=".65"
                    />
                    <path
                      d="M150 8 L292 150 L150 292 L8 150 Z"
                      stroke="#f6d98e"
                      strokeOpacity=".8"
                      strokeWidth="1.3"
                    />
                    <path
                      d="M79 79 L221 79 L221 221 L79 221 Z"
                      stroke="#f6d98e"
                      strokeOpacity=".18"
                    />
                    <g
                      fill="#ffe9b4"
                      fontSize="10"
                      textAnchor="middle"
                      fontFamily="serif"
                    >
                      <text x="150" y="37">
                        1
                      </text>
                      <text x="85" y="26">
                        2
                      </text>
                      <text x="31" y="85">
                        3
                      </text>
                      <text x="36" y="150">
                        4
                      </text>
                      <text x="31" y="216">
                        5
                      </text>
                      <text x="85" y="274">
                        6
                      </text>
                      <text x="150" y="265">
                        7
                      </text>
                      <text x="215" y="274">
                        8
                      </text>
                      <text x="269" y="216">
                        9
                      </text>
                      <text x="264" y="150">
                        10
                      </text>
                      <text x="269" y="85">
                        11
                      </text>
                      <text x="215" y="26">
                        12
                      </text>
                    </g>
                    <g
                      fill="#f9df9a"
                      fontSize="11"
                      fontFamily="serif"
                      textAnchor="middle"
                    >
                      <text x="150" y="75">
                        Su
                      </text>
                      <text x="85" y="57">
                        Mo
                      </text>
                      <text x="57" y="112">
                        Ma
                      </text>
                      <text x="85" y="180">
                        Me
                      </text>
                      <text x="57" y="208">
                        Ju
                      </text>
                      <text x="85" y="246">
                        Ve
                      </text>
                      <text x="150" y="228">
                        Sa
                      </text>
                      <text x="215" y="246">
                        Ra
                      </text>
                      <text x="243" y="208">
                        Ke
                      </text>
                      <text x="215" y="180">
                        As
                      </text>
                    </g>
                    <circle
                      cx="150"
                      cy="150"
                      r="34"
                      fill="#650707"
                      fillOpacity=".85"
                    />
                    <circle
                      cx="150"
                      cy="150"
                      r="34"
                      stroke="#f6d98e"
                      strokeOpacity=".2"
                    />
                    <text
                      x="150"
                      y="160"
                      fill="#f5c65f"
                      fontSize="28"
                      fontFamily="serif"
                      textAnchor="middle"
                    >
                      ॐ
                    </text>
                  </svg>
                </div>

                <div className="mt-3 flex items-center justify-center gap-2">
                  <span className="h-px w-7 bg-[#f6d98e]/40" />
                  <span className="text-[9px] font-medium uppercase tracking-[0.22em] text-[#f6d98e]/75">
                    Traditional Kundli
                  </span>
                  <span className="h-px w-7 bg-[#f6d98e]/40" />
                </div>
              </div>

              {/* Supporting information */}
              <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
                <InfoItem
                  icon={<Clock3 size={17} />}
                  title="Birth time"
                  description="Helps determine the ascendant"
                />
                <InfoItem
                  icon={<MapPin size={17} />}
                  title="Birth location"
                  description="Helps calculate local planetary positions"
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Required() {
  return <span className="ml-1 text-[#a80707]">*</span>;
}

function InfoItem({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/50 p-3.5">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f7dea9] text-[#b87e02]">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold text-[#bb420e]">{title}</p>
        <p className="mt-1 text-[11px] leading-5 text-black/60">
          {description}
        </p>
      </div>
    </div>
  );
}
