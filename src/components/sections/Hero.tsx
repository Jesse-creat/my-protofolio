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
          <p className="mb-7 flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#666]">
            <span className="h-2 w-2 bg-[#2563eb]" aria-hidden="true" />
            Hello, Everyone!!
          </p>

          <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.06em] text-[#171717] sm:text-5xl md:text-6xl lg:text-7xl">
            My name is
            <span className="mt-2 block">Anton Dwi Atmoko.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-7 text-[#666] md:text-base md:leading-8">
            I&apos;m an Informatics Engineering student building thoughtful web
            and mobile experiences, with a special interest in software quality.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="#about"
              className="inline-flex items-center gap-3 border border-[#171717] bg-[#171717] px-5 py-3 text-xs font-medium text-white transition-colors duration-200 hover:bg-[#333]"
            >
              Learn More About Me <ArrowDownRight size={15} aria-hidden="true" />
            </Link>
            <a
              href="/cv/Anton%20Dwi%20Atmoko%20-%20CV.pdf"
              download
              className="inline-flex items-center gap-1 text-xs text-[#666] transition-colors hover:text-[#2563eb]"
            >
              View CV <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-3 text-[10px] uppercase tracking-widest text-[#999]">
            <span>Scroll to explore</span>
            <span className="h-px w-10 bg-[#e5e5e5]" aria-hidden="true" />
            <span>01 — 06</span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[460px]" aria-hidden="true">
          <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-widest text-[#999]">
            <span>Fig. 01 / Spatial study</span>
            <span>Surabaya, ID</span>
          </div>
          <div className="wireframe-grid grid aspect-square grid-cols-6 grid-rows-6 gap-px border border-[#e5e5e5] bg-[#e5e5e5] p-px">
            <div className="col-span-4 row-span-3 flex flex-col justify-between bg-[#fafafa] p-4 sm:p-6">
              <span className="text-[10px] text-[#999]">LAYOUT / 001</span>
              <span className="text-4xl font-light tracking-[-0.12em] text-[#171717] sm:text-6xl">
                {"{ }"}
              </span>
              <span className="h-px w-2/3 bg-[#e5e5e5]" />
            </div>
            <div className="col-span-2 row-span-2 bg-white" />
            <div className="col-span-2 row-span-2 flex items-center justify-center bg-[#f2f2f2]">
              <span className="h-8 w-8 border border-[#d4d4d4]" />
            </div>
            <div className="col-span-2 row-span-3 flex flex-col justify-end gap-2 bg-[#f2f2f2] p-3 sm:p-5">
              <span className="h-px w-full bg-[#d4d4d4]" />
              <span className="h-px w-3/4 bg-[#d4d4d4]" />
              <span className="text-[9px] text-[#999]">BUILD / TEST / SHIP</span>
            </div>
            <div className="col-span-2 row-span-1 bg-white" />
            <div className="col-span-2 row-span-2 flex items-center justify-center bg-[#171717]">
              <span className="text-xs tracking-widest text-white">A.D.</span>
            </div>
            <div className="col-span-2 row-span-1 bg-[#fafafa]" />
          </div>
          <div className="mt-3 flex justify-between text-[10px] text-[#999]">
            <span>DESIGN SYSTEM / 01</span>
            <span>GEOMETRIC / 01</span>
          </div>
        </div>
      </div>
    </section>
  );
}