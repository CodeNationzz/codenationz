import { ExternalLink, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { Project } from '../../types';
import { EcommerceMockup } from './mockups/EcommerceMockup';
import { CaseTrackingMockup } from './mockups/CaseTrackingMockup';
import { BusinessDashboardMockup } from './mockups/BusinessDashboardMockup';
import { GithubIcon } from '../common/Icons';

interface ProjectCardProps {
  project: Project;
  onViewDetails: (project: Project) => void;
  featured?: boolean;
}

export const ProjectCard = ({ project, onViewDetails, featured = false }: ProjectCardProps) => {
  const renderMiniMockup = () => {
    switch (project.mockupType) {
      case 'ecommerce':
        return <EcommerceMockup />;
      case 'case-tracking':
        return <CaseTrackingMockup />;
      case 'business-dashboard':
        return <BusinessDashboardMockup />;
      default:
        return null;
    }
  };

  const renderStatus = () => {
    switch (project.statusType) {
      case 'in-dev':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-amber-500/10 text-amber-300 border border-amber-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
            In Development
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Completed System
          </span>
        );
      case 'capabilities':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#173F35] text-emerald-300 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Capabilities & Examples
          </span>
        );
    }
  };

  return (
    <div
      className={`group relative rounded-2xl bg-[#111816] border border-[#1b2b25] hover:border-emerald-500/40 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl ${
        featured ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Background ambient glow on hover */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      <div>
        {/* Top Preview/Mockup Container */}
        <div className="relative p-3 sm:p-5 bg-[#0b100e] border-b border-[#1b2b25] overflow-hidden">
          {/* Tag & Category Bar */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] uppercase tracking-wider font-mono text-emerald-400 font-semibold">
              {project.categoryLabel}
            </span>
            {renderStatus()}
          </div>

          {/* Interactive mockup preview container */}
          <div className="transform transition-transform duration-300 group-hover:scale-[1.01]">
            {renderMiniMockup()}
          </div>
        </div>

        {/* Content Info Container */}
        <div className="p-5 sm:p-6 space-y-4">
          <div>
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7F5] group-hover:text-emerald-300 transition-colors">
                {project.title}
              </h3>
            </div>
            <p className="text-xs font-mono text-emerald-400/90 mt-1">
              {project.subtitle}
            </p>
          </div>

          {project.context && (
            <div className="text-xs text-[#82968d] bg-[#14201c] p-2 rounded-lg border border-[#1f332c]">
              <strong className="text-emerald-300">Context: </strong>
              {project.context}
            </div>
          )}

          <p className="text-sm text-[#A3ADA7] leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {/* Key Feature Bullets preview */}
          <div className="space-y-1.5 pt-1">
            {project.features.slice(0, 3).map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-[#b0bcb6]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">{feat}</span>
              </div>
            ))}
          </div>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#15231e] text-[#8fa79c] border border-[#1d322a]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="p-5 sm:p-6 pt-0 border-t border-[#182621] mt-4 flex flex-wrap items-center justify-between gap-3 bg-[#0d1412]/50">
        <button
          onClick={() => onViewDetails(project)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#173F35] hover:bg-[#1f5246] text-emerald-300 text-xs font-semibold transition-all hover:gap-2.5 cursor-pointer"
        >
          <span>View Details & Specs</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-2">
          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-medium transition-colors cursor-pointer"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          ) : (
            <span
              title="Live demo link will be attached when deployed to production"
              className="px-2.5 py-1.5 rounded-lg bg-[#121c18] border border-[#1a2b25] text-[11px] text-[#5e7168] cursor-not-allowed"
            >
              Live Demo (Pending)
            </span>
          )}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#15211c] hover:bg-[#1c2c26] text-[#A3ADA7] hover:text-white text-xs font-medium transition-colors cursor-pointer"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <span
              title="Repository available upon request"
              className="px-2.5 py-1.5 rounded-lg bg-[#121c18] border border-[#1a2b25] text-[11px] text-[#5e7168] flex items-center gap-1 cursor-not-allowed"
            >
              <GithubIcon className="w-3.5 h-3.5 opacity-60" />
              <span>GitHub</span>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
