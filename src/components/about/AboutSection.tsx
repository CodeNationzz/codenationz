import { siteConfig } from '../../config/siteConfig';
import { Sparkles, CheckCircle2, ArrowRight, Code, Laptop, Database, Layers } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-[#0e1412] relative overflow-hidden border-y border-[#182621]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Pill & Heading */}
        <div className="space-y-3 max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14231e] border border-[#1f372d] text-xs font-mono text-emerald-400">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>BACKGROUND & IDENTITY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7F5] tracking-tight">
            {siteConfig.about.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Biography Paragraphs & Core Approach */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-base sm:text-lg text-[#b8c5be] leading-relaxed">
              {siteConfig.about.bio.map((paragraph, idx) => (
                <p key={idx} className="first-of-type:text-[#F5F7F5] first-of-type:font-medium">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Principles & Approach Cards */}
            <div className="pt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 font-mono mb-4">
                Core Development Principles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {siteConfig.about.principles.map((principle, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#111917] border border-[#1a2c25] hover:border-emerald-500/30 transition-colors"
                  >
                    <div className="flex items-center gap-2 text-[#F5F7F5] font-semibold text-sm mb-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{principle.title}</span>
                    </div>
                    <p className="text-xs text-[#8ca095] leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA to projects */}
            <div className="pt-4 flex items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#173F35] hover:bg-[#1E5044] text-emerald-300 font-semibold text-xs transition-colors"
              >
                <span>View Selected Works</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[#A3ADA7] hover:text-[#F5F7F5] text-xs font-medium transition-colors"
              >
                <span>Let&apos;s talk about your project</span>
              </a>
            </div>
          </div>

          {/* Right Column: Developer Workspace & Engineering Pillars Visual */}
          <div className="lg:col-span-5 space-y-4">
            {/* Developer Workspace Card */}
            <div className="rounded-2xl bg-[#111816] border border-[#1d2f28] p-5 sm:p-6 shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-[#1b2b25] pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-[#173F35] text-emerald-400">
                    <Laptop className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#F5F7F5]">Developer Workspace</h4>
                    <p className="text-[11px] font-mono text-emerald-400">CodeNationz Environment</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono bg-[#15231e] text-[#8fa298] px-2 py-1 rounded border border-[#1e322a]">
                  Production Standard
                </span>
              </div>

              {/* Workspace Capabilities */}
              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-[#0e1614] border border-[#192b24]">
                  <Code className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#F5F7F5] block">Clean & Maintainable Frontend</strong>
                    <span className="text-[#7e948a] text-[11px]">
                      Semantic HTML5, CSS Grid/Flexbox layouts, modular ES6+ JavaScript, and mobile-first responsiveness.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-[#0e1614] border border-[#192b24]">
                  <Database className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#F5F7F5] block">Secure Backend & Databases</strong>
                    <span className="text-[#7e948a] text-[11px]">
                      PHP server logic with parameterized PDO queries, normalized MySQL schemas, and strict session validation.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-[#0e1614] border border-[#192b24]">
                  <Layers className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#F5F7F5] block">Business & Admin Solutions</strong>
                    <span className="text-[#7e948a] text-[11px]">
                      Operational dashboards, computerized tracking systems, and automated workflows designed for reliability.
                    </span>
                  </div>
                </div>
              </div>

              {/* Founder quote */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#173F35]/40 to-transparent border-l-2 border-emerald-400 text-xs text-[#a0b0a8] italic">
                &ldquo;A great website isn&apos;t just about visuals; it is about solving real operational friction for businesses while delivering an effortless experience for users.&rdquo;
              </div>
            </div>

            {/* Quick stats highlight */}
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 rounded-xl bg-[#111816] border border-[#1b2b25]">
                <div className="text-emerald-400 font-mono font-bold text-sm">Full-Stack</div>
                <div className="text-[11px] text-[#788e84]">End-to-End Capabilities</div>
              </div>
              <div className="p-3 rounded-xl bg-[#111816] border border-[#1b2b25]">
                <div className="text-emerald-400 font-mono font-bold text-sm">CodeNationz</div>
                <div className="text-[11px] text-[#788e84]">Enterprise Brand</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
