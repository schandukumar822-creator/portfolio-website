import {EDUCATION, PROFILE} from '../data/portfolio';

export function AboutEducationSection() {
  return (
    <>
      {/* About Section */}
      <section id="about" className="border-b border-zinc-800/80 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#F2B705]">01. About</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Focused on practical fundamentals
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="space-y-5 text-base leading-relaxed text-zinc-300">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx} className="max-w-2xl">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 border-t border-zinc-800/80 pt-8 sm:grid-cols-3">
                <div>
                  <h3 className="font-display text-sm font-semibold text-zinc-100">
                    Core Discipline
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    Artificial Intelligence &amp; Machine Learning undergraduate coursework at REVA University.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-zinc-100">
                    Build Philosophy
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    Writing clean, understandable Python scripts and responsive web interfaces without bloat.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-zinc-100">
                    Workflow Hygiene
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    Consistent version control, structured commits, and documented repositories on GitHub.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="border-b border-zinc-800/80 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#F2B705]">02. Education</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Academic background
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Consistent academic performance across engineering and pre-university milestones.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-zinc-800/80 rounded-2xl border border-zinc-800/80 bg-[#111114]">
                {EDUCATION.map((item, idx) => (
                  <article
                    key={item.degree}
                    className="group p-6 transition-colors duration-150 hover:bg-[#16161B] sm:p-7"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <p className="text-xs font-medium text-zinc-400">
                          <span>0{idx + 1}</span>
                          <span aria-hidden="true" className="mx-2 text-zinc-600">
                            ·
                          </span>
                          <span>{item.period}</span>
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-semibold text-zinc-100 transition-colors duration-150 group-hover:text-white sm:text-xl">
                          {item.degree}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-zinc-300">
                          {item.institution}
                        </p>
                      </div>

                      <div className="shrink-0 sm:text-right">
                        <div className="text-xs font-medium text-zinc-400">
                          {item.metricLabel}
                        </div>
                        <div className="mt-0.5 font-mono text-2xl font-semibold text-[#F2B705] tabular-nums">
                          {item.metricValue}
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
                      {item.details}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
