import {useEffect, useState} from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  X,
} from 'lucide-react';
import {EDUCATION, PROFILE, PROJECTS, SKILLS} from '../data/portfolio';

export function ResumeContactSection() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!resumeOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setResumeOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [resumeOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard is unavailable
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  return (
    <>
      {/* Resume Section */}
      <section id="resume" className="border-b border-zinc-800/80 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-zinc-800/90 bg-[#111114] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#F2B705]">05. Resume</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Curriculum Vitae
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Download a structured PDF summary of my academic record at REVA University (CGPA 8.6), technical skill set in Python and web technologies, and featured software projects.
              </p>
              <p className="mt-4 text-xs font-medium text-zinc-400">
                <span>Chandu_S_Resume.pdf</span>
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                <span>B.Tech AIML</span>
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                <span>Python, HTML, CSS, Git, GitHub</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={PROFILE.resumePath}
                download="Chandu_S_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-zinc-950 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#ffca28] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-700 bg-[#18181C] px-5 py-2.5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <FileText className="h-4 w-4 text-zinc-400" />
                <span>Preview Summary</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#F2B705]">06. Contact</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Let&apos;s connect
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-300">
                Open to internships, collaborative Python and web projects, and conversations around Artificial Intelligence and Machine Learning.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-zinc-950 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#ffca28] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-800 bg-[#111114] px-4 py-2.5 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-600 hover:bg-[#18181C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#F2B705]" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-zinc-400" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-zinc-800/80 rounded-2xl border border-zinc-800/80 bg-[#111114]">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="group flex items-center justify-between gap-4 p-6 transition-colors duration-150 hover:bg-[#16161B]"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-zinc-400">Email</div>
                    <div className="mt-1 truncate font-display text-base font-medium text-zinc-100 group-hover:text-[#F2B705] sm:text-lg">
                      {PROFILE.contact.email}
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2B705]" />
                </a>

                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-6 transition-colors duration-150 hover:bg-[#16161B]"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-zinc-400">GitHub</div>
                    <div className="mt-1 truncate font-display text-base font-medium text-zinc-100 group-hover:text-[#F2B705] sm:text-lg">
                      {PROFILE.contact.githubHandle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2B705]" />
                </a>

                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 p-6 transition-colors duration-150 hover:bg-[#16161B]"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-zinc-400">LinkedIn</div>
                    <div className="mt-1 truncate font-display text-base font-medium text-zinc-100 group-hover:text-[#F2B705] sm:text-lg">
                      {PROFILE.contact.linkedinHandle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F2B705]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-zinc-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-8">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name}
            <span aria-hidden="true" className="mx-2 text-zinc-700">
              ·
            </span>
            <span>{PROFILE.title}</span>
          </p>

          <div className="flex items-center gap-6">
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-100"
            >
              GitHub
            </a>
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-100"
            >
              LinkedIn
            </a>
            <a
              href="#top"
              className="transition-colors hover:text-[#F2B705]"
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>

      {/* Resume Summary Modal */}
      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-800 bg-[#111114] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800/80 pb-5">
              <div>
                <h3
                  id="resume-modal-title"
                  className="font-display text-2xl font-bold text-zinc-50"
                >
                  {PROFILE.name}
                </h3>
                <p className="mt-1 text-sm text-[#F2B705]">
                  {PROFILE.title} · {PROFILE.institution}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {PROFILE.contact.email} · {PROFILE.contact.githubHandle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                aria-label="Close resume preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#18181C] text-zinc-300 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm">
              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-400">
                  Profile
                </h4>
                <p className="mt-2 leading-relaxed text-zinc-200">{PROFILE.intro}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-400">
                  Education
                </h4>
                <div className="mt-2 space-y-2.5">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="flex items-baseline justify-between gap-4 text-zinc-200"
                    >
                      <span>
                        <strong className="font-medium text-zinc-100">
                          {edu.degree}
                        </strong>{' '}
                        <span className="text-zinc-400">({edu.institution})</span>
                      </span>
                      <span className="font-mono text-xs font-medium text-[#F2B705] tabular-nums shrink-0">
                        {edu.metricLabel}: {edu.metricValue}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-400">
                  Technical Skills
                </h4>
                <p className="mt-2 text-zinc-200">
                  {SKILLS.map((s) => s.name).join(' · ')}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-zinc-400">
                  Projects
                </h4>
                <div className="mt-2 space-y-3">
                  {PROJECTS.map((proj) => (
                    <div key={proj.id}>
                      <div className="font-medium text-zinc-100">
                        {proj.title}{' '}
                        <span className="text-xs font-normal text-zinc-400">
                          ({proj.subtitle})
                        </span>
                      </div>
                      <p className="mt-0.5 text-zinc-300">{proj.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex justify-end gap-3 border-t border-zinc-800/80 pt-5">
              <a
                href={PROFILE.resumePath}
                download="Chandu_S_Resume.pdf"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#ffca28]"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
