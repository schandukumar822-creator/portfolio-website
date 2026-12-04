import {useState} from 'react';
import {ArrowDownRight, Download, Terminal} from 'lucide-react';
import {HERO_METRICS, PROFILE} from '../data/portfolio';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-zinc-800/80">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#F2B705]">
              <span>{PROFILE.title}</span>
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              <span className="text-zinc-300">{PROFILE.institution}</span>
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              {PROFILE.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.resumePath}
                download="Chandu_S_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-zinc-950 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#ffca28] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-800 bg-[#111114] px-5 py-2.5 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-all duration-150 hover:border-zinc-600 hover:bg-[#18181C] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4 text-zinc-400" />
              </a>
            </div>
          </div>

          {/* Right column: Single large balanced visual frame */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111114] sm:min-h-[360px]">
              {!imgError ? (
                <>
                  <img
                    src={PROFILE.heroImage}
                    alt={PROFILE.heroImageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#141418] to-[#0B0B0D] p-8 text-center">
                  <Terminal className="mb-3 h-10 w-10 text-[#F2B705]" />
                  <p className="font-display text-lg font-semibold text-zinc-100">
                    Python &amp; Web Engineering
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">
                    B.Tech AIML · REVA University
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-zinc-300">
                <span>Python · Web Technologies · AIML</span>
                <span className="font-mono text-zinc-400">Bengaluru, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width academic & project metrics row below Hero split */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-zinc-800/80 rounded-xl border border-zinc-800/80 bg-[#111114] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-5 sm:px-6">
              <div className="font-mono text-2xl font-semibold tracking-tight text-zinc-50 tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-xs font-medium text-zinc-400 sm:text-sm">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
