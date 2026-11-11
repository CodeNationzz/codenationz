import { useState } from 'react';
import { siteConfig } from '../../config/siteConfig';
import type { Project } from '../../types';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { Code2, Sparkles } from 'lucide-react';

export const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'ecommerce', label: 'E-Commerce' },
    { id: 'information-system', label: 'Information Systems' },
    { id: 'business-solutions', label: 'Business Solutions' }
  ];

  const filteredProjects = activeCategory === 'all'
    ? siteConfig.projects
    : siteConfig.projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-emerald-950/20 via-[#173F35]/15 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14231e] border border-[#1f372d] text-xs font-mono text-emerald-400">
              <Code2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>PORTFOLIO & ARCHITECTURE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7F5] tracking-tight">
              Selected Works
            </h2>
            <p className="text-base text-[#A3ADA7]">
              A collection of projects focused on functionality, user experience, and solving real-world problems.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-[#111816] border border-[#1b2b25]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#173F35] text-emerald-300 shadow-sm'
                    : 'text-[#8da096] hover:text-[#F5F7F5] hover:bg-[#15231e]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewDetails={(p) => setSelectedProject(p)}
              featured={index === 0 && activeCategory === 'all'}
            />
          ))}
        </div>

        {/* Bottom architecture credibility note */}
        <div className="mt-14 p-6 rounded-2xl bg-[#111816] border border-[#1d2f28] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#173F35] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#F5F7F5]">Tailored Development for Your Business Needs</h4>
              <p className="text-xs text-[#8ca095]">
                Need a custom e-commerce solution, internal database workflow, or specialized web application?
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-xl bg-[#173F35] hover:bg-[#1E5044] text-emerald-300 text-xs font-semibold whitespace-nowrap transition-colors"
          >
            Discuss a Custom Project
          </a>
        </div>
      </div>

      {/* Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
