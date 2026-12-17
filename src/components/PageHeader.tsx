import React from 'react';
import { Link } from 'react-router-dom';

interface PageHeaderProps {
  breadcrumb: string;
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  rightSlot?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  breadcrumb,
  eyebrow,
  title,
  description,
  rightSlot,
}) => {
  return (
    <section className="border-b border-[#1E5818]/40 bg-[#0E310B] pt-28 pb-14 text-white sm:pt-34 sm:pb-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="inline-flex items-center gap-2 text-xs font-medium text-white/70"
        >
          <Link to="/" className="transition-colors hover:text-[#EAB938]">
            Home
          </Link>
          <span className="text-white/40">/</span>
          <span className="font-semibold text-[#EAB938]">{breadcrumb}</span>
        </nav>

        <div className="mt-4 grid items-end gap-8 lg:grid-cols-12">
          <div className={rightSlot ? 'lg:col-span-7' : 'lg:col-span-9'}>
            <p className="text-xs font-bold tracking-wider text-[#EAB938] uppercase">{eyebrow}</p>
            <h1 className="mt-2 font-display text-3xl leading-tight font-extrabold text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {description}
            </p>
          </div>

          {rightSlot && <div className="lg:col-span-5">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
};
