import { siteConfig } from '../../config/siteConfig';
import { Globe, ShoppingCart, Layers, LayoutDashboard, Database, RefreshCw, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';

export const ServicesSection = () => {
  const getServiceIcon = (id: number) => {
    switch (id) {
      case 1:
        return <Globe className="w-6 h-6 text-emerald-400" />;
      case 2:
        return <ShoppingCart className="w-6 h-6 text-emerald-400" />;
      case 3:
        return <Layers className="w-6 h-6 text-emerald-400" />;
      case 4:
        return <LayoutDashboard className="w-6 h-6 text-emerald-400" />;
      case 5:
        return <Database className="w-6 h-6 text-emerald-400" />;
      case 6:
        return <RefreshCw className="w-6 h-6 text-emerald-400" />;
      case 7:
        return <GraduationCap className="w-6 h-6 text-emerald-400" />;
      default:
        return <Globe className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#0e1412] relative border-t border-[#182621]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14231e] border border-[#1f372d] text-xs font-mono text-emerald-400">
            <span>OFFERINGS & CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7F5] tracking-tight">
            What I Can Build for You
          </h2>
          <p className="text-base text-[#A3ADA7]">
            Practical, performance-focused web solutions engineered to address business bottlenecks and drive online growth.
          </p>
        </div>

        {/* Services Grid (7 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service) => (
            <div
              key={service.id}
              className={`rounded-2xl bg-[#111816] border border-[#1c2c26] p-6 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group shadow-lg ${
                service.id === 7 ? 'md:col-span-2 lg:col-span-1 border-emerald-500/30 bg-gradient-to-b from-[#111a17] to-[#0e1412]' : ''
              }`}
            >
              <div>
                {/* Icon & Badge Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#173F35] border border-[#234b3f] flex items-center justify-center group-hover:scale-105 transition-transform">
                    {getServiceIcon(service.id)}
                  </div>
                  {service.badge ? (
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-medium">
                      {service.badge}
                    </span>
                  ) : (
                    <span className="font-mono text-xs text-[#556960]">
                      0{service.id}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-[#F5F7F5] group-hover:text-emerald-300 transition-colors mb-2">
                  {service.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#8fa298] leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features Bullets */}
                <div className="space-y-1.5 mb-6">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-[#b2bfb9]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link to Contact */}
              <div className="pt-4 border-t border-[#182621]">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 group-hover:translate-x-1 transition-all"
                >
                  <span>Request this service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
