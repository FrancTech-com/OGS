import React, { useEffect, useState } from 'react';
import {
  PhoneCall,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SocialLinks } from './SocialLinks';

interface ContactSectionProps {
  preselectedProduct?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedProduct }) => {
  const {
    state: { company, beverages },
  } = useCms();
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [phone, setPhone] = useState('');
  const [town, setTown] = useState('Nebbi / Parombo');
  const [inquiryType, setInquiryType] = useState('Beverage Distributorship & Crates');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedProduct) {
      setInquiryType('Beverage Distributorship & Crates');
      setMessage(
        `Hello Oyoma General Stores Sales Team, I would like wholesale pricing and distributor terms for ${preselectedProduct}.`
      );
      setSubmitted(false);
    }
  }, [preselectedProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Hello Oyoma General Stores (U) Ltd,\n` +
        `Name: ${name || 'Prospective Partner'}\n` +
        `Business: ${business || 'N/A'}\n` +
        `Town/Region: ${town}\n` +
        `Inquiry: ${inquiryType}\n` +
        `Details: ${message || 'I would like to inquire about OGS wholesale supply.'}`
    );
    return `https://wa.me/${company.whatsappNumber}?text=${text}`;
  };

  return (
    <section id="contact" className="bg-[#F8F7F4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Official Headquarters & Direct Trade Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-wider text-[#1E5818] uppercase">
              Direct Sales &amp; Headquarters
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0E310B] sm:text-4xl">
              Stock Oyoma in Your Town
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#353D34]">
              Reach our Parombo headquarters directly for beverage distributorships, wholesale
              general merchandise orders, cross-border export supply, or corporate inquiries.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4 rounded-xl border border-[#E3DFD6] bg-white p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0E310B] text-[#EAB938]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold tracking-wide text-[#5E675C] uppercase">
                    Headquarters &amp; Plant
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#0E310B]">
                    {company.hqAddress}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#5E675C]">
                    {company.postalAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-[#E3DFD6] bg-white p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0E310B] text-[#EAB938]">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold tracking-wide text-[#5E675C] uppercase">
                    Direct Sales &amp; Inquiries
                  </div>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                    {company.phones.map((num) => (
                      <a
                        key={num}
                        href={`tel:${num.replace(/\s+/g, '')}`}
                        className="text-sm font-bold text-[#0E310B] underline-offset-4 hover:text-[#1E5818] hover:underline"
                      >
                        {num}
                      </a>
                    ))}
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#5E675C]">
                    <Clock className="h-3.5 w-3.5 text-[#A87914]" />
                    Monday – Saturday · 8:00 AM – 6:00 PM EAT
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-xl border border-[#E3DFD6] bg-white p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0E310B] text-[#EAB938]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold tracking-wide text-[#5E675C] uppercase">
                    Official Email
                  </div>
                  <a
                    href={`mailto:${company.email}`}
                    className="mt-1 block break-all text-sm font-bold text-[#0E310B] underline-offset-4 hover:text-[#1E5818] hover:underline"
                  >
                    {company.email}
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-[#E3DFD6] bg-white p-5">
                <div className="text-xs font-bold tracking-wide text-[#5E675C] uppercase">
                  Social Media · Official Pages
                </div>
                <p className="mt-1 mb-3 text-xs text-[#353D34]">
                  Follow Oyoma General Stores (U) Ltd for promotions, events, and new releases:
                </p>
                <SocialLinks variant="light" />
              </div>
            </div>
          </div>

          {/* Right: Wholesale & Distributorship Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E3DFD6] bg-white p-7 shadow-xs sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1EFE9] pb-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#0E310B]">
                    Wholesale &amp; Distributor Desk
                  </h3>
                  <p className="mt-1 text-xs text-[#5E675C]">
                    Request wholesale price lists, crate quantities, or regional depot contacts.
                  </p>
                </div>
                <span className="rounded bg-[#1E5818]/10 px-3 py-1 text-xs font-bold text-[#1E5818]">
                  Direct Response
                </span>
              </div>

              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1E5818]/15 text-[#1E5818]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h4 className="mt-4 font-display text-2xl font-bold text-[#0E310B]">
                    Inquiry Ready to Send
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#353D34]">
                    Thank you, <strong>{name}</strong>. Your inquiry for{' '}
                    <strong>{inquiryType}</strong> ({town}) is ready. Send it immediately to our
                    Parombo sales desk via WhatsApp or email:
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1E5818] px-6 py-3 text-xs font-bold text-white hover:bg-[#0E310B]"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={`mailto:${company.email}?subject=${encodeURIComponent(
                        `OGS Inquiry: ${inquiryType} (${town})`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nBusiness: ${business}\nPhone: ${phone}\nTown: ${town}\n\n${message}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#0E310B] px-6 py-3 text-xs font-bold text-[#0E310B] hover:bg-[#F1EFE9]"
                    >
                      <Mail className="h-4 w-4" />
                      Send via Email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 cursor-pointer text-xs font-semibold text-[#5E675C] underline underline-offset-4 hover:text-[#0E310B]"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]" htmlFor="ogs-name">
                        Your Full Name *
                      </label>
                      <input
                        id="ogs-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Okello David"
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#181C17] placeholder:text-[#5E675C]/60 focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-xs font-bold text-[#0E310B]"
                        htmlFor="ogs-business"
                      >
                        Company / Depot / Bar Name
                      </label>
                      <input
                        id="ogs-business"
                        type="text"
                        value={business}
                        onChange={(e) => setBusiness(e.target.value)}
                        placeholder="e.g., West Nile Drinks Depot"
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#181C17] placeholder:text-[#5E675C]/60 focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]" htmlFor="ogs-phone">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="ogs-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+256 7XX XXX XXX"
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#181C17] placeholder:text-[#5E675C]/60 focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]" htmlFor="ogs-town">
                        Town / Delivery Region
                      </label>
                      <select
                        id="ogs-town"
                        value={town}
                        onChange={(e) => setTown(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#181C17] focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      >
                        <option>Nebbi / Parombo</option>
                        <option>Paidha / Zombo / Goli</option>
                        <option>Pakwach / Panyimur / Dei</option>
                        <option>Arua City</option>
                        <option>Buliisa / Bweyale / Masindi</option>
                        <option>Fort Portal City</option>
                        <option>Soroti City / Eastern Uganda</option>
                        <option>Kampala / Central Uganda</option>
                        <option>DR Congo Cross-Border Trade</option>
                        <option>South Sudan Cross-Border Trade</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0E310B]" htmlFor="ogs-type">
                      Department / Inquiry Category
                    </label>
                    <select
                      id="ogs-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#181C17] focus:border-[#0E310B] focus:bg-white focus:outline-none"
                    >
                      <option>Beverage Distributorship &amp; Crates</option>
                      <option>Wholesale General Merchandise</option>
                      <option>Cross-Border Export (DR Congo / South Sudan)</option>
                      <option>Careers &amp; Industrial Internships</option>
                      <option>Corporate &amp; General Inquiries</option>
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[#5E675C]">
                      Quick-Add Brands to Inquiry
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {beverages.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() =>
                            setMessage((prev) =>
                              prev.includes(b.name)
                                ? prev
                                : prev
                                  ? `${prev}, ${b.name}`
                                  : `Interested in wholesale supply for: ${b.name}`
                            )
                          }
                          className="cursor-pointer rounded-md border border-[#D0C9BC] bg-[#F8F7F4] px-3 py-1 text-xs font-semibold text-[#0E310B] transition-colors hover:border-[#0E310B] hover:bg-[#0E310B] hover:text-white"
                        >
                          + {b.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#0E310B]" htmlFor="ogs-msg">
                      Order Details or Message *
                    </label>
                    <textarea
                      id="ogs-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify the brands, estimated crate volume, or general merchandise lines you want to stock..."
                      className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm text-[#181C17] placeholder:text-[#5E675C]/60 focus:border-[#0E310B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0E310B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1E5818]"
                    >
                      <Send className="h-4 w-4 text-[#EAB938]" />
                      Submit Wholesale Inquiry
                    </button>

                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#1E5818]/35 bg-[#1E5818]/10 px-5 py-3 text-xs font-bold text-[#1E5818] transition-colors hover:bg-[#1E5818] hover:text-white"
                    >
                      <MessageSquare className="h-4 w-4" />
                      Chat on WhatsApp
                    </a>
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
