import React, { useState } from 'react';
import { FlaskConical, Leaf, ShieldCheck, CheckCircle } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { UgandaCorridorMap } from './UgandaCorridorMap';

export const QualityAndPlant: React.FC = () => {
  const {
    state: { branches, company, beverages },
  } = useCms();
  const [mapBranchId, setMapBranchId] = useState('parombo');

  const certifiedBrands = beverages.filter((b) => b.unbsCertified);

  const processSteps = [
    {
      icon: Leaf,
      step: '01',
      title: 'Fresh Ugandan Botanicals',
      desc: 'We source fresh raw Ugandan ginger root, tea leaves, and botanical extracts directly supporting local farmers across West Nile.',
    },
    {
      icon: FlaskConical,
      step: '02',
      title: 'Controlled Fermentation',
      desc: 'Produced at our Parombo Town Council facility under monitored fermentation, filtration, and clarity protocols.',
    },
    {
      icon: ShieldCheck,
      step: '03',
      title: `UNBS Standard (${company.unbsStandard})`,
      desc: `Every production batch conforms to Uganda National Bureau of Standards ${company.unbsStandard} kombucha quality and safety specifications.`,
    },
    {
      icon: CheckCircle,
      step: '04',
      title: 'Tamper-Evident Sealing & Dispatch',
      desc: 'Bottled, sealed, and dispatched straight from Nyarugalu Central Ward across 13+ Ugandan branches and cross-border depots.',
    },
  ];

  return (
    <section id="quality" className="bg-[#0E310B] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Intro + UNBS Compliance Summary */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-wider text-[#EAB938] uppercase">
              Quality Assurance &amp; Production
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Certified Ugandan Production in Parombo
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80">
              From raw botanical preparation along Alengo Road in Parombo Town Council to batch
              verification, Oyoma General Stores (U) Ltd operates under strict hygiene and national
              regulatory standards recognized across Uganda.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#EAB938]/35 bg-[#154211] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-2 shadow-sm">
                  <img
                    src="/images/unbs-logo.png"
                    alt="Uganda National Bureau of Standards Official Q-Mark Logo"
                    className="h-full w-auto object-contain"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold tracking-wider text-[#EAB938] uppercase">
                    Official UNBS Standing
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-white">
                    Uganda National Bureau of Standards
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/80">
                    Certified under <strong className="text-white">{company.unbsStandard}</strong>{' '}
                    — {company.unbsValidity}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real Parombo HQ Location Map + Authentic Botanicals & UNBS Scope */}
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <UgandaCorridorMap
              activeBranchId={mapBranchId}
              onSelectBranch={setMapBranchId}
              visibleBranchIds={branches.map((b) => b.id)}
              heightClass="h-[360px] sm:h-[400px]"
              initialFocus="parombo"
            />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#081C07]">
              <img
                src="/images/botanicals-ginger.jpg"
                alt="Fresh Ugandan ginger root, green tea leaves, and golden kombucha"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-5">
                <p className="text-xs font-bold tracking-wider text-[#EAB938] uppercase">
                  UNBS Certified Scope ({company.unbsStandard})
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-1.5 text-xs font-medium text-white/90 sm:grid-cols-2 lg:grid-cols-1">
                  {certifiedBrands.map((item) => (
                    <li key={item.id} className="flex items-center gap-2">
                      <CheckCircle className="h-3.5 w-3.5 shrink-0 text-[#EAB938]" />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Quality Standards Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-white/15 bg-[#154211]/70 p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAB938]/15 text-[#EAB938]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-[#EAB938]/80">{item.step}</span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/75">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
