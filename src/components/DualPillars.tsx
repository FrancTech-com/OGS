import React from 'react';
import { Link } from 'react-router-dom';
import { Factory, Boxes, Users, GraduationCap, Handshake } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const DualPillars: React.FC = () => {
  const {
    state: { company },
  } = useCms();
  return (
    <section id="pillars" className="bg-[#F1EFE9] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-wider text-[#1E5818] uppercase">
            Two Business Divisions
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0E310B] sm:text-4xl">
            Beverage Manufacturing &amp; General Merchandise Trade
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#353D34]">
            Alongside our beverage manufacturing plant in Parombo, Oyoma General Stores (U) Ltd
            operates an extensive regional wholesale and cross-border general merchandise network
            serving Northern, Western, and Eastern Uganda.
          </p>
        </div>

        {/* Two Major Business Pillars */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[#E3DFD6] bg-white p-8 shadow-xs">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0E310B] text-[#EAB938]">
                  <Factory className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold tracking-wider text-[#5E675C] uppercase">
                  Division 01
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-[#0E310B]">
                Industrial Beverage &amp; Kombucha Manufacturing
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#353D34]">
                Anchored at Nyarugalu Central Ward along Alengo Road in Parombo Town Council, we
                manufacture six alcoholic kombucha brands backed by UNBS certification, scalable
                production capacity, and dedicated fleet delivery.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#353D34]">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4A12A]" />
                  Kabisa, Gold Force, CHezo, Voyage, Riziki &amp; Nile Fun
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4A12A]" />
                  Direct crate and carton supply for depots, bars, lounges &amp; retailers
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4A12A]" />
                  Verified hygiene and quality assurance certified by UNBS
                </li>
              </ul>
            </div>

            <div className="mt-7 border-t border-[#F1EFE9] pt-5">
              <Link
                to="/brands"
                className="inline-block text-sm font-bold text-[#0E310B] underline decoration-[#D0C9BC] underline-offset-4 transition-colors hover:text-[#1E5818]"
              >
                Explore Beverage Portfolio
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#E3DFD6] bg-white p-8 shadow-xs">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAB938] text-[#081C07]">
                  <Boxes className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold tracking-wider text-[#5E675C] uppercase">
                  Division 02
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-[#0E310B]">
                General Merchandise &amp; Cross-Border Trade
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#353D34]">
                True to our name, Oyoma General Stores operates a multi-district network of
                wholesale general merchandise stores supplying essential consumer commodities, bulk
                provisions, and dependable cross-border logistics.
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#353D34]">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1E5818]" />
                  13+ wholesale branches across West Nile, Albertine, Bunyoro &amp; Teso
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1E5818]" />
                  Strategic border trade hubs at Goli, Paidha, Panyimur, Dei &amp; Arua
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1E5818]" />
                  Active regional trade serving DR Congo and South Sudan partners
                </li>
              </ul>
            </div>

            <div className="mt-7 border-t border-[#F1EFE9] pt-5">
              <Link
                to="/contact"
                className="inline-block text-sm font-bold text-[#0E310B] underline decoration-[#D0C9BC] underline-offset-4 transition-colors hover:text-[#1E5818]"
              >
                Partner on Wholesale Supply
              </Link>
            </div>
          </div>
        </div>

        {/* Community Impact & Leadership Banner */}
        <div className="mt-8 rounded-2xl bg-[#0E310B] p-8 text-white sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-wider text-[#EAB938] uppercase">
                Leadership &amp; Economic Impact
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Investing in West Nile Jobs, Skills &amp; Trade
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                Under Proprietor &amp; Director{' '}
                <strong className="font-semibold text-[#F4D271]">{company.director}</strong>,
                Oyoma General Stores (U) Ltd has grown from Parombo Town Council into one of West
                Nile&apos;s foremost private industrial employers — transforming Ugandan raw
                materials into UNBS-certified beverages while sustaining livelihoods across six+
                districts.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              <div className="flex items-start gap-3.5 rounded-xl border border-white/15 bg-[#154211] p-4">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB938]" />
                <div>
                  <div className="text-sm font-bold text-white">700+ Combined Livelihoods</div>
                  <p className="mt-0.5 text-xs text-white/75">
                    ~500 direct plant &amp; depot staff plus 200+ indirect supply-chain jobs.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-white/15 bg-[#154211] p-4">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB938]" />
                <div>
                  <div className="text-sm font-bold text-white">Vocational Industrial Training</div>
                  <p className="mt-0.5 text-xs text-white/75">
                    Hosting field attachments for students from Ora Technical Institute and regional
                    colleges.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-white/15 bg-[#154211] p-4">
                <Handshake className="mt-0.5 h-5 w-5 shrink-0 text-[#EAB938]" />
                <div>
                  <div className="text-sm font-bold text-white">Regional Export Value</div>
                  <p className="mt-0.5 text-xs text-white/75">
                    Connecting Parombo output to Uganda, DR Congo, and South Sudan markets.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
