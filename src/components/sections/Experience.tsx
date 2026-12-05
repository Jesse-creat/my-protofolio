export default function Experience() {
  return (
    <section
      id="experience"
      className="reveal-on-scroll scroll-mt-24 border-t border-[#e5e5e5] bg-[#f2f2f2] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 md:mb-12">
          <p className="mb-3 text-[11px] uppercase tracking-[0.16em] text-[#2563eb]">
            04 / Experience
          </p>
          <h2 className="text-xl font-bold tracking-[-0.05em] text-[#171717] sm:text-3xl md:text-4xl">
            Project Experience
          </h2>
        </div>

        <div className="border-t border-[#e5e5e5]">
          <article className="grid gap-4 border-b border-[#e5e5e5] py-7 md:grid-cols-[0.45fr_1fr] md:gap-10 md:py-9">
            <p className="text-[11px] uppercase tracking-widest text-[#2563eb]">
              Development / 01
            </p>
            <div>
              <h3 className="text-base font-semibold text-[#171717] md:text-lg">
                Full-Stack School Information System
              </h3>
              <p className="mt-2 text-xs text-[#666]">Software Development</p>
              <p className="mt-4 max-w-3xl text-xs leading-7 text-[#666] md:text-sm">
                Designed UI/UX and database structure, developed React and PHP
                features, integrated both sides, tested the application,
                deployed it with cPanel, and delivered training to stakeholders.
              </p>
            </div>
          </article>

          <article className="grid gap-4 border-b border-[#e5e5e5] py-7 md:grid-cols-[0.45fr_1fr] md:gap-10 md:py-9">
            <p className="text-[11px] uppercase tracking-widest text-[#2563eb]">
              Quality assurance / 02
            </p>
            <div>
              <h3 className="text-base font-semibold text-[#171717] md:text-lg">
                Community Package Management System
              </h3>
              <p className="mt-2 text-xs text-[#666]">Quality Assurance</p>
              <p className="mt-4 max-w-3xl text-xs leading-7 text-[#666] md:text-sm">
                Conducted black-box and unit testing with Vitest, documented
                test cases, supported UAT, recorded defects, and performed
                retesting after fixes.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}