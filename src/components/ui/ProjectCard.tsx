
import Image from "next/image";
import { ArrowUpRight, CodeXml } from "lucide-react";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="group grid min-w-0 overflow-hidden border border-[#e5e5e5] bg-white transition-colors duration-200 hover:border-[#bdbdbd] md:grid-cols-[0.9fr_1.1fr]">
      <div className="relative min-h-56 overflow-hidden border-b border-[#e5e5e5] bg-[#f2f2f2] md:min-h-[300px] md:border-b-0 md:border-r">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 45vw"
          />
        ) : (
          <div
            role="img"
            aria-label={`Geometric preview placeholder for ${project.title}`}
            className="project-preview-grid absolute inset-0 flex flex-col justify-between p-5 md:p-7"
          >
            <div className="flex items-start justify-between text-[9px] uppercase tracking-widest text-[#888]">
              <span>Project / {String(project.id).padStart(2, "0")}</span>
              <CodeXml size={16} aria-hidden="true" />
            </div>
            <div className="flex items-center justify-center">
              <div className="flex h-20 w-20 items-center justify-center border border-[#bdbdbd] bg-white/70 text-[10px] text-[#666] md:h-24 md:w-24">
                PREVIEW
              </div>
            </div>
            <div className="flex items-end justify-between gap-4">
              <p className="max-w-[70%] text-xs font-medium leading-5 text-[#171717]">
                {project.title}
              </p>
              <span className="text-[9px] text-[#888]">
                {project.technologies[0]}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-col p-5 md:p-7">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[10px] uppercase tracking-widest">
          <span className="min-w-0 text-[#666]">
            {project.year ?? "YEAR —"} <span className="px-1 text-[#ccc]">/</span>{" "}
            {project.category}
          </span>
          <span
            className={`shrink-0 ${
              project.status === "LIVE"
                ? "text-[#2563eb]"
                : "text-[#888]"
            }`}
          >
            <span className="mr-1.5" aria-hidden="true">●</span>
            {project.status ?? "COMPLETED"}
          </span>
        </div>

        <h3 className="mt-6 text-lg font-semibold leading-snug tracking-tight text-[#171717] md:text-xl">
          {project.title}
        </h3>

        <p className="mt-3 text-xs leading-7 text-[#666] md:text-sm">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="border border-[#e5e5e5] bg-[#fafafa] px-2 py-1 text-[10px] text-[#666]"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#e5e5e5] pt-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] text-[#666] transition-colors hover:text-[#2563eb]"
            >
              Source code <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}

          {(project.demo || project.liveUrl) && (
            <a
              href={project.demo ?? project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] text-[#666] transition-colors hover:text-[#2563eb]"
            >
              Live demo <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
