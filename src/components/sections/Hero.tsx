import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="reveal-on-scroll scroll-mt-24 px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div className="max-w-2xl">
          <p className="mb-7 flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-muted">
            <span className="h-2 w-2 bg-primary" aria-hidden="true" />
            Hello, Everyone!!
          </p>

          <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.06em] text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            My name is
            <span className="mt-2 block">Anton Dwi Atmoko.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-muted md:text-base md:leading-8">
            I&apos;m an Informatics Engineering student building thoughtful web
            and mobile experiences, with a special interest in software quality.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="#about"
              className="inline-flex items-center gap-3 border border-foreground bg-foreground px-5 py-3 text-xs font-medium text-background transition-colors duration-200 hover:opacity-80"
            >
              Learn More About Me <ArrowDownRight size={15} aria-hidden="true" />
            </Link>
            <a
              href="/cv/Anton%20Dwi%20Atmoko%20-%20CV.pdf"
              download
              className="inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-primary"
            >
              View CV <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-3 text-[10px] uppercase tracking-widest text-subtle">
            <span>Scroll to explore</span>
            <span className="h-px w-10 bg-border" aria-hidden="true" />
            <span>01 — 05</span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[460px]">
          <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-widest text-subtle">
            <span>Fig. 01 / Profile portrait</span>
            <span>Surabaya, ID</span>
          </div>
          <div className="relative aspect-square overflow-hidden border border-border bg-secondary">
            <Image
              src="/images/profile.png"
              alt="Portrait of Anton Dwi Atmoko"
              fill
              loading="eager"
              sizes="(max-width: 767px) calc(100vw - 2.5rem), (max-width: 1200px) 42vw, 460px"
              className="object-cover object-[center_32%]"
            />
          </div>
          <div className="mt-3 flex justify-between text-[10px] text-subtle">
            <span>PROFILE / 01</span>
            <span>ANTON DWI ATMOKO</span>
          </div>
        </div>
      </div>
    </section>
  );
}