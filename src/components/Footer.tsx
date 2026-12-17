import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, PhoneCall, Mail } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SocialLinks } from './SocialLinks';

export const Footer: React.FC = () => {
  const {
    state: { company, beverages },
  } = useCms();

  return (
    <footer className="bg-[#081C07] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column with crisp white plate behind OGS logo */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <div className="rounded-xl bg-white px-3 py-1.5 shadow-sm">
                <img
                  src="/images/ogs-logo.png"
                  alt="Oyoma General Stores (U) Ltd Logo"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div>
                <div className="font-display text-lg font-extrabold text-white">
                  Oyoma General Stores
                </div>
                <div className="text-xs font-semibold text-[#EAB938]">
                  (U) Ltd · Parombo, Nebbi
                </div>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-white/75">
              West Nile&apos;s established beverage manufacturer and regional wholesale general
              merchandise company — producing quality alcoholic kombucha drinks from Parombo Town
              Council for Uganda and neighboring East Africa.
            </p>

            <div className="mt-5">
              <div className="mb-2 text-[11px] font-bold tracking-wider text-[#EAB938] uppercase">
                Follow Us
              </div>
              <SocialLinks variant="dark" compact />
            </div>

            <div className="mt-5 inline-flex items-center gap-3 rounded-lg border border-white/15 bg-[#0E310B] px-3.5 py-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-white p-1">
                <img
                  src="/images/unbs-logo.png"
                  alt="UNBS Official Logo"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div className="text-left">
                <div className="text-[11px] font-bold tracking-wide text-[#EAB938] uppercase">
                  UNBS Quality Certified
                </div>
                <div className="text-xs font-medium text-white/85">
                  Uganda National Bureau of Standards
                </div>
              </div>
            </div>
          </div>

          {/* Products Links */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-[#EAB938] uppercase">
              Featured Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {beverages.map((b) => (
                <li key={b.id}>
                  <Link
                    to={`/products?product=${b.id}`}
                    className="transition-colors hover:text-[#EAB938]"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="text-xs font-bold tracking-wider text-[#EAB938] uppercase">
              Website Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="transition-colors hover:text-[#EAB938]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-[#EAB938]">
                  Our Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#EAB938]">
                  About &amp; Quality
                </Link>
              </li>
              <li>
                <Link to="/branches" className="transition-colors hover:text-[#EAB938]">
                  Branches &amp; Road Map
                </Link>
              </li>
              <li>
                <Link
                  to="/careers"
                  className="font-semibold text-[#F4D271] transition-colors hover:text-[#EAB938]"
                >
                  Careers &amp; Internships
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#EAB938]">
                  Contact &amp; Wholesale
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="font-semibold text-white/90 transition-colors hover:text-[#EAB938]"
                >
                  Staff CMS Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Headquarters Contact */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="text-xs font-bold tracking-wider text-[#EAB938] uppercase">
              Headquarters
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB938]" />
                <span>
                  {company.hqAddress}
                  <br />
                  <span className="text-xs text-white/60">{company.postalAddress}</span>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB938]" />
                <div className="flex flex-col text-xs font-semibold">
                  {company.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, '')}`}
                      className="hover:text-[#EAB938]"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB938]" />
                <a
                  href={`mailto:${company.email}`}
                  className="break-all text-xs hover:text-[#EAB938]"
                >
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Mandatory 18+ Responsible Drinking Compliance Strip */}
      <div className="border-t border-white/10 bg-[#0E310B]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <span className="inline-flex items-center rounded bg-[#C21C22] px-2.5 py-1 text-xs font-extrabold tracking-wide text-white">
              18+
            </span>
            <span className="text-xs font-bold tracking-wide text-white uppercase">
              Product Not For Sale to Persons Under the Age of 18 Years · Drink Responsibly
            </span>
          </div>
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
