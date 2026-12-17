import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { BrandPortfolio } from '../components/BrandPortfolio';
import { useCms } from '../context/CmsContext';

export const BrandsPage: React.FC = () => {
  const {
    state: { company },
  } = useCms();
  return (
    <>
      <PageHeader
        breadcrumb="Our Brands"
        eyebrow="Alcoholic Kombucha Collection · Parombo Brewery"
        title="Six Signature Drinks. UNBS Certified."
        description="Explore the complete Oyoma General Stores (U) Ltd beverage range — from flagship ginger-infused Kabisa Kombucha to Gold Force, CHezo, Voyage, Riziki, and Nile Fun."
        rightSlot={
          <div className="rounded-xl border border-[#EAB938]/35 bg-[#154211] p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-sm">
                <img
                  src="/images/unbs-logo.png"
                  alt="Uganda National Bureau of Standards Official Q-Mark Logo"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <div className="text-xs font-bold tracking-wide text-[#EAB938] uppercase">
                  Quality Standard {company.unbsStandard}
                </div>
                <p className="mt-1 text-sm font-bold text-white">
                  Uganda National Bureau of Standards
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  {company.unbsValidity}. Strictly 18+ — not for sale to persons under 18 years.
                </p>
              </div>
            </div>
          </div>
        }
      />

      <BrandPortfolio />

      <section className="border-t border-[#E3DFD6] bg-[#F1EFE9] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#1E5818]" />
            <div>
              <div className="text-sm font-bold text-[#0E310B]">
                Authentic Factory-Sealed Retail &amp; Wholesale Distribution
              </div>
              <p className="text-xs text-[#5E675C]">
                Always verify the intact tamper-evident cap and official Oyoma General Stores (U)
                Ltd Parombo label on every bottle.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center rounded bg-[#C21C22] px-3.5 py-1.5 text-xs font-bold text-white">
            18+ ENJOY RESPONSIBLY
          </span>
        </div>
      </section>
    </>
  );
};
