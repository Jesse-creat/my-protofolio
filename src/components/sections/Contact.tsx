import SocialLinks from "@/components/ui/SocialLinks";

export default function Contact() {
  return (
    <section
      id="contact"
      className="reveal-on-scroll scroll-mt-24 border-t border-[#e5e5e5] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-20">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#2563eb]">
            04 / Contact
          </p>
          <h2 className="mt-4 text-xl font-bold tracking-[-0.05em] text-[#171717] sm:text-3xl md:text-4xl">
            Let&apos;s talk.
          </h2>
        </div>

        <div>
          <p className="max-w-xl text-sm leading-7 text-[#666]">
            I&apos;m open to internship opportunities, collaborations, and
            thoughtful conversations about software. Feel free to get in touch.
          </p>
          <div className="mt-7">
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}