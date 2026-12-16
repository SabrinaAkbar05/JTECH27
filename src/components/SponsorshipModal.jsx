import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { eventData } from '../data/event';
import PartnerInquiryForm from './PartnerInquiryForm';

export default function SponsorshipModal({ isOpen, onClose }) {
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

        <div className="mb-5 pr-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-plum">
            {eventData.displayDate}
          </p>
          <h3 id="sponsor-modal-title" className="font-display font-bold text-2xl text-slate-900 mt-1">
            Become a Sponsor / Partner
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            {eventData.presentedBy} ·{' '}
            <a href={`mailto:${eventData.contact.email}`} className="text-brand-plum font-medium underline">
              {eventData.contact.email}
            </a>
          </p>
        </div>

        <PartnerInquiryForm onClose={onClose} showCloseButton />
      </div>
    </div>
  );
}
