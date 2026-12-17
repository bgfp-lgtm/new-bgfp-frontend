import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import CTASectionTwo from "@/components/CTASectionTwo";
import ProjectGrid from "@/components/film/ProjectGrid";
import JsonLd from "@/components/JsonLd";
import { getFilmPage } from "@/data/filmPages";
import { getProjectList } from "@/data/loader";
import { movedFilmService } from "@/data/services";
import {
  type Project,
  parseTitle,
  projectImage,
  projectKind,
  projectService,
  projectSlug,
  projectSummary,
  videoInfo,
  withKind,
} from "@/lib/projects";
import { breadcrumbJsonLd, buildMetadata, videoJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 3600;

async function findProject(slug: string) {
  const projects: Project[] = await getProjectList();
  const project = projects.find((p) => projectSlug(p) === slug);
  return { project, projects };
}

export async function generateStaticParams() {
  const projects: Project[] = await getProjectList();
  return projects.map((p) => ({ slug: projectSlug(p) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { project } = await findProject(slug);
  if (!project) return {};
  const { name } = parseTitle(project.title);
  const kind = projectKind(project);
  return buildMetadata({
    path: `/projects/${slug}`,
    fallbackTitle: `${withKind(name, kind)} | Birthgiver Film Productions`,
    fallbackDescription: projectSummary(project),
    image: project.image?.url,
    ogType: "website",
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const { project, projects } = await findProject(slug);
  if (!project) notFound();

  const { name } = parseTitle(project.title);
  const kind = projectKind(project);
  const summary = projectSummary(project);
  const image = projectImage(project);
  const video = project.link ? videoInfo(project.link) : null;
  const serviceSlug = projectService(project);
  const service = serviceSlug ? getFilmPage(serviceSlug) : undefined;

  const related = projects
    .filter((p) => p.id !== project.id)
    .sort(
      (a, b) =>
        Number(projectService(b) === serviceSlug) -
        Number(projectService(a) === serviceSlug),
    )
    .slice(0, 6);

  const structuredData = [
    ...(image
      ? [
          videoJsonLd({
            path: `/projects/${slug}`,
            name: withKind(name, kind),
            description: summary,
            thumbnailUrl: image,
            uploadDate: project.createdAt || new Date().toISOString(),
            embedUrl: video?.embedUrl,
            watchUrl: video?.watchUrl,
          }),
        ]
      : []),
    breadcrumbJsonLd([
      { name: "Projects", path: "/projects" },
      { name, path: `/projects/${slug}` },
    ]),
  ];

  return (
    <main className="bg-zinc-950 min-h-screen">
      <JsonLd data={structuredData} />

      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-8 pb-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8 group"
        >
          <FaArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
          <span>All projects</span>
        </Link>

        <span className="block text-xs font-mono uppercase tracking-widest text-red-500 mb-3">
          {kind}
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-8">
          {name}
        </h1>

        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-white/10">
          {video?.embedUrl ? (
            <iframe
              src={video.embedUrl}
              title={withKind(name, kind)}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : project.link ? (
            // biome-ignore lint/a11y/useMediaCaption: client-supplied film
            <video
              src={project.link}
              controls
              playsInline
              preload="metadata"
              poster={image || undefined}
              className="absolute inset-0 w-full h-full"
            />
          ) : null}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-4">
              About this project
            </h2>
            <p className="text-zinc-300 text-lg leading-relaxed">{summary}</p>
            {service && (
              <p className="text-zinc-400 leading-relaxed mt-4">
                It is part of our{" "}
                <Link
                  href={
                    movedFilmService(service.slug) ??
                    `/film-production/${service.slug}`
                  }
                  className="text-red-500 hover:text-red-400 underline underline-offset-4"
                >
                  {service.h1}
                </Link>{" "}
                work for brands in the UK and India.
              </p>
            )}
          </div>
          <dl className="space-y-5 text-sm">
            <div>
              <dt className="text-zinc-500 uppercase tracking-widest text-xs mb-1">
                Type
              </dt>
              <dd className="text-white font-medium">{kind}</dd>
            </div>
            {project.client && (
              <div>
                <dt className="text-zinc-500 uppercase tracking-widest text-xs mb-1">
                  Client
                </dt>
                <dd className="text-white font-medium">{project.client}</dd>
              </div>
            )}
            {project.location && (
              <div>
                <dt className="text-zinc-500 uppercase tracking-widest text-xs mb-1">
                  Location
                </dt>
                <dd className="text-white font-medium">{project.location}</dd>
              </div>
            )}
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold uppercase tracking-widest text-xs border border-red-600 text-white hover:bg-red-600 transition-colors"
              >
                Plan a similar film <FaArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </dl>
        </div>
      </div>

      <section
        aria-labelledby="how-we-make"
        className="max-w-6xl mx-auto px-4 md:px-8 pb-16"
      >
        <h2 id="how-we-make" className="text-2xl font-bold text-white mb-3">
          How we make a {kind.toLowerCase()}
        </h2>
        <p className="text-zinc-400 leading-relaxed max-w-3xl mb-8">
          Every film we make runs through the same four stages, handled by one
          team across the UK and India, so the idea that was approved is the
          film that is delivered.
        </p>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              n: "01",
              href: "/services/creative-development",
              t: "Idea & pre-production",
              d: "Concept, script, storyboards, casting and locations.",
            },
            {
              n: "02",
              href: "/services/production-services",
              t: "Production",
              d: "Direction, cinematography and crew, on location or in studio.",
            },
            {
              n: "03",
              href: "/services/post-production",
              t: "Post-production & VFX",
              d: "Editing, colour, sound, visual effects and motion graphics.",
            },
            {
              n: "04",
              href: "/services/marketing-strategy",
              t: "Release",
              d: "Cut-downs for every channel and a plan to get it seen.",
            },
          ].map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="block h-full rounded-xl border border-white/10 p-5 transition-colors hover:border-red-600"
              >
                <span className="font-mono text-xs text-red-500">{s.n}</span>
                <span className="mt-2 block font-semibold text-white">
                  {s.t}
                </span>
                <span className="mt-1 block text-sm text-zinc-400">{s.d}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <ProjectGrid projects={related} heading="More of our work" />
      <CTASectionTwo />
    </main>
  );
}
