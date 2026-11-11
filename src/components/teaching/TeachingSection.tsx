import { siteConfig } from '../../config/siteConfig';
import { GraduationCap, BookOpen, ArrowRight, Sparkles } from 'lucide-react';

export const TeachingSection = () => {
  return (
    <section id="teaching" className="py-24 relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#173F35]/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14231e] border border-[#1f372d] text-xs font-mono text-emerald-400">
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
            <span>CODENATIONZ ACADEMY & MENTORSHIP</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7F5] tracking-tight">
            {siteConfig.teaching.heading}
          </h2>
          <p className="text-base sm:text-lg text-[#A3ADA7] leading-relaxed">
            {siteConfig.teaching.description}
          </p>
        </div>

        {/* Teaching Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {siteConfig.teaching.modules.map((mod) => (
            <div
              key={mod.number}
              className="p-6 rounded-2xl bg-[#111816] border border-[#1c2c26] hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-emerald-400 bg-[#173F35]/60 px-2.5 py-1 rounded border border-emerald-500/20">
                    MODULE {mod.number}
                  </span>
                  <BookOpen className="w-4 h-4 text-[#556960] group-hover:text-emerald-400 transition-colors" />
                </div>

                <h3 className="text-lg font-bold text-[#F5F7F5] group-hover:text-emerald-300 transition-colors mb-3">
                  {mod.title}
                </h3>

                <ul className="space-y-2">
                  {mod.topics.map((topic, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-[#8ea298]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-3 border-t border-[#16231e] text-[11px] font-mono text-[#5f746b]">
                Hands-on coding exercises included
              </div>
            </div>
          ))}
        </div>

        {/* Teaching Banner & Direct CTA to Contact */}
        <div className="rounded-2xl bg-gradient-to-r from-[#173F35] via-[#122b24] to-[#0e1614] border border-[#214a3e] p-8 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-emerald-300 text-xs font-mono font-semibold">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Mentorship by CodeNationz Enterprise</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F7F5]">
              Ready to Master Web Development Fundamentals?
            </h3>
            <p className="text-sm text-[#A3ADA7] max-w-xl">
              Learn practical skills from zero to building full-stack web applications with personalized guidance and real project code.
            </p>
          </div>

          <a
            href="#contact"
            className="px-7 py-3.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm whitespace-nowrap transition-all shadow-lg shadow-emerald-950/50 flex items-center gap-2 cursor-pointer"
          >
            <span>{siteConfig.teaching.ctaText}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
