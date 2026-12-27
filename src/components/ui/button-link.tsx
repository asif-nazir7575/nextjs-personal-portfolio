import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-[#09090b] hover:bg-accent-bright shadow-[0_0_0_1px_rgba(180,155,255,0.2)] hover:shadow-[0_0_24px_-4px_rgba(180,155,255,0.45)]",
  secondary:
    "border border-border-strong bg-surface/80 text-foreground hover:border-border-accent hover:bg-accent-soft hover:text-accent-bright",
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variantClasses[variant]} ${className}`.trim()}
    >
      {children}
    </a>
  );
}
