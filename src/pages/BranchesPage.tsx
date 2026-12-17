import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { BranchNetwork } from '../components/BranchNetwork';
import { useCms } from '../context/CmsContext';

export const BranchesPage: React.FC = () => {
  const {
    state: { company },
  } = useCms();
  return (
    <>
      <PageHeader
        breadcrumb="Branches & Road Map"
        eyebrow="Regional Logistics & Wholesale Footprint"
        title="13+ Branches & Uganda Distribution Corridors"
        description="Anchored by our Parombo Town Council manufacturing headquarters, Oyoma General Stores (U) Ltd operates active depots across West Nile, Albertine Graben, Bunyoro, Tooro, Teso, and cross-border trade gateways into DR Congo and South Sudan."
        rightSlot={
          <div className="rounded-xl border border-[#EAB938]/35 bg-[#154211] p-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAB938] text-[#081C07]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold tracking-wide text-[#EAB938] uppercase">
                  Corporate Headquarters
                </div>
                <p className="mt-1 text-sm font-bold text-white">Parombo Town Council, Nebbi</p>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  {company.hqAddress} · {company.postalAddress}
                </p>
              </div>
            </div>
          </div>
        }
      />

      <BranchNetwork />

      <section className="border-t border-[#E3DFD6] bg-[#F1EFE9] py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0E310B]">
              Looking to Open a Regional Distributorship?
            </h2>
            <p className="mt-1 text-sm text-[#5E675C]">
              Connect with our Parombo dispatch and wholesale desk for route schedules and bulk
              crate pricing.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#0E310B] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#1E5818]"
          >
            Contact Sales Desk
          </Link>
        </div>
      </section>
    </>
  );
};
