import { useState } from 'react';
import type { FormEvent } from 'react';
import { siteConfig } from '../../config/siteConfig';
import type { ContactFormData, FormErrors } from '../../types';
import confetti from 'canvas-confetti';
import { Mail, MessageSquare, Send, Phone, CheckCircle2, AlertTriangle, ShieldCheck, Copy, Check, ExternalLink } from 'lucide-react';
import { GithubIcon, FacebookIcon } from '../common/Icons';

export const ContactSection = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    projectType: 'Business Website',
    budget: 'Flexible / To Be Discussed',
    message: '',
    honeypot: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{ refId: string; date: string; deliveredViaBackend: boolean } | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const projectTypes = [
    'Business Website',
    'E-Commerce Platform (1688 / Local)',
    'Custom Web Application',
    'Admin Dashboard & CRUD System',
    'Database Design & Optimization',
    'Web Development Training',
    'Other Inquiries'
  ];

  const budgetRanges = [
    'Flexible / To Be Discussed',
    'Under ₦150,000',
    '₦150,000 - ₦350,000',
    '₦350,000 - ₦750,000',
    '₦750,000+',
    'International / USD Budget'
  ];

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full name or company name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please describe your project or inquiry.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    // Bot detection
    if (formData.honeypot) {
      newErrors.message = 'Spam submission detected.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildMailtoUrl = (refId: string) => {
    const subject = encodeURIComponent(`[${refId}] Project Inquiry: ${formData.projectType}`);
    const body = encodeURIComponent(
      `Reference: ${refId}\nName: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\nBudget: ${formData.budget}\n\nMessage:\n${formData.message}`
    );
    return `mailto:${siteConfig.contactInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    const refId = 'CNZ-' + Math.floor(100000 + Math.random() * 900000);
    const endpoint = siteConfig.contactInfo.formEndpoint?.trim();

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            refId,
            name: formData.name,
            email: formData.email,
            projectType: formData.projectType,
            budget: formData.budget,
            message: formData.message,
          }),
        });

        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }

        setIsSubmitting(false);
        setSubmittedData({
          refId,
          date: new Date().toLocaleString(),
          deliveredViaBackend: true,
        });

        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#22C55E', '#173F35', '#A3ADA7'],
          });
        } catch {
          // Fallback gracefully
        }
      } catch {
        setIsSubmitting(false);
        setSubmitError(
          'Could not deliver via the configured form endpoint. Please send directly via Email or WhatsApp below.'
        );
      }
      return;
    }

    // No backend endpoint configured: open user's email client and show honest send options
    window.location.href = buildMailtoUrl(refId);
    setIsSubmitting(false);
    setSubmittedData({
      refId,
      date: new Date().toLocaleString(),
      deliveredViaBackend: false,
    });
  };

  const handleCopySummary = () => {
    const text = `Project Inquiry to CodeNationz Enterprise
Reference: ${submittedData?.refId}
From: ${formData.name} (${formData.email})
Project Type: ${formData.projectType}
Budget: ${formData.budget}
Message: ${formData.message}`;

    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      projectType: 'Business Website',
      budget: 'Flexible / To Be Discussed',
      message: '',
      honeypot: ''
    });
    setSubmittedData(null);
    setErrors({});
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[500px] bg-emerald-950/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14231e] border border-[#1f372d] text-xs font-mono text-emerald-400">
            <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            <span>START A CONVERSATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5F7F5] tracking-tight">
            Have an Idea? Let&apos;s Build It.
          </h2>
          <p className="text-base sm:text-lg text-[#A3ADA7] leading-relaxed">
            Whether you need a business website, an e-commerce platform, or a custom web application, I would love to hear about your project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Channels & Config Information */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Cards */}
            <div className="rounded-2xl bg-[#111816] border border-[#1c2c26] p-6 space-y-5 shadow-xl">
              <h3 className="text-base font-bold text-[#F5F7F5] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Direct Communication Channels
              </h3>

              <div className="space-y-3 text-xs">
                {/* WhatsApp */}
                <a
                  href={siteConfig.contactInfo.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#0e1614] border border-[#192b24] hover:border-emerald-500/40 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#173F35] flex items-center justify-center text-emerald-300">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[#F5F7F5] font-semibold block text-xs">WhatsApp</span>
                      <span className="text-[#7e948a] text-[11px] font-mono">{siteConfig.contactInfo.whatsapp}</span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[#556960] group-hover:text-emerald-400 transition-colors" />
                </a>

                {/* Email */}
                <a
                  href={`mailto:${siteConfig.contactInfo.email}?subject=Project%20Inquiry%20via%20CodeNationz`}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#0e1614] border border-[#192b24] hover:border-emerald-500/40 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#173F35] flex items-center justify-center text-emerald-300">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[#F5F7F5] font-semibold block text-xs">Direct Email</span>
                      <span className="text-[#7e948a] text-[11px] font-mono">{siteConfig.contactInfo.email}</span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[#556960] group-hover:text-emerald-400 transition-colors" />
                </a>

                {/* GitHub */}
                <a
                  href={siteConfig.contactInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#0e1614] border border-[#192b24] hover:border-emerald-500/40 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#173F35] flex items-center justify-center text-emerald-300">
                      <GithubIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[#F5F7F5] font-semibold block text-xs">GitHub Profile</span>
                      <span className="text-[#7e948a] text-[11px] font-mono">{siteConfig.contactInfo.githubUrl.replace('https://', '')}</span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[#556960] group-hover:text-emerald-400 transition-colors" />
                </a>

                {/* Facebook */}
                <a
                  href={siteConfig.contactInfo.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#0e1614] border border-[#192b24] hover:border-emerald-500/40 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#173F35] flex items-center justify-center text-emerald-300">
                      <FacebookIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[#F5F7F5] font-semibold block text-xs">Facebook Page</span>
                      <span className="text-[#7e948a] text-[11px] font-mono">{siteConfig.contactInfo.facebookUrl.replace('https://', '')}</span>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[#556960] group-hover:text-emerald-400 transition-colors" />
                </a>
              </div>
            </div>

            {/* Config & Security Card */}
            {/* <div className="rounded-2xl bg-[#0e1614] border border-[#1a2c25] p-5 text-xs text-[#7d9388] space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Configuration & Deployment Note</span>
              </div>
              <p>
                Placeholders are currently set for WhatsApp, Email, GitHub, and Facebook. You can easily customize them in{' '}
                <code className="text-emerald-300 font-mono">src/config/siteConfig.ts</code>.
              </p>
            </div> */} 

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#111816] border border-[#1c2c26] p-6 sm:p-8 shadow-2xl relative">
              
              {submittedData ? (
                /* Verified Success State */
                <div className="py-8 space-y-6 text-center animate-fadeIn">
                  <div className="w-16 h-16 rounded-2xl bg-[#173F35] border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-950/60">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-[#F5F7F5]">
                      {submittedData.deliveredViaBackend
                        ? 'Inquiry Delivered Successfully!'
                        : 'Ready to Send Your Inquiry'}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A3ADA7] max-w-md mx-auto">
                      {submittedData.deliveredViaBackend ? (
                        <>
                          Thank you, <strong className="text-emerald-300">{formData.name}</strong>. Your message has been delivered to CodeNationz Enterprise.
                        </>
                      ) : (
                        <>
                          Your email app should open with this inquiry pre-filled. If it didn&apos;t open, click <strong className="text-emerald-300">Send via Email</strong> or <strong className="text-emerald-300">Send via WhatsApp</strong> below to deliver it.
                        </>
                      )}
                    </p>
                  </div>

                  {/* Submission Receipt Card */}
                  <div className="text-left bg-[#0c1412] border border-[#1c3027] rounded-xl p-4 space-y-2 text-xs font-mono">
                    <div className="flex items-center justify-between text-emerald-400 font-bold border-b border-[#182822] pb-2">
                      <span>INQUIRY RECEIPT</span>
                      <span>{submittedData.refId}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-[#899f94] pt-1">
                      <div>Email: <span className="text-[#F5F7F5]">{formData.email}</span></div>
                      <div>Type: <span className="text-[#F5F7F5]">{formData.projectType}</span></div>
                      <div>Budget: <span className="text-[#F5F7F5]">{formData.budget}</span></div>
                      <div>Date: <span className="text-[#F5F7F5]">{submittedData.date}</span></div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    {!submittedData.deliveredViaBackend && (
                      <a
                        href={buildMailtoUrl(submittedData.refId)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#173F35] hover:bg-[#1E5044] text-emerald-300 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send via Email</span>
                      </a>
                    )}

                    <button
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#173F35] hover:bg-[#1E5044] text-emerald-300 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {copiedSummary ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      <span>{copiedSummary ? 'Copied to Clipboard' : 'Copy Inquiry Summary'}</span>
                    </button>

                    <a
                      href={`${siteConfig.contactInfo.whatsappUrl}&text=${encodeURIComponent(
                        `Hello CodeNationz, I just submitted an inquiry (${submittedData.refId}) regarding ${formData.projectType}. My email is ${formData.email}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Forward to WhatsApp</span>
                    </a>

                    <button
                      onClick={handleReset}
                      className="px-4 py-2.5 rounded-lg bg-[#14201c] hover:bg-[#1a2b25] text-[#A3ADA7] text-xs font-medium transition-colors cursor-pointer"
                    >
                      Submit Another Message
                    </button>
                  </div>
                </div>
              ) : (
                /* Contact Form */
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  
                  {/* Honeypot Spam Trap */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="hp_field">Do not fill this</label>
                    <input
                      id="hp_field"
                      type="text"
                      name="hp_field"
                      value={formData.honeypot}
                      onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-medium text-[#F5F7F5] flex items-center justify-between">
                        <span>Your Name / Company <span className="text-emerald-400">*</span></span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="e.g. Samuel Adekunle"
                        className={`w-full bg-[#0c1412] border rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7F5] focus:outline-none transition-colors ${
                          errors.name ? 'border-red-500/80 focus:border-red-500' : 'border-[#1e3229] focus:border-emerald-500'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-red-400 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-medium text-[#F5F7F5] flex items-center justify-between">
                        <span>Email Address <span className="text-emerald-400">*</span></span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="e.g. samuel@example.com"
                        className={`w-full bg-[#0c1412] border rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7F5] focus:outline-none transition-colors ${
                          errors.email ? 'border-red-500/80 focus:border-red-500' : 'border-[#1e3229] focus:border-emerald-500'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-red-400 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Type & Budget Range */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Project Type */}
                    <div className="space-y-1.5">
                      <label htmlFor="projectType" className="text-xs font-medium text-[#F5F7F5]">
                        Project Type
                      </label>
                      <select
                        id="projectType"
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full bg-[#0c1412] border border-[#1e3229] rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7F5] focus:outline-none focus:border-emerald-500"
                      >
                        {projectTypes.map((pt) => (
                          <option key={pt} value={pt} className="bg-[#111816] text-[#F5F7F5]">
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget Range (Optional) */}
                    <div className="space-y-1.5">
                      <label htmlFor="budget" className="text-xs font-medium text-[#F5F7F5]">
                        Budget Range <span className="text-[#647970] font-normal">(Optional)</span>
                      </label>
                      <select
                        id="budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-[#0c1412] border border-[#1e3229] rounded-xl px-3.5 py-2.5 text-xs text-[#F5F7F5] focus:outline-none focus:border-emerald-500"
                      >
                        {budgetRanges.map((b) => (
                          <option key={b} value={b} className="bg-[#111816] text-[#F5F7F5]">
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-medium text-[#F5F7F5] flex items-center justify-between">
                      <span>Project Details / Message <span className="text-emerald-400">*</span></span>
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell me about your business, the features you need, timeline, or any specific requirements..."
                      className={`w-full bg-[#0c1412] border rounded-xl p-3.5 text-xs text-[#F5F7F5] focus:outline-none transition-colors ${
                        errors.message ? 'border-red-500/80 focus:border-red-500' : 'border-[#1e3229] focus:border-emerald-500'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-red-400 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Error */}
                  {submitError && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-300 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/10 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                          <span>Validating & Recording Submission...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Project Inquiry</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Security reassurance */}
                  <div className="flex items-center justify-center gap-2 text-[11px] text-[#5e736a] pt-1 text-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Client-side validated • Honeypot spam protected • No fake data submissions</span>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
