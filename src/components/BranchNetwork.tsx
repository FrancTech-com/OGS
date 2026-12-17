import React, { useState } from 'react';
import { MapPin, Building2, Route } from 'lucide-react';
import { BranchLocation } from '../data/ogsData';
import { useCms } from '../context/CmsContext';
import { UgandaCorridorMap } from './UgandaCorridorMap';

type RegionFilter = 'all' | 'west-nile' | 'mid-west' | 'eastern' | 'cross-border';

export const BranchNetwork: React.FC = () => {
  const {
    state: { branches },
  } = useCms();
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('all');
  const [activeId, setActiveId] = useState<string>('parombo');

  const activeBranch: BranchLocation =
    branches.find((b) => b.id === activeId) ?? branches[0];

  const visibleBranches = branches.filter(
    (b) => regionFilter === 'all' || b.region === regionFilter
  );

  const countBy = (r: RegionFilter) =>
    r === 'all' ? branches.length : branches.filter((b) => b.region === r).length;

  return (
    <section id="network" className="bg-[#F8F7F4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Region Filters */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#1E5818] uppercase">
              Distribution Road Map &amp; Depots
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0E310B] sm:text-4xl">
              Real Uganda Distribution Corridors
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#353D34]">
              Explore our active road corridors radiating from Parombo Town Council across West
              Nile, Lake Albert, Mid-Western Uganda, Eastern Uganda, and neighboring cross-border
              markets. Click any branch below or zoom into the road/satellite map.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'all', label: `All Locations (${countBy('all')})` },
                { key: 'west-nile', label: `West Nile (${countBy('west-nile')})` },
                { key: 'mid-west', label: `Mid-West & Albertine (${countBy('mid-west')})` },
                { key: 'eastern', label: `Eastern (${countBy('eastern')})` },
                { key: 'cross-border', label: `Cross-Border (${countBy('cross-border')})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setRegionFilter(tab.key)}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                  regionFilter === tab.key
                    ? 'bg-[#0E310B] text-white'
                    : 'border border-[#D0C9BC] bg-white text-[#353D34] hover:border-[#0E310B]/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Full-Width Real Leaflet Map + Selected Branch Detail Bar */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <UgandaCorridorMap
              activeBranchId={activeId}
              onSelectBranch={setActiveId}
              visibleBranchIds={visibleBranches.map((b) => b.id)}
            />

            {/* Selected Location Detail Card */}
            <div className="rounded-2xl border border-[#D9D4C9] bg-white p-5 shadow-xs">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#0E310B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0E310B] uppercase">
                      {activeBranch.regionLabel}
                    </span>
                    {activeBranch.isHQ && (
                      <span className="rounded bg-[#EAB938] px-2.5 py-0.5 text-[11px] font-bold text-[#081C07] uppercase">
                        Headquarters
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0E310B]">
                    {activeBranch.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#1E5818]">{activeBranch.role}</p>
                  <p className="mt-1 text-xs text-[#5E675C]">{activeBranch.addressNote}</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#353D34]">
                    <Route className="h-3.5 w-3.5 text-[#A87914]" />
                    {activeBranch.corridorNote}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                  <span className="text-xs font-semibold text-[#5E675C]">
                    GPS: {activeBranch.lat.toFixed(4)}° N, {activeBranch.lng.toFixed(4)}° E
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${activeBranch.lat},${activeBranch.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-[#0E310B] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1E5818]"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clickable Regional Branch Directory */}
          <div className="lg:col-span-5">
            <div className="grid max-h-[680px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
              {visibleBranches.map((branch) => {
                const isSelected = branch.id === activeId;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setActiveId(branch.id)}
                    className={`cursor-pointer rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-[#0E310B] bg-[#0E310B] text-white shadow-sm'
                        : 'border-[#E3DFD6] bg-white text-[#181C17] hover:border-[#0E310B]/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {branch.isHQ ? (
                          <Building2
                            className={`h-4 w-4 shrink-0 ${
                              isSelected ? 'text-[#EAB938]' : 'text-[#C21C22]'
                            }`}
                          />
                        ) : (
                          <MapPin
                            className={`h-4 w-4 shrink-0 ${
                              isSelected ? 'text-[#EAB938]' : 'text-[#1E5818]'
                            }`}
                          />
                        )}
                        <span className="font-display text-sm font-bold">{branch.name}</span>
                      </div>
                      {branch.isHQ && (
                        <span className="rounded bg-[#EAB938] px-2 py-0.5 text-[10px] font-bold text-[#081C07] uppercase">
                          HQ
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-1.5 text-xs font-semibold ${
                        isSelected ? 'text-[#F4D271]' : 'text-[#1E5818]'
                      }`}
                    >
                      {branch.role}
                    </p>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isSelected ? 'text-white/80' : 'text-[#5E675C]'
                      }`}
                    >
                      {branch.corridorNote}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
