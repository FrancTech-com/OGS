import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  MapPin,
  Megaphone,
  PhoneCall,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { UgandaCorridorMap } from '../components/UgandaCorridorMap';
import { useCms } from '../context/CmsContext';

export const HomePage: React.FC = () => {
  const {
    state: { beverages, branches, company, jobs, announcements },
  } = useCms();
  const [homeMapBranchId, setHomeMapBranchId] = useState('parombo');
  const featuredBeverages = beverages.slice(0, 3);
  const openJobs = jobs.filter((j) => j.isOpen !== false);
  const featuredJobs = (openJobs.filter((j) => j.featured).length
    ? openJobs.filter((j) => j.featured)
    : openJobs
  ).slice(0, 3);
  const activeAnnouncements = announcements.filter((a) => a.active);

  return (
    <>
      <Hero />

      {/* Live CMS Announcements & Trade Notices Bar */}
      {activeAnnouncements.length > 0 && (
        <section className="border-b border-[#E3DFD6] bg-white py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#0E310B] uppercase">
                <Megaphone className="h-4 w-4 text-[#A87914]" />
                Latest OGS Updates &amp; Notices
              </div>
              <Link
                to="/admin"
                className="text-xs font-semibold text-[#5E675C] underline underline-offset-4 hover:text-[#0E310B]"
              >
                Manage in CMS
              </Link>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {activeAnnouncements.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E3DFD6] bg-[#F8F7F4] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[#0E310B]/10 px-2 py-0.5 text-[10px] font-bold text-[#0E310B] uppercase">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-semibold text-[#5E675C]">{item.date}</span>
                  </div>
                  <h3 className="mt-2 font-display text-sm font-bold text-[#0E310B]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#353D34]">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 1: Signature Brands Preview -> /brands */}
      <section className="bg-[#F8F7F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wider text-[#1E5818] uppercase">
                Our Flagship Portfolio
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0E310B] sm:text-4xl">
                Six Signature Alcoholic Kombucha Brands
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#353D34]">
                Crafted with fresh Ugandan ginger and botanicals in Parombo under UNBS certification
                (<strong className="text-[#0E310B]">{company.unbsStandard}</strong>).
              </p>
            </div>
            <Link
              to="/brands"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#0E310B] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#1E5818]"
            >
              View All {beverages.length} Brands
            </Link>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#E3DFD6] bg-white shadow-xs">
            <div className="grid items-center lg:grid-cols-12">
              <div className="lg:col-span-7">
                <img
                  src="/images/lineup-studio.jpg"
                  alt="Oyoma General Stores complete beverage collection"
                  className="aspect-[16/9] h-full w-full object-cover"
                />
              </div>
              <div className="p-7 sm:p-9 lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-md border border-[#E3DFD6] bg-[#F8F7F4] px-3 py-1.5 text-xs font-bold text-[#0E310B]">
                  <img
                    src="/images/unbs-logo.png"
                    alt="UNBS Logo"
                    className="h-6 w-auto object-contain"
                  />
                  <span>UNBS Certified Lineup · {company.unbsStandard}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#0E310B]">
                  From Flagship Kabisa to Crisp Nile Fun
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#353D34]">
                  Explore tasting profiles, serving temperatures, and wholesale crate terms across
                  Kabisa, Gold Force, CHezo, Voyage, Riziki, and Nile Fun.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {featuredBeverages.map((drink) => (
                    <Link
                      key={drink.id}
                      to={`/brands?product=${drink.id}`}
                      className="group flex flex-col items-center rounded-xl border border-[#E3DFD6] bg-[#F8F7F4] p-3 text-center transition-colors hover:border-[#0E310B]"
                    >
                      <img
                        src={drink.image}
                        alt={drink.name}
                        className="h-24 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                      />
                      <span className="mt-2 text-xs font-bold text-[#0E310B]">{drink.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Real Uganda Distribution Road Map & Two Divisions */}
      <section className="bg-[#0E310B] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-[#EAB938] uppercase">
                Parombo Roots · Regional Reach
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Built in West Nile. Connected Across Uganda.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Led by Proprietor &amp; Director{' '}
                <strong className="text-[#F4D271]">{company.director}</strong>, Oyoma General
                Stores (U) Ltd operates both a UNBS-certified kombucha manufacturing facility in
                Parombo Town Council and a regional general merchandise network spanning{' '}
                {branches.length - 2}+ towns plus DR Congo and South Sudan border corridors.
              </p>

              <div className="mt-6 space-y-3.5">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/15 bg-[#154211] p-4">
                  <Factory className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB938]" />
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Parombo Beverage Manufacturing
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      Located at Nyarugalu Central Ward, Alengo Road, producing UNBS{' '}
                      {company.unbsStandard} certified kombucha beverages.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 rounded-xl border border-white/15 bg-[#154211] p-4">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB938]" />
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Wholesale General Merchandise &amp; Export
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      13+ depots across Nebbi, Paidha, Goli, Panyimur, Dei, Pakwach, Arua, Buliisa,
                      Bweyale, Masindi, Fort Portal &amp; Soroti.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/branches"
                  className="inline-flex items-center justify-center rounded-lg bg-[#EAB938] px-5 py-3 text-xs font-bold text-[#081C07] transition-colors hover:bg-[#F4D271]"
                >
                  Full Branch Directory
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/5 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-white/10"
                >
                  About &amp; UNBS Quality
                </Link>
              </div>
            </div>

            {/* Real Interactive Leaflet Map right on Homepage */}
            <div className="lg:col-span-7">
              <UgandaCorridorMap
                activeBranchId={homeMapBranchId}
                onSelectBranch={setHomeMapBranchId}
                visibleBranchIds={branches.map((b) => b.id)}
                heightClass="h-[420px] sm:h-[460px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Careers & Internships Spotlight -> /careers */}
      <section className="bg-[#F1EFE9] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded bg-[#0E310B]/10 px-3 py-1 text-xs font-bold text-[#0E310B] uppercase">
                <Briefcase className="h-3.5 w-3.5 text-[#1E5818]" />
                Careers &amp; Industrial Training
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold text-[#0E310B] sm:text-4xl">
                Build Your Career at Oyoma General Stores
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#353D34]">
                Join ~500 direct staff across production, quality control, finance, branch
                supervision, and fleet logistics — or apply for vocational industrial training.
              </p>
            </div>
            <Link
              to="/careers"
              className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#0E310B] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#1E5818]"
            >
              View All Job Openings
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featuredJobs.map((job) => (
              <Link
                key={job.id}
                to="/careers"
                className="group flex flex-col justify-between rounded-2xl border border-[#E3DFD6] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#0E310B]/40 hover:shadow-sm"
              >
                <div>
                  <span className="inline-flex rounded bg-[#F1EFE9] px-2.5 py-1 text-[11px] font-bold text-[#1E5818]">
                    {job.department}
                  </span>
                  <h3 className="mt-3.5 font-display text-lg font-bold text-[#0E310B] group-hover:text-[#1E5818]">
                    {job.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5E675C]">
                    {job.summary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#F1EFE9] pt-4 text-xs font-semibold text-[#353D34]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#A87914]" />
                    {job.location.split('(')[0].trim()}
                  </span>
                  <span className="font-bold text-[#0E310B] underline underline-offset-4">
                    Apply Now
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#D9D4C9] bg-white px-6 py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAB938]/20 text-[#8A610C]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#0E310B]">
                  Vocational &amp; University Industrial Training Attachments
                </div>
                <p className="text-xs text-[#5E675C]">
                  Welcoming trainees in Plumbing, Electrical, Mechanical, Food Science &amp;
                  Accounting (including Ora Technical Institute &amp; regional colleges).
                </p>
              </div>
            </div>
            <Link
              to="/careers"
              className="shrink-0 text-xs font-bold text-[#0E310B] underline underline-offset-4 hover:text-[#1E5818]"
            >
              View Internship Details
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Direct Wholesale CTA Strip -> /contact */}
      <section className="bg-[#F8F7F4] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0E310B] p-8 text-white sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wider text-[#EAB938] uppercase">
                Wholesale &amp; Distributorship
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Ready to Stock Oyoma Products in Your Town?
              </h2>
              <p className="mt-2 text-sm text-white/80">
                Contact our Parombo headquarters directly for crate pricing, branch pickups, and
                regional export logistics.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#EAB938] px-6 py-3.5 text-xs font-bold text-[#081C07] transition-colors hover:bg-[#F4D271]"
              >
                Open Wholesale Desk
              </Link>
              <a
                href={`tel:${company.phones[0]?.replace(/\s+/g, '') || ''}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/5 px-6 py-3.5 text-xs font-bold text-white transition-colors hover:bg-white/10"
              >
                <PhoneCall className="h-4 w-4 text-[#EAB938]" />
                {company.phones[0]}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
