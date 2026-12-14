import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ThemeToggle } from "@/components/theme-toggle";
import { getProject, projects, type Project, type Shot } from "@/lib/projects";
import { RESUME_URL, PROFILE, SITE_URL } from "@/lib/constants";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Layers,
  Workflow,
  Lightbulb,
  Box,
  ChevronRight,
  FileText,
  UserRound,
  Smartphone,
  Monitor,
} from "lucide-react";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    const title = p
      ? `${p.name} — Architecture Case Study | Bethe Bayou (AAiT Software Engineer)`
      : "Project — Bethe Bayou";
    const desc = p
      ? `${p.tagline} Built with ${p.tech.join(", ")}. Distributed systems and backend architecture deep dive by Bethe Bayou (Addis Ababa University AAiT).`
      : "Project case study by Bethe Bayou.";
    const url = p
      ? `${SITE_URL}/projects/${p.slug}`
      : SITE_URL;
    const keywords = p
      ? `${p.name}, ${p.tech.join(", ")}, Bethe Bayou, Addis Ababa University, AAiT, architecture case study, backend project, distributed systems, microservices, ${p.stack}`
      : "Bethe Bayou, project";
    const ogImage = p?.image ? `${SITE_URL}${p.image}` : `${SITE_URL}/og-image.png`;

    const schemaData = p
      ? JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "TechArticle",
              "@id": `${url}#article`,
              headline: `${p.name} — Architecture Case Study`,
              description: desc,
              url,
              author: {
                "@type": "Person",
                name: PROFILE.name,
                url: SITE_URL,
                gender: PROFILE.gender,
                alumniOf: {
                  "@type": "CollegeOrUniversity",
                  name: PROFILE.organizations.university.name,
                },
              },
              inLanguage: "en-US",
              about: p.tech.map((t) => ({ "@type": "Thing", name: t })),
              image: ogImage,
            },
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: `${SITE_URL}/`,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Projects",
                  item: `${SITE_URL}/#projects`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: p.name,
                  item: url,
                },
              ],
            },
          ],
        })
      : undefined;

    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { name: "keywords", content: keywords },
        { name: "author", content: PROFILE.name },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        {
          property: "og:image",
          content: ogImage,
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        {
          name: "twitter:image",
          content: ogImage,
        },
      ],
      links: [
        {
          rel: "canonical",
          href: url,
        },
      ],
      scripts: schemaData
        ? [
            {
              type: "application/ld+json",
              children: schemaData,
            },
          ]
        : [],
    };
  },
  notFoundComponent: () => (
    <main className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="text-sm text-muted-foreground">Project not found.</p>
      <Link to="/" className="mt-4 inline-block text-sm underline">
        ← Back home
      </Link>
    </main>
  ),
  errorComponent: ({ error }) => (
    <main className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="text-sm text-muted-foreground">
        Something went wrong: {error instanceof Error ? error.message : String(error)}
      </p>
    </main>
  ),
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData() as { project: Project };
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      <main className="relative z-10 mx-auto min-h-screen w-full max-w-4xl px-6 py-12 sm:py-20">
        {/* ── Sticky Header ── */}
        <header className="flex items-center justify-between">
          <Link
            to="/"
            hash="projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-all hover:text-foreground hover:-translate-x-1"
          >
            <ArrowLeft size={16} />
            All Projects
          </Link>
          <div className="flex items-center gap-3">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 backdrop-blur-md px-4 py-2 text-xs font-semibold text-foreground transition-all hover:bg-card hover:scale-105"
            >
              <FileText size={13} />
              Resume
            </a>
            <ThemeToggle />
          </div>
        </header>

        {/* ── Hero Section ── */}
        <section className="mt-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-muted/60 border border-border px-3 py-1 text-[11px] font-mono font-semibold text-foreground">
              {project.year}
            </span>
            <span className="text-[11px] text-muted-foreground/50">·</span>
            <span className="text-[12px] font-mono font-medium text-muted-foreground">
              {project.stack}
            </span>
          </div>
        <div className="mt-4 flex items-center gap-3">
          {project.logo && (
            <img
              src={project.logo}
              alt={`${project.name} logo`}
              className="h-8 w-8 object-contain"
            />
          )}
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {project.name}
          </h1>
        </div>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>
        {project.role && (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium text-foreground/85">
            <UserRound size={13} aria-hidden />
            {project.role}
          </p>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              <Github size={15} />
              View Source
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/30 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted/60"
            >
              <ExternalLink size={15} />
              Live Demo
            </a>
          )}
        </div>

        {project.video && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted/20 shadow-md">
            <video
              src={project.video}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="w-full aspect-video object-cover"
            />
          </div>
        )}

        {!project.video && project.image && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-muted/20 shadow-md">
            <img
              src={project.image}
              alt={`${project.name} cover`}
              className="w-full object-cover"
            />
          </div>
        )}
      </section>

      {/* ── Divider ── */}
      <hr className="mt-12 border-border" />

      {/* ── About (Two-column on desktop) ── */}
      <section className="mt-12">
        <SectionHeading icon={<Lightbulb size={16} />} title="Overview" />
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {project.about.map((para, i) => (
            <p
              key={i}
              className="text-[15px] leading-relaxed text-foreground/85"
            >
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* ── Mobile App Screens ── */}
      {project.appScreens && project.appScreens.length > 0 && (
        <section className="mt-14">
          <SectionHeading icon={<Smartphone size={16} />} title="Mobile App" />
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3">
            {project.appScreens.map((shot) => (
              <li key={shot.src}>
                <ShotFigure shot={shot} phone />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Website Screenshots ── */}
      {project.screenshots && project.screenshots.length > 0 && (
        <section className="mt-14">
          <SectionHeading icon={<Monitor size={16} />} title="Website" />
          <ul className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <li key={shot.src}>
                <ShotFigure shot={shot} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Key Highlights ── */}
      <section className="mt-14">
        <SectionHeading icon={<Layers size={16} />} title="Key Highlights" />
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {project.highlights.map((h, i) => (
            <div
              key={i}
              className="flex gap-3 rounded-xl border border-border bg-muted/15 p-4 transition-colors hover:bg-muted/30"
            >
              <span className="mt-0.5 shrink-0 text-foreground/70">
                <ChevronRight size={14} />
              </span>
              <span className="text-[14px] leading-relaxed text-foreground/85">
                {h}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Architecture Overview ── */}
      <section className="mt-14">
        <SectionHeading
          icon={<Workflow size={16} />}
          title="Architecture & Design"
        />
        <div className="mt-5 rounded-2xl border border-border bg-muted/10 p-6">
          <p className="text-[15px] leading-relaxed text-foreground/85">
            {project.architecture.overview}
          </p>
        </div>
      </section>

      {/* ── Architectural Decisions ── */}
      <section className="mt-10">
        <p className="mb-4 text-sm font-semibold text-foreground/90">
          Key Architectural Decisions
        </p>
        <div className="space-y-4">
          {project.architecture.decisions.map((d, i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-card/40 p-5 transition-colors hover:bg-card/70"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground/10 text-[11px] font-bold text-foreground/70">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-semibold text-foreground">
                    {d.title}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
                    {d.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── System Components ── */}
      {project.architecture.components &&
        project.architecture.components.length > 0 && (
          <section className="mt-10">
            <p className="mb-4 text-sm font-semibold text-foreground/90">
              System Components
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.architecture.components.map((c, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-1.5 rounded-xl border border-border bg-muted/15 p-4 transition-colors hover:bg-muted/30"
                >
                  <div className="flex items-center gap-2">
                    <Box
                      size={13}
                      className="shrink-0 text-muted-foreground"
                    />
                    <p className="text-[13px] font-semibold text-foreground">
                      {c.name}
                    </p>
                  </div>
                  <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                    {c.role}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

      {/* ── Data Flow ── */}
      {project.architecture.dataFlow &&
        project.architecture.dataFlow.length > 0 && (
          <section className="mt-10">
            <p className="mb-4 text-sm font-semibold text-foreground/90">
              Request / Data Flow
            </p>
            <div className="rounded-2xl border border-border bg-muted/10 p-5">
              <ol className="space-y-0">
                {project.architecture.dataFlow.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 py-2.5">
                    <span className="mt-px flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground text-[11px] font-bold text-background">
                      {i + 1}
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <span className="text-[13.5px] leading-relaxed text-foreground/85">
                        {step}
                      </span>
                      {i <
                        (project.architecture.dataFlow?.length ?? 0) - 1 && (
                        <div className="ml-[3px] mt-1 h-4 border-l-2 border-dashed border-border" />
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

      {/* ── Built With ── */}
      <section className="mt-14">
        <SectionHeading icon={<Box size={16} />} title="Built With" />
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="inline-flex items-center rounded-full border border-border bg-muted/30 px-3.5 py-1.5 text-[12.5px] font-medium text-foreground/80"
            >
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* ── Navigation Footer ── */}
      <footer className="mt-16 flex items-center justify-between border-t border-border pt-6">
        <Link
          to="/projects/$slug"
          params={{ slug: prev.slug }}
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft
            size={14}
            className="transition-transform group-hover:-translate-x-0.5"
          />
          {prev.name}
        </Link>
        <Link
          to="/"
          hash="projects"
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          all projects
        </Link>
        <Link
          to="/projects/$slug"
          params={{ slug: next.slug }}
          className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          {next.name}
          <ChevronRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </footer>
    </main>
    </div>
  );
}

/* ── Screenshot with caption; opens the full-size image ── */
function ShotFigure({ shot, phone = false }: { shot: Shot; phone?: boolean }) {
  return (
    <figure className={phone ? "mx-auto w-full max-w-[240px]" : undefined}>
      <a href={shot.src} target="_blank" rel="noopener noreferrer" className="group block">
        <img
          src={shot.src}
          alt={shot.alt}
          loading="lazy"
          decoding="async"
          className={
            phone
              ? "aspect-[600/1243] w-full drop-shadow-xl transition-transform duration-300 group-hover:-translate-y-1"
              : "w-full rounded-xl border border-border shadow-sm transition-opacity group-hover:opacity-90"
          }
        />
      </a>
      <figcaption
        className={`mt-3 text-[12.5px] leading-snug text-muted-foreground ${phone ? "text-center" : ""}`}
      >
        {shot.caption}
      </figcaption>
    </figure>
  );
}

/* ── Reusable Section Heading ── */
function SectionHeading({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground">{icon}</span>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        {title}
      </p>
    </div>
  );
}
