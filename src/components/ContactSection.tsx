import {FormEvent, useState} from 'react';
import {motion} from 'motion/react';
import {
  Clock,
  Edit3,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
  RotateCcw,
} from 'lucide-react';
import {
  DEFAULT_CONTACT_PLACEHOLDERS,
  RestaurantContactInfo,
} from '../data/restaurantData';

interface ContactSectionProps {
  contactInfo: RestaurantContactInfo;
  onUpdateContact: (next: RestaurantContactInfo) => void;
  onResetContact: () => void;
}

function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  return (
    !trimmed ||
    trimmed.startsWith('[') ||
    trimmed.includes('placeholder') ||
    trimmed.includes('Placeholder')
  );
}

function formatTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}

export function ContactSection({
  contactInfo,
  onUpdateContact,
  onResetContact,
}: ContactSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState<RestaurantContactInfo>(contactInfo);
  const [notice, setNotice] = useState<string | null>(null);

  const handleOpenEditor = () => {
    setDraft(contactInfo);
    setIsEditing(true);
    setNotice(null);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onUpdateContact(draft);
    setIsEditing(false);
    setNotice('Restaurant contact details updated.');
  };

  const handleReset = () => {
    onResetContact();
    setDraft(DEFAULT_CONTACT_PLACEHOLDERS);
    setIsEditing(false);
    setNotice('Restored default placeholder fields.');
  };

  const hasValidPhone =
    !isPlaceholderValue(contactInfo.phone) &&
    contactInfo.phone.replace(/\D/g, '').length >= 6;
  const hasValidEmail =
    !isPlaceholderValue(contactInfo.email) && contactInfo.email.includes('@');
  const hasValidMaps = Boolean(contactInfo.googleMapsUrl.trim());
  const hasValidInstagram = Boolean(contactInfo.instagramUrl.trim());

  const handlePlaceholderAction = (fieldLabel: string) => {
    setNotice(
      `${fieldLabel} is currently a placeholder. Select "Edit Details" to enter the restaurant's actual information.`,
    );
    setDraft(contactInfo);
    setIsEditing(true);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#063138]">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{opacity: 1, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.05}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-sm tracking-wide text-[#cbd5e1] mb-3">
              Visit &amp; Connect
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#f8f6ef] mb-4">
              Come Experience Sukumvit
            </h2>
            <p className="text-base sm:text-lg text-[#94a3b8] leading-relaxed">
              We’d love to welcome you. Come hungry, leave happy.
            </p>
          </div>

          <button
            type="button"
            onClick={isEditing ? () => setIsEditing(false) : handleOpenEditor}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm border border-[#cbd5e1]/40 text-[#f8f6ef] hover:border-[#cbd5e1] hover:bg-[#063138] transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cbd5e1]"
          >
            <Edit3 className="w-4 h-4 text-[#cbd5e1]" />
            <span>{isEditing ? 'Close Editor' : 'Edit Details'}</span>
          </button>
        </motion.div>

        {notice && (
          <div
            role="status"
            className="mb-8 px-5 py-3.5 bg-[#063138] border border-[#cbd5e1]/35 text-sm text-[#f8f6ef] flex items-center justify-between gap-4"
          >
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-xs text-[#cbd5e1] hover:text-[#f8f6ef] cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Contact Details or Inline Editor */}
          <div className="lg:col-span-6 bg-[#063138] border border-[#cbd5e1]/20 p-8 sm:p-10 flex flex-col justify-between">
            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#cbd5e1]/20 pb-4">
                  <h3 className="font-serif text-2xl text-[#f8f6ef]">
                    Update Restaurant Information
                  </h3>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 text-xs text-[#94a3b8] hover:text-[#f8f6ef] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Placeholders</span>
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="contact-address"
                    className="block text-xs text-[#cbd5e1] mb-1.5"
                  >
                    Restaurant Address
                  </label>
                  <input
                    id="contact-address"
                    type="text"
                    value={draft.address}
                    onChange={(e) =>
                      setDraft({...draft, address: e.target.value})
                    }
                    className="w-full px-3.5 py-2.5 bg-[#063138] border border-[#cbd5e1]/30 text-sm text-[#f8f6ef] focus:outline-none focus:border-[#cbd5e1]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs text-[#cbd5e1] mb-1.5"
                    >
                      Contact Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="text"
                      value={draft.phone}
                      onChange={(e) =>
                        setDraft({...draft, phone: e.target.value})
                      }
                      className="w-full px-3.5 py-2.5 bg-[#063138] border border-[#cbd5e1]/30 text-sm text-[#f8f6ef] focus:outline-none focus:border-[#cbd5e1]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs text-[#cbd5e1] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={draft.email}
                      onChange={(e) =>
                        setDraft({...draft, email: e.target.value})
                      }
                      className="w-full px-3.5 py-2.5 bg-[#063138] border border-[#cbd5e1]/30 text-sm text-[#f8f6ef] focus:outline-none focus:border-[#cbd5e1]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-hours"
                    className="block text-xs text-[#cbd5e1] mb-1.5"
                  >
                    Opening Hours
                  </label>
                  <input
                    id="contact-hours"
                    type="text"
                    value={draft.openingHours}
                    onChange={(e) =>
                      setDraft({...draft, openingHours: e.target.value})
                    }
                    className="w-full px-3.5 py-2.5 bg-[#063138] border border-[#cbd5e1]/30 text-sm text-[#f8f6ef] focus:outline-none focus:border-[#cbd5e1]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-maps"
                    className="block text-xs text-[#cbd5e1] mb-1.5"
                  >
                    Google Maps URL
                  </label>
                  <input
                    id="contact-maps"
                    type="url"
                    placeholder="https://maps.google.com/?q=..."
                    value={draft.googleMapsUrl}
                    onChange={(e) =>
                      setDraft({...draft, googleMapsUrl: e.target.value})
                    }
                    className="w-full px-3.5 py-2.5 bg-[#063138] border border-[#cbd5e1]/30 text-sm text-[#f8f6ef] placeholder:text-[#94a3b8]/45 focus:outline-none focus:border-[#cbd5e1]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-ig-handle"
                      className="block text-xs text-[#cbd5e1] mb-1.5"
                    >
                      Instagram Handle
                    </label>
                    <input
                      id="contact-ig-handle"
                      type="text"
                      value={draft.instagramHandle}
                      onChange={(e) =>
                        setDraft({...draft, instagramHandle: e.target.value})
                      }
                      className="w-full px-3.5 py-2.5 bg-[#063138] border border-[#cbd5e1]/30 text-sm text-[#f8f6ef] focus:outline-none focus:border-[#cbd5e1]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-ig-url"
                      className="block text-xs text-[#cbd5e1] mb-1.5"
                    >
                      Instagram Profile URL
                    </label>
                    <input
                      id="contact-ig-url"
                      type="url"
                      placeholder="https://instagram.com/..."
                      value={draft.instagramUrl}
                      onChange={(e) =>
                        setDraft({...draft, instagramUrl: e.target.value})
                      }
                      className="w-full px-3.5 py-2.5 bg-[#063138] border border-[#cbd5e1]/30 text-sm text-[#f8f6ef] placeholder:text-[#94a3b8]/45 focus:outline-none focus:border-[#cbd5e1]"
                    />
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium bg-[#cbd5e1] text-[#063138] hover:bg-[#94a3b8] transition-colors cursor-pointer"
                  >
                    Save Details
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-5 py-3 text-sm border border-[#cbd5e1]/35 text-[#f8f6ef] hover:border-[#cbd5e1] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="divide-y divide-[#cbd5e1]/15">
                  <div className="pb-5 flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-[#cbd5e1] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-[#cbd5e1] mb-1">Address</p>
                      <p className="text-base text-[#f8f6ef] leading-relaxed">
                        {contactInfo.address}
                      </p>
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Phone className="w-5 h-5 text-[#cbd5e1] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-[#cbd5e1] mb-1">Phone</p>
                      {hasValidPhone ? (
                        <a
                          href={formatTelHref(contactInfo.phone)}
                          className="text-base text-[#f8f6ef] hover:text-[#cbd5e1] transition-colors tabular-nums"
                        >
                          {contactInfo.phone}
                        </a>
                      ) : (
                        <p className="text-base text-[#f8f6ef] tabular-nums">
                          {contactInfo.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Mail className="w-5 h-5 text-[#cbd5e1] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-[#cbd5e1] mb-1">Email</p>
                      {hasValidEmail ? (
                        <a
                          href={`mailto:${contactInfo.email}`}
                          className="text-base text-[#f8f6ef] hover:text-[#cbd5e1] transition-colors"
                        >
                          {contactInfo.email}
                        </a>
                      ) : (
                        <p className="text-base text-[#f8f6ef]">
                          {contactInfo.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="py-5 flex items-start gap-4">
                    <Clock className="w-5 h-5 text-[#cbd5e1] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-[#cbd5e1] mb-1">
                        Opening Hours
                      </p>
                      <p className="text-base text-[#f8f6ef] tabular-nums">
                        {contactInfo.openingHours}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 flex items-start gap-4">
                    <Instagram className="w-5 h-5 text-[#cbd5e1] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs text-[#cbd5e1] mb-1">Instagram</p>
                      {hasValidInstagram ? (
                        <a
                          href={contactInfo.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base text-[#f8f6ef] hover:text-[#cbd5e1] transition-colors"
                        >
                          {contactInfo.instagramHandle}
                        </a>
                      ) : (
                        <p className="text-base text-[#f8f6ef]">
                          {contactInfo.instagramHandle}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-8 mt-6 border-t border-[#cbd5e1]/20 flex flex-wrap gap-3">
                  {hasValidMaps ? (
                    <a
                      href={contactInfo.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#cbd5e1] text-[#063138] hover:bg-[#94a3b8] transition-colors whitespace-nowrap"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Get Directions</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        handlePlaceholderAction('Google Maps location')
                      }
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#cbd5e1] text-[#063138] hover:bg-[#94a3b8] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>Get Directions</span>
                    </button>
                  )}

                  {hasValidPhone ? (
                    <a
                      href={formatTelHref(contactInfo.phone)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#cbd5e1]/55 text-[#f8f6ef] hover:border-[#cbd5e1] hover:bg-[#063138] transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-[#cbd5e1]" />
                      <span>Call Now</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        handlePlaceholderAction('Contact phone number')
                      }
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#cbd5e1]/55 text-[#f8f6ef] hover:border-[#cbd5e1] hover:bg-[#063138] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Phone className="w-4 h-4 text-[#cbd5e1]" />
                      <span>Call Now</span>
                    </button>
                  )}

                  {hasValidInstagram ? (
                    <a
                      href={contactInfo.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#cbd5e1]/55 text-[#f8f6ef] hover:border-[#cbd5e1] hover:bg-[#063138] transition-colors whitespace-nowrap"
                    >
                      <Instagram className="w-4 h-4 text-[#cbd5e1]" />
                      <span>Instagram</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePlaceholderAction('Instagram URL')}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#cbd5e1]/55 text-[#f8f6ef] hover:border-[#cbd5e1] hover:bg-[#063138] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Instagram className="w-4 h-4 text-[#cbd5e1]" />
                      <span>Instagram</span>
                    </button>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Right Column: Google Maps Location Frame */}
          <div className="lg:col-span-6 bg-[#063138] border border-[#cbd5e1]/20 flex flex-col overflow-hidden min-h-[380px]">
            {!isPlaceholderValue(contactInfo.address) ? (
              <div className="flex-1 flex flex-col">
                <iframe
                  title="Sukumvit Thai Restaurant Google Map"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(contactInfo.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full flex-1 min-h-[340px] border-0 grayscale-[20%] contrast-[1.05]"
                />
                <div className="px-6 py-4 bg-[#063138] border-t border-[#cbd5e1]/20 flex items-center justify-between gap-4">
                  <span className="text-sm text-[#94a3b8] truncate">
                    {contactInfo.address}
                  </span>
                  {hasValidMaps && (
                    <a
                      href={contactInfo.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#cbd5e1] hover:text-[#f8f6ef] whitespace-nowrap shrink-0"
                    >
                      Open in Maps
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 p-8 sm:p-12 flex flex-col items-center justify-center text-center bg-[#063138] relative">
                {/* Architectural grid backdrop */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(175,168,140,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(175,168,140,0.22) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                  }}
                />
                <div className="relative z-10 max-w-sm">
                  <div className="w-14 h-14 mx-auto mb-5 border border-[#cbd5e1]/40 bg-[#0a4147] flex items-center justify-center text-[#cbd5e1]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#f8f6ef] mb-2">
                    Google Maps Location Placeholder
                  </h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed mb-6">
                    Enter the restaurant’s street address or Google Maps link
                    using “Edit Details” to display the live interactive map
                    location in Bangladesh.
                  </p>
                  <button
                    type="button"
                    onClick={handleOpenEditor}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-[#cbd5e1] text-[#f8f6ef] hover:bg-[#cbd5e1] hover:text-[#063138] transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                    <span>Add Restaurant Location</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
