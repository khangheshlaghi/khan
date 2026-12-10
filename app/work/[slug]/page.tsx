import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { MotionRoot } from "@/components/MotionRoot";
import { Nav } from "@/components/Nav";
import { lab, projects, site } from "@/content/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${site.name}`,
    description: project.summary,
  };
}

function host(href: string) {
  return href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export default function ProjectPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={<ProjectShell />}>
      <ProjectBody params={params} />
    </Suspense>
  );
}

async function ProjectBody({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const plates = project.plates ?? [{ src: project.image, title: project.name }];
  const showCaptions = Boolean(project.plates);

  return (
    <ProjectShell>
      <article className="wrap project">
          <div className="section-head">
            <div>
              <a className="li slash" href="/#work">
                work
              </a>
            </div>
            <p>{project.summary}</p>
            <div className="meta txt-s">
              {String(index + 1).padStart(2, "0")}
              <span> / {project.year}</span>
            </div>
          </div>

          <div className="project-title">
            <h1>{project.name}</h1>
            <div>
              <div className="txt-s">{project.category}</div>
              <div className="project-role">{project.role}</div>
            </div>
          </div>

          <ul className={plates.length > 1 ? "plates" : "plates plates-single"}>
            {plates.map((plate) => {
              const persian = /[\u0600-\u06FF]/.test(plate.title);
              return (
                <li key={plate.src}>
                  <figure className={plate.field ? "plate plate-field" : "plate"}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={plate.src} alt={plate.title} />
                    {showCaptions ? (
                      <figcaption>
                        <span className={persian ? "fa" : undefined} dir={persian ? "rtl" : undefined}>
                          {plate.title}
                        </span>
                        {plate.note ? <span className="txt-s">{plate.note}</span> : null}
                      </figcaption>
                    ) : null}
                  </figure>
                </li>
              );
            })}
          </ul>

          {project.slug === "zegond-lab" ? (
            <section className="rooms">
              <h2 className="slash txt-s">on zegond.com</h2>
              <ul>
                {lab.items.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      <div className="room-still">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt="" />
                      </div>
                      <div className="room-name">{item.label}</div>
                      <div className="txt-s">{item.note}</div>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="project-foot">
            <div>
              {project.tags.map((tag) => (
                <div key={tag}>{tag}</div>
              ))}
            </div>
            {project.href ? (
              <a className="li" href={project.href} target="_blank" rel="noopener noreferrer">
                {host(project.href)} ↗
              </a>
            ) : (
              <span />
            )}
          </div>
        </article>
    </ProjectShell>
  );
}

function ProjectShell({ children }: { children?: ReactNode }) {
  return (
    <>
      <MotionRoot playIntro={false} />
      <div className="theme-bg" aria-hidden="true" />
      <main id="top">
        <header className="wrap project-top">
          <Nav />
        </header>
        {children}
      </main>
      <Footer />
    </>
  );
}
