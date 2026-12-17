import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, PhoneCall, Briefcase, Settings } from 'lucide-react';
import { useCms } from '../context/CmsContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Our Brands', to: '/brands' },
  { label: 'About & Quality', to: '/about' },
  { label: 'Branches', to: '/branches' },
  { label: 'Careers', to: '/careers', highlight: true },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const {
    state: { company },
  } = useCms();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b border-[#E3DFD6] bg-white/98 backdrop-blur-md transition-all duration-200 ${
        scrolled ? 'py-2.5 shadow-sm' : 'py-3'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official Brand Logo on crisp pure white header */}
        <Link to="/" className="flex items-center gap-3 focus:outline-none">
          <img
            src="/images/ogs-logo.png"
            alt="Oyoma General Stores (U) Ltd"
            className="h-12 w-auto object-contain"
          />
          <div className="hidden sm:block">
            <div className="font-display text-sm leading-tight font-extrabold tracking-tight text-[#0E310B] sm:text-base">
              Oyoma General Stores
            </div>
            <div className="text-[11px] font-semibold text-[#5E675C]">
              (U) Ltd · Parombo, Nebbi
            </div>
          </div>
        </Link>

        {/* Desktop Multi-Page Links */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main menu">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative inline-flex items-center gap-1.5 py-1 text-sm font-semibold transition-colors ${
                  isActive ? 'text-[#0E310B]' : 'text-[#353D34] hover:text-[#0E310B]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#0E310B]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Direct Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${company.phones[0]?.replace(/\s+/g, '') || ''}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#353D34] transition-colors hover:text-[#0E310B]"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#A87914]" />
            {company.phones[0]}
          </a>
          <Link
            to="/admin"
            title="Staff Content Management System"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D0C9BC] px-3 py-2 text-xs font-bold text-[#353D34] transition-colors hover:border-[#0E310B] hover:text-[#0E310B]"
          >
            <Settings className="h-3.5 w-3.5" />
            CMS
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-lg bg-[#0E310B] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1E5818]"
          >
            Wholesale Desk
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#0E310B] hover:bg-[#F1EFE9] lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E3DFD6] bg-white px-5 pt-4 pb-6 shadow-lg lg:hidden">
          <div className="flex flex-col space-y-1.5">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-semibold ${
                    isActive ? 'bg-[#0E310B] text-white' : 'text-[#0E310B] hover:bg-[#F1EFE9]'
                  }`
                }
              >
                <span>{item.label}</span>
                {item.highlight && (
                  <span className="inline-flex items-center gap-1 rounded bg-[#EAB938] px-2 py-0.5 text-[10px] font-bold text-[#081C07] uppercase">
                    <Briefcase className="h-3 w-3" />
                    Hiring
                  </span>
                )}
              </NavLink>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#E3DFD6] pt-3">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#0E310B] px-5 py-3 text-sm font-bold text-white"
              >
                Become a Distributor
              </Link>
              <Link
                to="/admin"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-5 py-2.5 text-sm font-semibold text-[#0E310B]"
              >
                <Settings className="h-4 w-4 text-[#1E5818]" />
                Staff CMS Portal
              </Link>
              <a
                href={`tel:${company.phones[0]?.replace(/\s+/g, '') || ''}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D0C9BC] px-5 py-2.5 text-sm font-semibold text-[#0E310B]"
              >
                <PhoneCall className="h-4 w-4 text-[#A87914]" />
                Call {company.phones[0]}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
