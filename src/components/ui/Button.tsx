
import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  target?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  target,
}: ButtonProps) {
  const styles = {
    primary:
      "border border-foreground bg-foreground text-background hover:opacity-80",
    secondary:
      "border border-border bg-secondary text-foreground hover:bg-border",
    outline:
      "border border-border text-foreground hover:bg-secondary",
  };

  const classes = `inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium transition-colors duration-200 ${styles[variant]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {children}
    </button>
  );
}
