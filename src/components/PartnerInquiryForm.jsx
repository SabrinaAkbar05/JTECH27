import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, FileText, Download, ExternalLink, Mail } from 'lucide-react';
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

export default function PartnerInquiryForm({ onClose, showCloseButton = false }) {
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
      newErrors.message = 'Please include a brief note about your sponsorship or partnership interest';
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
      `JTECH 2027 Sponsorship & Partnership Inquiry — ${formData.organizationName || 'Organization'}`
    );
    const body = encodeURIComponent(
      [
        `Organization: ${formData.organizationName}`,
        `Contact Person: ${formData.contactPerson}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone}`,
        `Selected Sponsorship / Partnership Option: ${formData.tier}`,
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
            source: 'JTECH 2027 Sponsor & Partner Form',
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
    if (onClose) onClose();
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-6 px-3">
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display font-bold text-xl text-white">
          Inquiry Prepared
        </h3>
        <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto">
          Thank you, <strong className="text-white">{formData.contactPerson}</strong> ({formData.organizationName}). Your sponsor / partner inquiry for <strong className="text-brand-amber">{formData.tier}</strong> has been prepared for the Department of Computer Science and Software Engineering.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={buildMailtoHref()}
            className="px-4 py-2.5 rounded-xl bg-brand-amber hover:bg-brand-amber-hover text-slate-950 text-xs font-bold inline-flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Email {eventData.contact.email}</span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 cursor-pointer"
          >
            {showCloseButton ? 'Close' : 'Submit Another Inquiry'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Attached Sponsorship & Partnership Proposal PDF */}
      <div className="mb-5 p-3.5 rounded-xl bg-white/[0.06] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand-amber text-slate-950 flex items-center justify-center flex-shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">
              Attached: JTECH 2027 Sponsorship &amp; Partnership Proposal (PDF)
            </p>
            <p className="text-[11px] text-slate-300">
              Official proposal for both sponsors and partners
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <a
            href={sponsorshipProposalPdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-medium inline-flex items-center gap-1"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Proposal</span>
          </a>
          <a
            href={sponsorshipProposalPdfUrl}
            download="JTECH2027-Sponsorship-Partnership-Proposal.pdf"
            className="px-3 py-1.5 rounded-lg bg-brand-amber hover:bg-brand-amber-hover text-slate-950 text-xs font-bold inline-flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </a>
        </div>
      </div>

      {submitError && (
        <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-400/40 flex items-center gap-2 text-xs text-red-200">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="org-name" className="block text-xs font-semibold text-slate-200 mb-1">
              Organization Name *
            </label>
            <input
              id="org-name"
              type="text"
              name="organizationName"
              value={formData.organizationName}
              onChange={handleChange}
              placeholder="Organization name"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.07] text-white placeholder-slate-400 text-sm border focus:outline-none transition-colors ${
                errors.organizationName
                  ? 'border-red-400 focus:border-red-400'
                  : 'border-white/15 focus:border-brand-amber'
              }`}
            />
            {errors.organizationName && (
              <span className="text-[11px] text-red-300 mt-1 block">
                {errors.organizationName}
              </span>
            )}
          </div>

          <div>
            <label htmlFor="contact-person" className="block text-xs font-semibold text-slate-200 mb-1">
              Contact Person *
            </label>
            <input
              id="contact-person"
              type="text"
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleChange}
              placeholder="Full name"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.07] text-white placeholder-slate-400 text-sm border focus:outline-none transition-colors ${
                errors.contactPerson
                  ? 'border-red-400 focus:border-red-400'
                  : 'border-white/15 focus:border-brand-amber'
              }`}
            />
            {errors.contactPerson && (
              <span className="text-[11px] text-red-300 mt-1 block">
                {errors.contactPerson}
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="sponsor-email" className="block text-xs font-semibold text-slate-200 mb-1">
              Official Email *
            </label>
            <input
              id="sponsor-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@organization.com"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.07] text-white placeholder-slate-400 text-sm border focus:outline-none transition-colors ${
                errors.email
                  ? 'border-red-400 focus:border-red-400'
                  : 'border-white/15 focus:border-brand-amber'
              }`}
            />
            {errors.email && (
              <span className="text-[11px] text-red-300 mt-1 block">
                {errors.email}
              </span>
            )}
          </div>

          <div>
            <label htmlFor="sponsor-phone" className="block text-xs font-semibold text-slate-200 mb-1">
              Phone / WhatsApp *
            </label>
            <input
              id="sponsor-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+92 3XX XXXXXXX"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.07] text-white placeholder-slate-400 text-sm border focus:outline-none transition-colors ${
                errors.phone
                  ? 'border-red-400 focus:border-red-400'
                  : 'border-white/15 focus:border-brand-amber'
              }`}
            />
            {errors.phone && (
              <span className="text-[11px] text-red-300 mt-1 block">
                {errors.phone}
              </span>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="sponsor-tier" className="block text-xs font-semibold text-slate-200 mb-1">
            Sponsorship / Partnership Option *
          </label>
          <select
            id="sponsor-tier"
            name="tier"
            value={formData.tier}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#1a0a29] text-white text-sm border border-white/15 focus:outline-none focus:border-brand-amber"
          >
            {TIER_OPTIONS.map((option) => (
              <option key={option} value={option} className="bg-[#1a0a29] text-white">
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sponsor-message" className="block text-xs font-semibold text-slate-200 mb-1">
            Sponsorship / Partnership Details *
          </label>
          <textarea
            id="sponsor-message"
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleChange}
            placeholder="Share how your organization would like to sponsor or partner with JTECH 2027..."
            className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.07] text-white placeholder-slate-400 text-sm border focus:outline-none transition-colors resize-none ${
              errors.message
                ? 'border-red-400 focus:border-red-400'
                : 'border-white/15 focus:border-brand-amber'
            }`}
          />
          {errors.message && (
            <span className="text-[11px] text-red-300 mt-1 block">
              {errors.message}
            </span>
          )}
        </div>

        <div className="text-xs text-slate-300 bg-white/[0.05] p-3 rounded-xl border border-white/10">
          <p>
            <strong className="text-white">Organizing Committee:</strong> {eventData.contact.email} · {eventData.contact.phone}
          </p>
          <p className="mt-0.5">
            <strong className="text-white">Contact Person:</strong> {eventData.contact.coordinatorName} ({eventData.contact.coordinatorPhone})
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 rounded-xl font-bold text-sm text-slate-950 bg-brand-amber hover:bg-brand-amber-hover transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
        >
          <span>{isSubmitting ? 'Submitting...' : 'Submit Sponsor / Partner Inquiry'}</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
