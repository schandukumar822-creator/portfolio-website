import {useState} from 'react';
import {ExternalLink, Play, Terminal} from 'lucide-react';
import {PROJECTS, ProjectItem} from '../data/portfolio';
import {ProjectDemoModal} from './ProjectDemoModal';

export function ProjectsSection() {
  const [activeDemo, setActiveDemo] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="projects" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#F2B705]">04. Projects</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Selected builds
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Practical applications focused on clarity, reliable execution, and everyday utility.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PROJECTS.map((project) => {
            const hasFailed = Boolean(failedImages[project.id]);
            return (
              <article
                key={project.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#111114] transition-colors duration-200 hover:border-zinc-700"
              >
                <div>
                  {/* Project visual */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-zinc-800/80 bg-[#0B0B0D]">
                    {!hasFailed ? (
                      <>
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({...prev, [project.id]: true}))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114]/75 via-transparent to-transparent"
                        />
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                        <Terminal className="mb-3 h-9 w-9 text-[#F2B705]" />
                        <p className="font-display text-lg font-semibold text-zinc-100">
                          {project.title}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Project details */}
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center gap-2 text-xs font-medium text-zinc-400">
                      <span className="font-mono text-[#F2B705] tabular-nums">
                        {project.index}
                      </span>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span>{project.subtitle}</span>
                    </div>

                    <h3 className="mt-2.5 font-display text-2xl font-semibold text-zinc-50">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {project.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-zinc-800/80 pt-5 text-sm text-zinc-400">
                      {project.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="text-zinc-600">
                            —
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer & Actions */}
                <div className="border-t border-zinc-800/80 px-6 py-5 sm:px-8">
                  <div className="mb-4 text-xs font-medium text-zinc-400">
                    {project.stack.join(' · ')}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-zinc-950 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#ffca28] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                      >
                        <span>View on GitHub</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveDemo(project)}
                      className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                        project.githubUrl
                          ? 'border border-zinc-700 bg-[#18181C] text-zinc-100 hover:border-zinc-500 hover:bg-zinc-800'
                          : 'bg-[#F2B705] text-zinc-950 hover:bg-[#ffca28]'
                      }`}
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>
                        {project.demoType === 'cli'
                          ? 'Try CLI Simulator'
                          : 'Launch Live CRUD Demo'}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectDemoModal project={activeDemo} onClose={() => setActiveDemo(null)} />
    </section>
  );
}
