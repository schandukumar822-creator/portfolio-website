import {SKILLS} from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-zinc-800/80 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-[#F2B705]">03. Technical Skills</p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
              Core tools &amp; technologies
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Languages, web standards, and version-control tools used to build and ship projects cleanly.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, idx) => (
            <div
              key={skill.name}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-[#111114] p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-[#16161B]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>{skill.category}</span>
                  <span className="font-mono tabular-nums text-zinc-500">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-zinc-100 transition-colors duration-150 group-hover:text-[#F2B705]">
                  {skill.name}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {skill.description}
                </p>
              </div>

              <p className="mt-6 border-t border-zinc-800/80 pt-4 text-xs font-medium text-zinc-300">
                {skill.usage}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
