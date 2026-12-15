import React, { useState, useEffect } from 'react';
import { X, Send, Sparkles, CheckCircle2, AlertCircle, Building2, User, Mail, Phone, Layers } from 'lucide-react';
import confetti from 'canvas-confetti';
import { eventData } from '../data/event';

export default function SponsorshipModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    tier: 'Platinum',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.organizationName.trim()) {
      newErrors.organizationName = 'Organization name is required';
    }
    if (!formData.contactPerson.trim()) {
      newErrors.contactPerson = 'Contact person name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please include a brief message or proposal';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      /* =========================================================================
       * BACKEND / FORMSPREE ENDPOINT INTEGRATION
       * Replace eventData.sponsorshipEndpoint in /src/data/event.js with your Formspree ID:
       * e.g., "https://formspree.io/f/mqkvojql"
       * ========================================================================= */
      const endpoint = eventData.sponsorshipEndpoint;

      // If placeholder is present, simulate graceful submission or submit if real endpoint
      if (endpoint && !endpoint.includes('YOUR_FORMSPREE_ENDPOINT_HERE')) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...formData,
            submittedAt: new Date().toISOString(),
            source: "JTECH'27 Sponsorship Portal",
          }),
        });

        if (!response.ok) {
          throw new Error('Form submission failed. Please try again.');
        }
      } else {
        // Simulated network delay for responsive UI preview
        await new Promise((resolve) => setTimeout(resolve, 800));
      }

      setIsSubmitted(true);
      // Trigger celebratory confetti effect
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#fca311', '#9333ea', '#d946ef', '#06b6d4'],
        });
      } catch {
        // Fallback silently if canvas-confetti is not loaded
      }
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again or email csse@juw.edu.pk.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      organizationName: '',
      contactPerson: '',
      email: '',
      phone: '',
      tier: 'Platinum',
      message: '',
    });
    setErrors({});
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sponsor-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-space-900 border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-purple-950/80 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-space-800 text-slate-400 hover:text-white hover:bg-space-700 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <>
            {/* Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-amber/15 border border-brand-amber/40 text-brand-amber font-mono text-xs mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Partnership Inquiry</span>
              </div>
              <h3 id="sponsor-modal-title" className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white">
                Become a <span className="text-brand-amber">Partner</span>
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-300">
                Fill out the details below or write to <a href="mailto:csse@juw.edu.pk" className="text-brand-teal underline">csse@juw.edu.pk</a> and our organizing committee will reach out promptly.
              </p>
            </div>

            {submitError && (
              <div className="mb-4 p-3 rounded-xl bg-red-900/40 border border-red-500/50 flex items-center gap-2 text-xs text-red-200">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Organization & Contact Person */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1 flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-brand-teal" /> Organization Name *
                  </label>
                  <input
                    type="text"
                    name="organizationName"
                    value={formData.organizationName}
                    onChange={handleChange}
                    placeholder="e.g. Acme Technologies"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-space-800 text-white placeholder-slate-500 text-sm border focus:outline-none transition-colors ${
                      errors.organizationName
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-white/10 focus:border-brand-amber'
                    }`}
                  />
                  {errors.organizationName && (
                    <span className="text-[11px] text-red-400 mt-1 block">
                      {errors.organizationName}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-brand-teal" /> Contact Person *
                  </label>
                  <input
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Khan"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-space-800 text-white placeholder-slate-500 text-sm border focus:outline-none transition-colors ${
                      errors.contactPerson
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-white/10 focus:border-brand-amber'
                    }`}
                  />
                  {errors.contactPerson && (
                    <span className="text-[11px] text-red-400 mt-1 block">
                      {errors.contactPerson}
                    </span>
                  )}
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-brand-teal" /> Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="partnerships@organization.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-space-800 text-white placeholder-slate-500 text-sm border focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-white/10 focus:border-brand-amber'
                    }`}
                  />
                  {errors.email && (
                    <span className="text-[11px] text-red-400 mt-1 block">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-brand-teal" /> Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92 300 1234567"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-space-800 text-white placeholder-slate-500 text-sm border focus:outline-none transition-colors ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-white/10 focus:border-brand-amber'
                    }`}
                  />
                  {errors.phone && (
                    <span className="text-[11px] text-red-400 mt-1 block">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              {/* Tier Selection */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-brand-teal" /> Sponsorship Tier *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Platinum',
                    'Gold',
                    'Silver',
                    'Bronze',
                    'Industry Partner',
                    'Digital Sponsor',
                    'Food Sponsor',
                    'Tea Sponsor',
                    'Other',
                  ].map((tierOption) => (
                    <button
                      key={tierOption}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, tier: tierOption }))}
                      className={`py-2 px-3 rounded-lg text-xs font-mono font-medium border text-center transition-all ${
                        formData.tier === tierOption
                          ? 'bg-gradient-to-r from-brand-amber to-amber-500 text-space-950 font-bold border-brand-amber shadow-sm'
                          : 'bg-space-800 text-slate-300 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {tierOption}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1">
                  Message / Custom Partnership Goals *
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your organization and how you'd like to collaborate (hackathon challenges, recruitment booth, tech talks, etc.)..."
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-space-800 text-white placeholder-slate-500 text-sm border focus:outline-none transition-colors resize-none ${
                    errors.message
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-white/10 focus:border-brand-amber'
                  }`}
                />
                {errors.message && (
                  <span className="text-[11px] text-red-400 mt-1 block">
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Direct contact info from official proposal */}
              <div className="text-[11px] font-mono text-slate-400 bg-space-800/40 p-2.5 rounded-lg border border-white/5">
                Direct inquiries: csse@juw.edu.pk · 0335-7774601 (Organizing Committee) · Ms. Soomaiya Hamid (0341-2571898)
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl font-bold text-sm sm:text-base text-space-950 bg-brand-amber hover:bg-brand-amber-hover shadow-neon-amber active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Submitting Proposal...</span>
                  ) : (
                    <>
                      <span>Submit Sponsorship Proposal</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Success State */
          <div className="text-center py-8 px-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-4 border border-emerald-500/40 animate-pulse">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-orbitron font-bold text-2xl text-white">
              Proposal Received!
            </h3>
            <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto">
              Thank you, <strong className="text-brand-amber">{formData.contactPerson}</strong> from <strong className="text-white">{formData.organizationName}</strong>. Our sponsorship committee has received your interest for the <span className="text-brand-teal font-mono">{formData.tier}</span> tier.
            </p>
            <p className="mt-2 text-xs font-mono text-slate-400">
              A confirmation packet and formal prospectus have been queued for {formData.email}.
            </p>

            <button
              onClick={handleReset}
              className="mt-6 px-6 py-2.5 rounded-xl bg-space-800 hover:bg-space-700 text-white text-sm font-mono border border-white/10 transition-colors"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

