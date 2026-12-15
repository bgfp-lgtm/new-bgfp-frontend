import Image from "next/image";
import Link from "next/link";
import { FaPlay } from "react-icons/fa";
import {
  type Project,
  parseTitle,
  projectImage,
  projectKind,
  projectSlug,
} from "@/lib/projects";

/** Server-rendered grid of crawlable links to project pages. */
export default function ProjectGrid({
  projects,
  heading,
  intro,
}: {
  projects: Project[];
  heading: string;
  intro?: string;
}) {
  if (projects.length === 0) return null;

  return (
    <section className="w-full bg-white py-16 md:py-20 px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-3">
          {heading}
        </h2>
        {intro && <p className="text-zinc-500 text-lg mb-10">{intro}</p>}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const { name } = parseTitle(project.title);
            const image = projectImage(project);
            return (
              <li key={project.id}>
                <Link
                  href={`/projects/${projectSlug(project)}`}
                  className="group block relative aspect-video rounded-2xl overflow-hidden bg-zinc-200"
                >
                  {image && (
                    <Image
                      src={image}
                      alt={`${name} ${projectKind(project)}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between gap-4">
                    <div>
                      <span className="block text-[10px] font-mono uppercase tracking-widest text-red-400 mb-1">
                        {projectKind(project)}
                      </span>
                      <h3 className="text-lg font-bold text-white leading-tight">
                        {name}
                      </h3>
                    </div>
                    <span className="shrink-0 w-10 h-10 rounded-full border border-red-600 text-white flex items-center justify-center group-hover:bg-red-600 transition-colors">
                      <FaPlay className="w-3 h-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
