
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Projects() {
  return (
    <section
      id="projects"
      className="reveal-on-scroll scroll-mt-24 border-t border-[#e5e5e5] px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-[#e5e5e5] pb-6 md:mb-12">
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.16em] text-[#2563eb]">
              03 / Selected work
            </p>
            <h2 className="text-xl font-bold tracking-[-0.05em] text-[#171717] sm:text-3xl md:text-4xl">
              Things I&apos;ve Built
            </h2>
            <p className="mt-4 max-w-2xl text-xs leading-6 text-[#666] md:text-sm">
              A selection of work across web development, mobile applications,
              project collaboration, and software quality.
            </p>
          </div>
          <Link
            href="#projects-list"
            className="inline-flex shrink-0 items-center gap-2 pb-1 text-xs text-[#666] transition-colors hover:text-[#2563eb]"
          >
            See all projects <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div id="projects-list" className="flex flex-col gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
