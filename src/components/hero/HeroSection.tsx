import { siteConfig } from '../../config/siteConfig';
import { TerminalCard } from './TerminalCard';
import { ArrowDown, ArrowRight, Sparkles, Code2, ShieldCheck } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col justify-center pt-28 pb-16 overflow-hidden">
      {/* Background Decorative Grid and Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#173F35_1px,transparent_1px)] [background-size:32px_32px] opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-48 w-96 h-96 bg-[#173F35]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Bio & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Small Introductory Label */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111c18] border border-[#1d332a] text-xs font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-semibold">{siteConfig.brand.heroLabel}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#F5F7F5] tracking-tight leading-[1.12]">
              I Build Digital Experiences{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-200">
                That Work.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#A3ADA7] max-w-2xl leading-relaxed">
              {siteConfig.brand.heroSupportingText}
            </p>

            {/* Value Propositions / Key Attributes */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#8fa79c] pt-1">
              <span className="flex items-center gap-1.5 bg-[#121c18] px-3 py-1.5 rounded-lg border border-[#1b2b25]">
                <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                Frontend & Backend Architecture
              </span>
              <span className="flex items-center gap-1.5 bg-[#121c18] px-3 py-1.5 rounded-lg border border-[#1b2b25]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Secure Relational Databases
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm transition-all transform hover:-translate-y-0.5 shadow-lg shadow-emerald-500/10 cursor-pointer"
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#14231e] hover:bg-[#1b2f28] text-[#F5F7F5] border border-[#233d32] font-semibold text-sm transition-all cursor-pointer"
              >
                <span>Let&apos;s Work Together</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-4 border-t border-[#172721] flex items-center gap-6 text-xs text-[#788e84]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Active CodeNationz Enterprise</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Web Development Mentorship</span>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Image Placeholder & Developer Visual */}
          <div className="lg:col-span-5 flex flex-col items-center gap-6">
            
            {/* Professional Profile Image Placeholder Card */}
            <div className="w-full max-w-md rounded-2xl bg-[#111917] border border-[#1d3129] p-4 shadow-xl relative overflow-hidden group">
              <div className="flex items-center justify-between mb-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="font-mono text-emerald-300 text-[11px] font-semibold">CODENATIONZ ARCHITECT</span>
                </div>
                <span className="text-[10px] text-[#697d74] font-mono">ID: CNZ-DEV</span>
              </div>

              {/* Profile Avatar / Photo Container */}
              <div className="relative aspect-video sm:aspect-[16/10] rounded-xl bg-gradient-to-b from-[#173F35]/50 to-[#0c1412] border border-[#20362e] flex flex-col items-center justify-center overflow-hidden">
                {siteConfig.brand.profileImage ? (
                  <img
                    src={siteConfig.brand.profileImage}
                    alt={`${siteConfig.brand.name} — ${siteConfig.brand.title}`}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[radial-gradient(#22C55E_0.75px,transparent_0.75px)] [background-size:16px_16px] opacity-20 pointer-events-none" />
                    
                    {/* Developer Avatar Silhouette & Brand Monogram */}
                    <div className="relative z-10 flex flex-col items-center text-center p-4">
                      <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#173F35] to-[#24584a] border-2 border-emerald-500/50 flex items-center justify-center text-emerald-300 font-extrabold text-2xl shadow-xl shadow-emerald-950/60 mb-2">
                        CN
                      </div>
                      <h3 className="text-base font-bold text-[#F5F7F5]">CodeNationz Enterprise</h3>
                      <p className="text-xs font-mono text-emerald-400">Full-Stack Web Developer & Founder</p>
                      <p className="text-[11px] text-[#8fa298] mt-1 max-w-xs">
                        PHP • MySQL • JavaScript • Responsive Web Architecture
                      </p>
                    </div>

                    {/* Helpful Swap Tooltip Note */}
                    <div className="absolute bottom-2 inset-x-2 bg-[#090f0d]/90 backdrop-blur-sm border border-[#1d3128] rounded-md px-2 py-1 text-center text-[10px] text-[#71887e]">
                      <span>Photo placeholder • Easily replace with your portrait in </span>
                      <code className="text-emerald-400 font-mono">siteConfig.ts</code>
                    </div>
                  </>
                )}
              </div>

              {/* Status pill under portrait */}
              <div className="mt-3 flex items-center justify-between text-xs text-[#899d93] px-1">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Practical Web Solutions</span>
                </span>
                <span className="font-mono text-emerald-400 text-[11px]">Nigeria</span>
              </div>
            </div>

            {/* Interactive Terminal Card */}
            <div className="w-full max-w-md">
              <TerminalCard />
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 flex flex-col items-center justify-center text-[#667a71] hover:text-emerald-400 transition-colors">
          <a href="#about" aria-label="Scroll to About Me section" className="flex flex-col items-center gap-1 cursor-pointer">
            <span className="text-[11px] font-mono uppercase tracking-widest">Scroll to explore</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
