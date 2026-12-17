import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

interface AgeGateProps {
  onVerified: () => void;
}

export const AgeGate: React.FC<AgeGateProps> = ({ onVerified }) => {
  const [underage, setUnderage] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#081C07]/90 px-4 py-8 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#E3DFD6] bg-white p-8 text-center shadow-2xl sm:p-10">
        <div className="absolute inset-x-0 top-0 h-1.5 bg-[#0E310B]" />

        <div className="mx-auto mb-5 flex justify-center">
          <img
            src="/images/ogs-logo.png"
            alt="Oyoma General Stores (U) Ltd Official Logo"
            className="h-24 w-auto object-contain"
          />
        </div>

        <p className="text-xs font-bold tracking-wider text-[#1E5818] uppercase">
          Oyoma General Stores (U) Ltd · Parombo, Nebbi
        </p>

        {!underage ? (
          <>
            <h1
              id="age-gate-title"
              className="mt-3 font-display text-2xl font-bold text-[#0E310B] sm:text-3xl"
            >
              Are you 18 years or older?
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#353D34]">
              This website showcases alcoholic kombucha beverages produced by Oyoma General Stores
              (U) Ltd. Please confirm you are of legal drinking age in Uganda to continue.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={onVerified}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0E310B] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#1E5818]"
              >
                <ShieldCheck className="h-4 w-4 text-[#EAB938]" />
                Yes, I am 18 or older
              </button>
              <button
                type="button"
                onClick={() => setUnderage(true)}
                className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-7 py-3.5 text-sm font-semibold text-[#353D34] transition-colors hover:bg-[#F1EFE9]"
              >
                No, I am under 18
              </button>
            </div>
          </>
        ) : (
          <div className="mt-4 rounded-xl border border-[#C21C22]/35 bg-[#C21C22]/8 p-6">
            <AlertTriangle className="mx-auto h-8 w-8 text-[#C21C22]" />
            <h2 className="mt-3 font-display text-xl font-bold text-[#0E310B]">
              Access Restricted to 18+
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#353D34]">
              Oyoma General Stores (U) Ltd strictly observes Uganda&apos;s responsible drinking
              laws. Our alcoholic kombucha drinks are not for sale to persons under 18 years.
            </p>
            <button
              type="button"
              onClick={() => setUnderage(false)}
              className="mt-4 cursor-pointer text-xs font-bold text-[#0E310B] underline underline-offset-4 hover:text-[#1E5818]"
            >
              Return to age verification
            </button>
          </div>
        )}

        <div className="mt-8 flex items-center justify-center gap-2.5 border-t border-[#E3DFD6] pt-5 text-[11px] font-semibold text-[#5E675C]">
          <span className="inline-flex items-center rounded bg-[#C21C22] px-2 py-0.5 text-[10px] font-bold text-white">
            18+
          </span>
          <span>NOT FOR SALE TO PERSONS UNDER THE AGE OF 18 YEARS · ENJOY RESPONSIBLY</span>
        </div>
      </div>
    </div>
  );
};
