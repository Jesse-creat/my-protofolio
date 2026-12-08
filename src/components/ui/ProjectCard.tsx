
import Image from "next/image";
import { ArrowUpRight, CodeXml } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialLinks";
import type { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition duration-200 hover:-translate-y-1 hover:border-border-strong hover:shadow-md">
      <div className="project-preview-grid relative aspect-[16/10] overflow-hidden bg-secondary">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub`}
            className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white shadow-md transition-transform hover:scale-105"
          >
            <GithubIcon size={15} />
            GitHub
          </a>
        )}

        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
          />
        ) : (
          <div
            role="img"
            aria-label={`Geometric preview placeholder for ${project.title}`}
            className="absolute inset-0 flex flex-col justify-between p-5 md:p-7"
          >
            <div className="flex items-start justify-between text-[9px] uppercase tracking-widest text-subtle">
              <span>Project / {String(project.id).padStart(2, "0")}</span>
              <CodeXml size={16} aria-hidden="true" />
            </div>
            <div className="flex items-center justify-center">
              <div className="flex h-20 w-20 items-center justify-center border border-border-soft bg-surface/70 text-[10px] text-muted md:h-24 md:w-24">
                PREVIEW
              </div>
            </div>
            <div className="flex items-end justify-between gap-4">
              <p className="max-w-[70%] text-xs font-medium leading-5 text-foreground">
                {project.title}
              </p>
              <span className="text-[9px] text-subtle">
                {project.technologies[0]}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-primary">
          {project.role}
        </p>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-foreground">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-muted">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-border bg-background px-2.5 py-1 text-[10px] text-muted"
            >
              {technology}
            </span>
          ))}
        </div>

        {(project.demo || project.liveUrl) && (
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4">
            {(project.demo || project.liveUrl) && (
              <a
                href={project.demo ?? project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} live demo`}
                className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-primary"
              >
                Live demo <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
