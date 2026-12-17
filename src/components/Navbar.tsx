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
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#E3DFD6] bg-white/95 py-2.5 shadow-xs backdrop-blur-md'
          : 'bg-[#081C07]/92 py-3.5 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official Brand Logo */}
        <Link to="/" className="flex items-center gap-3 focus:outline-none">
          <img
            src="/images/ogs-logo.png"
            alt="Oyoma General Stores (U) Ltd"
            className={`w-auto object-contain transition-all duration-200 ${
              scrolled ? 'h-11' : 'h-12'
            }`}
          />
          <div className="hidden sm:block">
            <div
              className={`font-display text-sm leading-tight font-extrabold tracking-tight sm:text-base ${
                scrolled ? 'text-[#0E310B]' : 'text-white'
              }`}
            >
              Oyoma General Stores
            </div>
            <div
              className={`text-[11px] font-semibold ${
                scrolled ? 'text-[#5E675C]' : 'text-[#EAB938]'
              }`}
            >
              (U) Ltd · Parombo, Nebbi
            </div>
          </div>
        </Link>

        {/* Desktop Multi-Page Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative inline-flex items-center gap-1.5 py-1 text-sm font-semibold transition-colors ${
                  isActive
                    ? scrolled
                      ? 'text-[#0E310B]'
                      : 'text-[#EAB938]'
                    : scrolled
                      ? 'text-[#353D34] hover:text-[#0E310B]'
                      : 'text-white/85 hover:text-[#EAB938]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute inset-x-0 -bottom-1 h-0.5 rounded-full ${
                        scrolled ? 'bg-[#0E310B]' : 'bg-[#EAB938]'
                      }`}
                    />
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
            className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
              scrolled ? 'text-[#353D34] hover:text-[#0E310B]' : 'text-white/85 hover:text-[#EAB938]'
            }`}
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#D4A12A]" />
            {company.phones[0]}
          </a>
          <Link
            to="/admin"
            title="Staff Content Management System"
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
              scrolled
                ? 'border-[#D0C9BC] text-[#353D34] hover:border-[#0E310B] hover:text-[#0E310B]'
                : 'border-white/25 text-white/90 hover:border-[#EAB938] hover:text-[#EAB938]'
            }`}
          >
            <Settings className="h-3.5 w-3.5" />
            CMS
          </Link>
          <Link
            to="/contact"
            className={`inline-flex items-center rounded-lg px-4 py-2.5 text-xs font-bold transition-colors ${
              scrolled
                ? 'bg-[#0E310B] text-white hover:bg-[#1E5818]'
                : 'bg-[#EAB938] text-[#081C07] hover:bg-[#F4D271]'
            }`}
          >
            Wholesale Desk
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className={`inline-flex items-center justify-center rounded-lg p-2 lg:hidden ${
            scrolled ? 'text-[#0E310B] hover:bg-[#F1EFE9]' : 'text-white hover:bg-white/10'
          }`}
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
