import { siteConfig } from '../../config/siteConfig';
import { ArrowUp, Mail, Phone, Code2 } from 'lucide-react';
import { GithubIcon, FacebookIcon } from '../common/Icons';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#090d0c] border-t border-[#172721] pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#15231e]">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#173F35] to-[#255f50] border border-emerald-500/30 flex items-center justify-center text-emerald-300 font-extrabold text-lg shadow-md">
                CN
              </div>
              <div>
                <span className="font-extrabold text-lg text-[#F5F7F5] tracking-tight block">
                  {siteConfig.brand.name}
                </span>
                <span className="text-[11px] font-mono text-emerald-400 -mt-0.5 tracking-wider block">
                  {siteConfig.brand.title}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#8fa298] max-w-sm leading-relaxed">
              &ldquo;{siteConfig.brand.tagline}&rdquo;
            </p>

            <div className="text-xs text-[#62776e]">
              Based in Nigeria • Developing scalable web solutions & mentoring developers worldwide.
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-[#A3ADA7]">
              <a href="#about" className="hover:text-emerald-300 transition-colors">About</a>
              <a href="#skills" className="hover:text-emerald-300 transition-colors">Technical Skills</a>
              <a href="#projects" className="hover:text-emerald-300 transition-colors">Featured Projects</a>
              <a href="#services" className="hover:text-emerald-300 transition-colors">Services</a>
              <a href="#teaching" className="hover:text-emerald-300 transition-colors">Teaching Academy</a>
              <a href="#process" className="hover:text-emerald-300 transition-colors">Development Process</a>
              <a href="#contact" className="hover:text-emerald-300 transition-colors">Contact Form</a>
            </div>
          </div>

          {/* Social Channels & Back-to-Top */}
          <div className="md:col-span-3 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                Connect
              </h4>
              <div className="flex items-center gap-2">
                <a
                  href={siteConfig.contactInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="p-2.5 rounded-xl bg-[#111917] border border-[#1a2c25] text-[#A3ADA7] hover:text-emerald-300 hover:border-emerald-500/40 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${siteConfig.contactInfo.email}`}
                  aria-label="Email"
                  className="p-2.5 rounded-xl bg-[#111917] border border-[#1a2c25] text-[#A3ADA7] hover:text-emerald-300 hover:border-emerald-500/40 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.contactInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-[#111917] border border-[#1a2c25] text-[#A3ADA7] hover:text-emerald-300 hover:border-emerald-500/40 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.contactInfo.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="p-2.5 rounded-xl bg-[#111917] border border-[#1a2c25] text-[#A3ADA7] hover:text-emerald-300 hover:border-emerald-500/40 transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111917] border border-[#1d2f28] hover:border-emerald-500/40 text-xs font-mono text-[#8fa298] hover:text-emerald-300 transition-colors cursor-pointer"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5e7369]">
          <p>
            &copy; {currentYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 font-mono text-[11px]">
            <span>Crafted with</span>
            <Code2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>PHP, MySQL & Modern Web Architecture</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
