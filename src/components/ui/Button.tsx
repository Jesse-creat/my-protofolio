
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
      "border border-[#171717] bg-[#171717] text-white hover:bg-[#333]",
    secondary:
      "border border-[#e5e5e5] bg-[#f2f2f2] text-[#171717] hover:bg-[#e5e5e5]",
    outline:
      "border border-[#e5e5e5] text-[#171717] hover:bg-[#f2f2f2]",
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
