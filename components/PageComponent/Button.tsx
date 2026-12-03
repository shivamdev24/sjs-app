import THEME from "@/THEME.json";

export default function GoldButton({
  children,
  onClick,
  type = "button",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        backgroundColor: THEME.primary,
        color: "#FFFFFF",
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold shadow-sm transition-colors duration-200 hover:brightness-90 focus:outline-none focus:ring-2 focus:ring-[#C79A4A]/50 focus:ring-offset-2 ${className}`}
    >
      {children}
    </button>
  );
}

export function OutlineButton({
  children,
  href = "#services",
}: {
  children: React.ReactNode;
  href?: string;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#ded5c2] bg-white px-5 py-3 text-sm font-medium text-[#494538] transition hover:border-[#c5a64b] hover:bg-primary hover:text-white focus:outline-none focus:ring-2 focus:ring-[#C79A4A]/50 focus:ring-offset-2"
    >
      {children}
    </a>
  );
}
