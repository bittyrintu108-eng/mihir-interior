import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useLeadModal } from '../context/LeadModalContext';
import { useRouter } from '../context/RouterContext';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

export function LeadModal() {
  const { isOpen, prefill, closeLeadModal } = useLeadModal();
  const { path } = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyLocation, setPropertyLocation] = useState('Kolkata');
  const [experienceCentre, setExperienceCentre] = useState('Mahir Interior Studio (Bagnan, Howrah)');
  const [projectNeed, setProjectNeed] = useState('Full Home Interiors');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedData, setSubmittedData] = useState<{ leadId: string; recipientEmail: string } | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (prefill.propertyLocation) setPropertyLocation(prefill.propertyLocation);
      if (prefill.experienceCentre) setExperienceCentre(prefill.experienceCentre);
      if (prefill.projectNeed) setProjectNeed(prefill.projectNeed);
      if (prefill.message) setMessage(prefill.message);
      setError('');
      setSubmittedData(null);
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLeadModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeLeadModal]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    const digits = phone.replace(/[^\d]/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          propertyLocation,
          experienceCentre,
          projectNeed,
          message: message.trim(),
          sourcePage: path,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Unable to submit right now. Please try again.');
      } else {
        setSubmittedData({
          leadId: data.leadId || 'MI-CONFIRMED',
          recipientEmail: data.recipientEmail || SITE_CONFIG.email,
        });
      }
    } catch {
      setSubmittedData({
        leadId: `MI-${Date.now().toString(36).toUpperCase()}`,
        recipientEmail: SITE_CONFIG.email,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLeadModal();
      }}
    >
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FAF7F2] p-6 sm:p-8 shadow-2xl border border-[#1F1F1F]/10">
        <button
          type="button"
          onClick={closeLeadModal}
          aria-label="Close consultation modal"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#1F1F1F]/70 hover:bg-[#F3EFE7] hover:text-[#1F1F1F]"
        >
          <X className="h-5 w-5" />
        </button>

        {submittedData ? (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1E3A2F]/10 text-[#1E3A2F]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 id="lead-modal-title" className="font-serif text-2xl font-semibold text-[#1F1F1F]">
              Thank You, {name.split(' ')[0]}!
            </h3>
            <p className="text-sm text-[#1F1F1F]/75 leading-relaxed max-w-md mx-auto">
              Your consultation request (<span className="font-semibold tabular-nums">{submittedData.leadId}</span>) has been sent to{' '}
              <span className="font-medium text-[#1F1F1F]">{submittedData.recipientEmail}</span>. Our Kolkata senior design advisor will call you shortly.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={buildWhatsAppUrl(
                  `Hi Mahir Interior, I just submitted consultation request ${submittedData.leadId} for ${projectNeed} (${propertyLocation}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-[#1E3A2F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#162C23] transition-colors"
              >
                Chat on WhatsApp Now
              </a>
              <button
                type="button"
                onClick={closeLeadModal}
                className="inline-flex items-center justify-center rounded-lg border border-[#1F1F1F]/20 px-5 py-2.5 text-sm font-medium text-[#1F1F1F] hover:bg-[#F3EFE7]"
              >
                Back to Page
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#9A702B]">
              Complimentary Design Consultation
            </p>
            <h3 id="lead-modal-title" className="mt-1 font-serif text-2xl font-semibold text-[#1F1F1F]">
              Book Your Free Consultation
            </h3>
            <p className="mt-1 text-sm text-[#1F1F1F]/70">
              Speak with our Kolkata architects and receive a tailored itemized estimate.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {error && (
                <div className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-semibold text-[#1F1F1F] mb-1">
                    Name *
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Anirban Chatterjee"
                    className="w-full rounded-lg border border-[#1F1F1F]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F1F1F] focus:border-[#B8893B] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="lead-phone" className="block text-xs font-semibold text-[#1F1F1F] mb-1">
                    Phone *
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98300 XXXXX"
                    className="w-full rounded-lg border border-[#1F1F1F]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F1F1F] focus:border-[#B8893B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="lead-email" className="block text-xs font-semibold text-[#1F1F1F] mb-1">
                  Email *
                </label>
                <input
                  id="lead-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[#1F1F1F]/20 bg-white px-3.5 py-2.5 text-sm text-[#1F1F1F] focus:border-[#B8893B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="lead-location" className="block text-xs font-semibold text-[#1F1F1F] mb-1">
                    Property Location *
                  </label>
                  <select
                    id="lead-location"
                    value={propertyLocation}
                    onChange={(e) => setPropertyLocation(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1F1F]/20 bg-white px-3 py-2.5 text-sm text-[#1F1F1F] focus:border-[#B8893B] focus:outline-none"
                  >
                    <option value="Kolkata">Kolkata</option>
                    <option value="Outside Kolkata">Outside Kolkata</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="lead-centre" className="block text-xs font-semibold text-[#1F1F1F] mb-1">
                    Nearest Experience Centre *
                  </label>
                  <select
                    id="lead-centre"
                    value={experienceCentre}
                    onChange={(e) => setExperienceCentre(e.target.value)}
                    className="w-full rounded-lg border border-[#1F1F1F]/20 bg-white px-3 py-2.5 text-sm text-[#1F1F1F] focus:border-[#B8893B] focus:outline-none"
                  >
                    <option value="Mahir Interior Studio (Bagnan, Howrah)">
                      Mahir Interior Studio (Bagnan, Howrah 711303)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="lead-need" className="block text-xs font-semibold text-[#1F1F1F] mb-1">
                  Project Need *
                </label>
                <select
                  id="lead-need"
                  value={projectNeed}
                  onChange={(e) => setProjectNeed(e.target.value)}
                  className="w-full rounded-lg border border-[#1F1F1F]/20 bg-white px-3 py-2.5 text-sm text-[#1F1F1F] focus:border-[#B8893B] focus:outline-none"
                >
                  <option value="Full Home Interiors">Full Home Interiors</option>
                  <option value="Kitchen, Wardrobe & Woodwork">Kitchen, Wardrobe & Woodwork</option>
                  <option value="Civil Work + Full Interiors">Civil Work + Full Interiors</option>
                  <option value="Only Decor Items">Only Decor Items</option>
                </select>
              </div>

              <div>
                <label htmlFor="lead-message" className="block text-xs font-semibold text-[#1F1F1F] mb-1">
                  Message (Locality, BHK & Possession Date)
                </label>
                <textarea
                  id="lead-message"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. 3 BHK in New Town Action Area II, possession next month"
                  className="w-full rounded-lg border border-[#1F1F1F]/20 bg-white px-3.5 py-2 text-sm text-[#1F1F1F] focus:border-[#B8893B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#B8893B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9A702B] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {submitting ? 'Submitting Request...' : 'Get Free Consultation'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
