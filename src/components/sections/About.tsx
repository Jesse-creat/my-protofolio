export default function About() {
  return (
    <section
      id="about"
      className="reveal-on-scroll scroll-mt-24 border-t border-[#e5e5e5] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-20">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#2563eb]">
            01 / About
          </p>
          <h2 className="mt-4 text-xl font-bold leading-tight tracking-[-0.05em] text-[#171717] sm:text-3xl md:text-4xl">
            A little about me.
          </h2>
        </div>
        <div className="max-w-3xl">
          <p className="text-sm leading-8 text-[#666] md:text-base">
            I am an Informatics Engineering student at Universitas Negeri
            Surabaya, passionate about building useful digital products and
            making them reliable. I enjoy exploring web and mobile development,
            system integration, and software quality assurance.
          </p>
          <p className="mt-5 text-sm leading-8 text-[#666] md:text-base">
            I believe in staying curious, sweating the details, and collaborating
            with others to turn real problems into meaningful solutions.
            Currently, I am focused on growing as a Software Developer and
            building software that is both functional and dependable.
          </p>
        </div>
      </div>
    </section>
  );
}