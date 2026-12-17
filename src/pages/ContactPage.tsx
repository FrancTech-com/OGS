import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { PhoneCall } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ContactSection } from '../components/ContactSection';
import { useCms } from '../context/CmsContext';

export const ContactPage: React.FC = () => {
  const {
    state: { company },
  } = useCms();
  const [searchParams] = useSearchParams();
  const preselectedProduct = searchParams.get('product') ?? undefined;

  return (
    <>
      <PageHeader
        breadcrumb="Contact & Wholesale"
        eyebrow="Sales Desk · Parombo Headquarters"
        title="Partner With Oyoma General Stores"
        description="Whether you are ordering beverage crates, opening a regional distributorship, sourcing wholesale general merchandise, or coordinating cross-border trade — our Parombo desk is ready to assist."
        rightSlot={
          <div className="rounded-xl border border-[#EAB938]/35 bg-[#154211] p-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAB938] text-[#081C07]">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold tracking-wide text-[#EAB938] uppercase">
                  Direct Hotline (Mon–Sat)
                </div>
                <div className="mt-1 flex flex-col text-sm font-bold text-white">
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
                <p className="mt-1 text-xs text-white/75">{company.email}</p>
              </div>
            </div>
          </div>
        }
      />

      <ContactSection preselectedProduct={preselectedProduct} />
    </>
  );
};
