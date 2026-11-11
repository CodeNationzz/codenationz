import { useState } from 'react';
import { siteConfig } from '../../config/siteConfig';
import { GitBranch, CheckCircle2, Compass, Calendar, Palette, Code, CheckSquare, Rocket } from 'lucide-react';

export const ProcessSection = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Compass className="w-5 h-5 text-emerald-400" />;
      case 1:
        return <Calendar className="w-5 h-5 text-emerald-400" />;
      case 2:
        return <Palette className="w-5 h-5 text-emerald-400" />;
      case 3:
        return <Code className="w-5 h-5 text-emerald-400" />;
      case 4:
        return <CheckSquare className="w-5 h-5 text-emerald-400" />;
      case 5:
        return <Rocket className="w-5 h-5 text-emerald-400" />;
      default:
        return <GitBranch className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="process" className="py-24 bg-[#0e1412] relative border-t border-[#182621]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14231e] border border-[#1f372d] text-xs font-mono text-emerald-400">
            <GitBranch className="w-3.5 h-3.5 text-emerald-400" />
            <span>STRUCTURED METHODOLOGY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7F5] tracking-tight">
            My Development Process
          </h2>
          <p className="text-base text-[#A3ADA7]">
            How I transform project goals into reliable, secure, and production-ready web software.
          </p>
        </div>

        {/* Process Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {siteConfig.process.map((step, idx) => (
            <div
              key={step.step}
              onClick={() => setActiveStep(idx)}
              className={`rounded-2xl p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between border ${
                activeStep === idx
                  ? 'bg-[#13201b] border-emerald-500/50 shadow-xl shadow-emerald-950/40 ring-1 ring-emerald-500/20'
                  : 'bg-[#111816] border-[#1c2c26] hover:border-emerald-500/30'
              }`}
            >
              <div>
                {/* Step indicator header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-[#173F35] border border-[#224e41]">
                    {getStepIcon(idx)}
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-400 bg-[#15241e] px-2.5 py-1 rounded border border-[#1e362c]">
                    STEP {step.step}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#F5F7F5] mb-2">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#8fa298] leading-relaxed mb-5">
                  {step.description}
                </p>

                {/* Deliverables List */}
                <div className="space-y-2 pt-2 border-t border-[#182621]">
                  <span className="text-[11px] font-mono text-emerald-400/90 font-medium block">
                    Key Deliverables:
                  </span>
                  {step.deliverables.map((del, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-xs text-[#b0beba]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-[#182621] text-[11px] font-mono text-[#5b7067] flex items-center justify-between">
                <span>Phase 0{idx + 1} of 06</span>
                <span className="text-emerald-400 font-semibold">{activeStep === idx ? 'Inspecting' : 'Click to inspect'}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
