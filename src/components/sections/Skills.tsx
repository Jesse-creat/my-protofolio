
import { skillGroups } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Skills() {
  return (
    <section
      id="skills"
      className="reveal-on-scroll scroll-mt-24 border-t border-[#e5e5e5] bg-[#f2f2f2] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="02 / Capabilities"
          title="Skills & Technologies"
          description="A practical toolkit for building applications and ensuring software quality."
        />

        <div className="grid border-l border-t border-[#e5e5e5] bg-[#fafafa] sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="border-b border-r border-[#e5e5e5] p-6 md:p-8"
            >
              <p className="text-[10px] uppercase tracking-[0.15em] text-[#999]">
                {group.skills[0]?.category}
              </p>
              <h3 className="mt-4 text-base font-semibold text-[#171717]">
                {group.title}
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#666]">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="border border-[#e5e5e5] bg-white px-2.5 py-1.5 text-[11px] text-[#666]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
