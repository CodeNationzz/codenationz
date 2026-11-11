import { useState } from 'react';
import { siteConfig } from '../../config/siteConfig';
import { Layout, Server, Wrench, Terminal, ShieldCheck, Cpu } from 'lucide-react';

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'frontend':
        return <Layout className="w-5 h-5 text-emerald-400" />;
      case 'backend':
        return <Server className="w-5 h-5 text-emerald-400" />;
      case 'tools':
        return <Wrench className="w-5 h-5 text-emerald-400" />;
      default:
        return <Cpu className="w-5 h-5 text-emerald-400" />;
    }
  };

  const displayedCategories = activeCategory === 'all'
    ? siteConfig.skills
    : siteConfig.skills.filter(cat => cat.id === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14231e] border border-[#1f372d] text-xs font-mono text-emerald-400">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>EXPERTISE & TOOLING</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7F5] tracking-tight">
              Technical Skills
            </h2>
            <p className="text-base text-[#A3ADA7]">
              A comprehensive view of the technologies, architectures, and tools I use to build scalable web applications.
            </p>
          </div>

          {/* Category Filter Controls */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#111816] border border-[#1b2b25]">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[#173F35] text-emerald-300 font-semibold'
                  : 'text-[#8da096] hover:text-[#F5F7F5]'
              }`}
            >
              All Disciplines
            </button>
            {siteConfig.skills.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#173F35] text-emerald-300 font-semibold'
                    : 'text-[#8da096] hover:text-[#F5F7F5]'
                }`}
              >
                {cat.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Stack */}
        <div className="space-y-12">
          {displayedCategories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl bg-[#111816] border border-[#1c2c26] p-6 sm:p-8 shadow-xl"
            >
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#1b2b25] mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#173F35] border border-[#234b3f]">
                    {getCategoryIcon(cat.id)}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7F5]">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-[#8ca095] mt-0.5">
                      {cat.description}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-emerald-400 bg-[#14231e] px-3 py-1 rounded-full self-start sm:self-auto border border-[#1e342b]">
                  {cat.skills.length} Core Competencies
                </span>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-4 rounded-xl bg-[#0e1513] border border-[#182822] hover:border-emerald-500/30 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h4 className="text-sm font-bold text-[#F5F7F5] group-hover:text-emerald-300 transition-colors">
                          {skill.name}
                        </h4>
                        {skill.featured && (
                          <span className="text-[10px] font-mono text-emerald-400 bg-[#173F35]/70 px-2 py-0.5 rounded border border-emerald-500/20">
                            Core
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#8fa298] leading-relaxed mb-3">
                        {skill.levelDescription}
                      </p>
                    </div>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#16231e]">
                      {skill.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#14201c] text-[#7d9388]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Professional Assurance Banner */}
        <div className="mt-12 p-4 rounded-xl bg-[#0e1614] border border-[#1b2b25] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7e948a]">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Honest, capability-driven stack without fabricated percentage bars or arbitrary ratings.</span>
          </span>
          <span className="font-mono text-emerald-400/90 whitespace-nowrap">
            PHP 8+ • MySQL Relational Schemas • Vanilla ES6+
          </span>
        </div>

      </div>
    </section>
  );
};
