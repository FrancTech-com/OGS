import React from 'react';
import { Link } from 'react-router-dom';
import { Award } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { QualityAndPlant } from '../components/QualityAndPlant';
import { DualPillars } from '../components/DualPillars';
import { useCms } from '../context/CmsContext';

export const AboutQualityPage: React.FC = () => {
  const {
    state: { company },
  } = useCms();
  return (
    <>
      <PageHeader
        breadcrumb="About & Quality"
        eyebrow="Our Company & Production Standards"
        title="West Nile Industry. National Standards."
        description="Learn how Oyoma General Stores (U) Ltd grew from Parombo Town Council into a dual-division regional enterprise combining UNBS-certified beverage manufacturing with wholesale general merchandise and cross-border commerce."
        rightSlot={
          <div className="rounded-xl border border-[#EAB938]/35 bg-[#154211] p-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAB938] text-[#081C07]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold tracking-wide text-[#EAB938] uppercase">
                  Leadership &amp; Headquarters
                </div>
                <p className="mt-1 text-sm font-bold text-white">
                  Proprietor &amp; Director: {company.director}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  Headquartered at {company.hqAddress} · Supporting 700+ direct and indirect
                  livelihoods.
                </p>
              </div>
            </div>
          </div>
        }
      />

      <DualPillars />
      <QualityAndPlant />

      <section className="bg-[#F8F7F4] py-14">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#0E310B]">
              Interested in Working With Oyoma General Stores?
            </h2>
            <p className="mt-1 text-sm text-[#5E675C]">
              Explore active openings and industrial training placements across Parombo and Uganda.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/careers"
              className="inline-flex items-center justify-center rounded-lg bg-[#0E310B] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#1E5818]"
            >
              Explore Careers
            </Link>
            <Link
              to="/branches"
              className="inline-flex items-center justify-center rounded-lg border border-[#0E310B] px-6 py-3 text-xs font-bold text-[#0E310B] transition-colors hover:bg-[#F1EFE9]"
            >
              View 13+ Branches
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
