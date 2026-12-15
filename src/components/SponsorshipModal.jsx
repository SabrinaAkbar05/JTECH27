import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, AlertCircle, FileText, Download, ExternalLink, Mail } from 'lucide-react';
import { eventData } from '../data/event';
import { sponsorshipProposalPdfUrl } from '../data/sponsors';

const TIER_OPTIONS = [
  'Platinum Sponsorship (PKR 300,000)',
  'Gold Sponsorship (PKR 200,000)',
  'Silver Sponsorship (PKR 150,000)',
  'Bronze Sponsorship (PKR 100,000)',
  'Industry Partner',
  'Digital Sponsorship',
  'Food Sponsorship',
  'Tea Sponsorship',
  'Other',
];

export default function SponsorshipModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    organizationName: '',
    contactPerson: '',
    email: '',
    phone: '',
    tier: TIER_OPTIONS[0],
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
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
      newErrors.message = 'Please include a brief note about your partnership interest';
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

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `JTECH’26 Partnership Inquiry — ${formData.organizationName || 'Organization'}`
    );
    const body = encodeURIComponent(
      [
        `Organization: ${formData.organizationName}`,
        `Contact Person: ${formData.contactPerson}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone}`,
        `Selected Package: ${formData.tier}`,
        '',
        'Message:',
        formData.message,
      ].join('\n')
    );
    return `mailto:${eventData.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const endpoint = eventData.sponsorshipEndpoint;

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
            source: 'JTECH’26 Sponsorship Form',
          }),
        });

        if (!response.ok) {
          throw new Error('Submission could not be completed. Please email csse@juw.edu.pk directly.');
        }
      } else {
        window.location.href = buildMailtoHref();
      }

      setIsSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit right now. Please email csse@juw.edu.pk.');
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
      tier: TIER_OPTIONS[0],
      message: '',
    });
    setErrors({});
    setSubmitError('');
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sponsor-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!isSubmitted ? (
          <>
            {/* Header */}
            <div className="mb-5 pr-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-plum">
                {eventData.displayDate}
              </p>
              <h3 id="sponsor-modal-title" className="font-display font-bold text-2xl text-slate-900 mt-1">
                Sponsorship &amp; Partnership Form
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Department of Computer Science and Software Engineering ·{' '}
                <a href={`mailto:${eventData.contact.email}`} className="text-brand-plum font-medium underline">
                  {eventData.contact.email}
                </a>
              </p>
            </div>

            {/* Attached Sponsorship Proposal PDF */}
            <div className="mb-5 p-3.5 rounded-xl bg-[#fdf8fb] border border-brand-plum/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-brand-plum text-white flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900">
                    Attached: JTECH Sponsorship Proposal (PDF)
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Official sponsorship tiers, benefits, and contact details
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={sponsorshipProposalPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-medium inline-flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View</span>
                </a>
                <a
                  href={sponsorshipProposalPdfUrl}
                  download="JTECH-Sponsorship-Proposal.pdf"
                  className="px-3 py-1.5 rounded-lg bg-brand-plum hover:bg-brand-plum-dark text-white text-xs font-semibold inline-flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
              </div>
            </div>

            {submitError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="org-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    Organization Name *
                  </label>
                  <input
                    id="org-name"
                    type="text"
                    name="organizationName"
                    value={formData.organizationName}
                    onChange={handleChange}
                    placeholder="Organization name"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-sm border focus:outline-none transition-colors ${
                      errors.organizationName
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-slate-300 focus:border-brand-plum'
                    }`}
                  />
                  {errors.organizationName && (
                    <span className="text-[11px] text-red-600 mt-1 block">
                      {errors.organizationName}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-person" className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Person *
                  </label>
                  <input
                    id="contact-person"
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    placeholder="Full name"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-sm border focus:outline-none transition-colors ${
                      errors.contactPerson
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-slate-300 focus:border-brand-plum'
                    }`}
                  />
                  {errors.contactPerson && (
                    <span className="text-[11px] text-red-600 mt-1 block">
                      {errors.contactPerson}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sponsor-email" className="block text-xs font-semibold text-slate-700 mb-1">
                    Official Email *
                  </label>
                  <input
                    id="sponsor-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@organization.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-sm border focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-slate-300 focus:border-brand-plum'
                    }`}
                  />
                  {errors.email && (
                    <span className="text-[11px] text-red-600 mt-1 block">
                      {errors.email}
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="sponsor-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="sponsor-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92 3XX XXXXXXX"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-sm border focus:outline-none transition-colors ${
                      errors.phone
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-slate-300 focus:border-brand-plum'
                    }`}
                  />
                  {errors.phone && (
                    <span className="text-[11px] text-red-600 mt-1 block">
                      {errors.phone}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="sponsor-tier" className="block text-xs font-semibold text-slate-700 mb-1">
                  Sponsorship Package *
                </label>
                <select
                  id="sponsor-tier"
                  name="tier"
                  value={formData.tier}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-sm border border-slate-300 focus:outline-none focus:border-brand-plum"
                >
                  {TIER_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sponsor-message" className="block text-xs font-semibold text-slate-700 mb-1">
                  Partnership Details / Message *
                </label>
                <textarea
                  id="sponsor-message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share how your organization would like to collaborate (sponsorship tier, booth, recruitment, or speaker session)..."
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-sm border focus:outline-none transition-colors resize-none ${
                    errors.message
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-slate-300 focus:border-brand-plum'
                  }`}
                />
                {errors.message && (
                  <span className="text-[11px] text-red-600 mt-1 block">
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Contact Info from Official Proposal */}
              <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <p>
                  <strong>Organizing Committee:</strong> {eventData.contact.email} · {eventData.contact.phone}
                </p>
                <p className="mt-0.5">
                  <strong>Contact Person:</strong> {eventData.contact.coordinatorName} ({eventData.contact.coordinatorPhone})
                </p>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-3 rounded-xl font-semibold text-sm text-white bg-brand-plum hover:bg-brand-plum-dark transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Partnership Inquiry'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-6 px-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-xl text-slate-900">
              Inquiry Prepared
            </h3>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              Thank you, <strong>{formData.contactPerson}</strong> ({formData.organizationName}). Your inquiry for <strong>{formData.tier}</strong> has been prepared for the Department of Computer Science and Software Engineering.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildMailtoHref()}
                className="px-4 py-2.5 rounded-xl bg-brand-plum hover:bg-brand-plum-dark text-white text-xs font-semibold inline-flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Email {eventData.contact.email}</span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
