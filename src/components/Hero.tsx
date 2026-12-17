import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, CheckCircle2 } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const Hero: React.FC = () => {
  const {
    state: { company, stats, beverages },
  } = useCms();
  return (
    <section
      id="top"
      className="relative bg-[#0E310B] pt-28 pb-16 text-white sm:pt-34 lg:pt-36 lg:pb-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Corporate Positioning */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-lg border border-[#EAB938]/40 bg-[#154211] px-3.5 py-2">
              <img
                src="/images/unbs-logo.png"
                alt="UNBS Quality Certified Mark"
                className="h-7 w-auto object-contain"
              />
              <span className="text-xs font-bold tracking-wide text-[#F4D271] uppercase">
                UNBS Certified ({company.unbsStandard}) · Parombo Town Council, Nebbi
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl leading-[1.1] font-extrabold text-white sm:text-5xl lg:text-6xl">
              Brewed in Parombo.
              <span className="mt-1 block text-[#EAB938]">Enjoyed Across Uganda.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              <strong className="font-semibold text-white">Oyoma General Stores (U) Ltd</strong> is
              West Nile&apos;s established manufacturer of{' '}
              <strong className="font-semibold text-[#F4D271]">Kabisa Alcoholic Kombucha</strong>{' '}
              and five signature fermented drinks, operating alongside a 13-branch wholesale general
              merchandise and regional trade network.
            </p>

            {/* Clean Buttons (No decorative arrows) */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/brands"
                className="inline-flex items-center justify-center rounded-lg bg-[#EAB938] px-7 py-3.5 text-sm font-bold text-[#081C07] transition-colors hover:bg-[#F4D271]"
              >
                Explore Our {beverages.length} Brands
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#EAB938] hover:bg-white/10"
              >
                Wholesale &amp; Distributorship
              </Link>
            </div>

            {/* Grounded Trust Facts */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-white/80">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#EAB938]" />
                Natural Ugandan Ginger &amp; Botanicals
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#EAB938]" />
                13+ Branches + DR Congo &amp; South Sudan Trade
              </span>
            </div>
          </div>

          {/* Right Column: Clean Flagship Kabisa Studio Showcase */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#081C07] shadow-2xl lg:max-w-none">
              <div className="relative">
                <img
                  src="/images/hero-kabisa.jpg"
                  alt="Kabisa Kombucha Alcoholic Drink bottle with fresh Ugandan ginger and golden kombucha glass"
                  className="aspect-[4/5] w-full object-cover object-center"
                />
                <div className="border-t border-white/10 bg-[#081C07] px-5 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-[#EAB938] uppercase">
                        Flagship Product · {company.unbsStandard}
                      </p>
                      <p className="mt-0.5 font-display text-lg font-bold text-white">
                        Kabisa Alcoholic Kombucha
                      </p>
                    </div>
                    <span className="rounded bg-[#C21C22] px-2.5 py-1 text-xs font-bold text-white">
                      18+
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Corporate Metrics Strip */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/15 pt-10 lg:mt-18 lg:grid-cols-4 lg:gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl font-extrabold text-[#EAB938] sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-bold text-white">{stat.label}</div>
              <p className="mt-1 text-xs leading-relaxed text-white/70">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
