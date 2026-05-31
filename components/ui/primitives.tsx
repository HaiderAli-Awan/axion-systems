import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";

/* ------------------------------- Container ------------------------------- */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("container", className)}>{children}</div>;
}

/* -------------------------------- Section -------------------------------- */
export function Section({
  className,
  children,
  id,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("relative py-20 md:py-28", className)}>
      {children}
    </section>
  );
}

/* -------------------------------- Eyebrow -------------------------------- */
export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="h-px w-6 bg-accent-400/60" />
      {children}
    </span>
  );
}

/* ---------------------------- Section heading ---------------------------- */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-4 text-3xl font-semibold leading-tight md:text-4xl text-balance">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-slate-400 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

/* -------------------------------- Badge ---------------------------------- */
export function Badge({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode;
  tone?: "default" | "accent" | "signal" | "outline";
  className?: string;
}) {
  const tones = {
    default: "bg-ink-700/70 text-slate-300 border-white/10",
    accent: "bg-accent-500/15 text-accent-200 border-accent-500/30",
    signal: "bg-signal-500/15 text-signal-400 border-signal-500/30",
    outline: "bg-transparent text-slate-400 border-white/15",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/* -------------------------------- Button --------------------------------- */
type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  icon?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  icon,
  className,
  onClick,
  type = "button",
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 disabled:opacity-50";
  const sizes = {
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3.5 text-[15px]",
  };
  const variants = {
    primary:
      "bg-accent-500 text-white hover:bg-accent-400 shadow-[0_8px_30px_-8px_rgba(47,107,240,0.6)]",
    secondary: "glass text-white hover:bg-white/10",
    ghost: "text-slate-300 hover:text-white",
  };
  const content = (
    <>
      {children}
      {icon ? (
        <Icon
          name={icon}
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );
  const cls = cn(base, sizes[size], variants[variant], className);
  if (href) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {content}
    </button>
  );
}

/* --------------------------------- Card ---------------------------------- */
export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "card-grad rounded-2xl border border-white/10 p-6 shadow-card transition-colors",
        className
      )}
    >
      {children}
    </div>
  );
}
