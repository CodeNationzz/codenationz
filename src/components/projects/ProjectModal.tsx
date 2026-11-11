import { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { Project } from '../../types';
import { EcommerceMockup } from './mockups/EcommerceMockup';
import { CaseTrackingMockup } from './mockups/CaseTrackingMockup';
import { BusinessDashboardMockup } from './mockups/BusinessDashboardMockup';
import { GithubIcon } from '../common/Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const renderMockup = () => {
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

  const getStatusBadge = () => {
    switch (project.statusType) {
      case 'in-dev':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/30">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            In Development
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            Completed System
          </span>
        );
      case 'capabilities':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-600/10 text-emerald-300 border border-emerald-600/30">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            Production Capabilities & Architecture
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#0e1614] border border-[#1e342b] rounded-2xl shadow-2xl p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-[#15231e] text-[#A3ADA7] hover:text-white hover:bg-[#1f362e] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Section */}
        <div className="space-y-3 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-wider text-emerald-400 font-mono font-medium">
              {project.categoryLabel}
            </span>
            <span className="text-[#3a4d45]">•</span>
            {getStatusBadge()}
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F7F5] tracking-tight">
            {project.title}
          </h2>

          <p className="text-sm font-medium text-emerald-300/90 font-mono">
            {project.subtitle}
          </p>

          {project.context && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#14231e] border border-[#213a30] text-xs text-[#A3ADA7]">
              <span className="text-emerald-400 font-medium">Context:</span>
              <span>{project.context}</span>
            </div>
          )}
        </div>

        {/* Interactive Mockup Component */}
        <div className="my-6">
          <div className="text-xs font-mono text-[#7e968c] mb-2 flex items-center justify-between">
            <span>LIVE INTERACTIVE ARCHITECTURE PREVIEW</span>
            <span className="text-emerald-400">Click tabs and records to inspect</span>
          </div>
          {renderMockup()}
        </div>

        {/* Detailed Description */}
        <div className="space-y-6 text-[#A3ADA7]">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F5F7F5] mb-2 flex items-center gap-2">
              <span className="w-1.5 h-3.5 bg-emerald-400 rounded-full inline-block"></span>
              Project Overview
            </h3>
            <p className="text-sm leading-relaxed text-[#c0cac4]">
              {project.description}
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.highlights.map((h, i) => (
              <div key={i} className="p-3 rounded-xl bg-[#121c18] border border-[#1b2f28]">
                <span className="text-xs text-[#788e84] block">{h.label}</span>
                <span className="text-xs font-semibold text-[#F5F7F5] mt-0.5 block">{h.value}</span>
              </div>
            ))}
          </div>

          {/* Key Features */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#F5F7F5] mb-3 flex items-center gap-2">
              <span className="w-1.5 h-3.5 bg-emerald-400 rounded-full inline-block"></span>
              Key Features & System Objectives
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#111c18] border border-[#1a2d25]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-[#d0d9d4]">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Notes */}
          {project.architectureNotes && (
            <div className="p-4 rounded-xl bg-[#121c18] border border-[#1c3027] space-y-2">
              <h4 className="text-xs font-semibold text-emerald-300 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Technical Architecture & Implementation Details
              </h4>
              <ul className="space-y-1.5">
                {project.architectureNotes.map((note, idx) => (
                  <li key={idx} className="text-xs text-[#A3ADA7] flex items-start gap-2">
                    <span className="text-emerald-400">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies Stack */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F7F5] mb-2.5">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-mono font-medium bg-[#14231e] text-emerald-300 border border-[#20362e]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Actions */}
          <div className="pt-4 border-t border-[#1a2e26] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-[#6e8278]">
              {project.status === 'In Development' ? (
                <span className="italic">This project is currently in active development. Source code and deployment will be updated upon completion.</span>
              ) : (
                <span>Demonstration of practical full-stack capabilities built by CodeNationz Enterprise.</span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="px-3 py-2 rounded-lg bg-[#14231e] border border-[#1e342b] text-xs text-[#6e8278] cursor-not-allowed">
                  Live Demo (Upon Deployment)
                </span>
              )}

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-[#172722] hover:bg-[#20362f] text-[#F5F7F5] font-medium text-xs flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Repository</span>
                </a>
              ) : (
                <span className="px-3 py-2 rounded-lg bg-[#14231e] border border-[#1e342b] text-xs text-[#6e8278] flex items-center gap-1.5 cursor-not-allowed">
                  <GithubIcon className="w-3.5 h-3.5 opacity-60" />
                  <span>Repo on Request</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
