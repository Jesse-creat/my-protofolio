
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#e5e5e5] px-5 py-6 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 text-[10px] text-[#999] sm:flex-row sm:items-center">
        <p>© 2026 Anton Dwi Atmoko</p>
        <p className="uppercase tracking-widest">Designed & built with care</p>
        <a
          href="#home"
          className="inline-flex items-center gap-1 transition-colors hover:text-[#2563eb]"
        >
          Back to top <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
