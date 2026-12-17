import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Oyoma General Stores (U) Ltd | Proud Makers of Kabisa Kombucha — Parombo, Nebbi',
  '/products': 'Our Products | Kabisa Kombucha, Gold Force, CHezo, Voyage & More — OGS Uganda',
  '/brands': 'Our Products | Kabisa Kombucha, Gold Force, CHezo, Voyage & More — OGS Uganda',
  '/about': 'About Us & Quality Standards | Oyoma General Stores (U) Ltd — Parombo',
  '/branches': '13+ Branches & Distribution Network | Oyoma General Stores (U) Ltd',
  '/careers': 'Careers & Industrial Internships | Oyoma General Stores (U) Ltd — Parombo, Nebbi',
  '/contact': 'Contact, Wholesale & Distributorship | Oyoma General Stores (U) Ltd',
  '/admin': 'Staff CMS Control Panel | Oyoma General Stores (U) Ltd',
};

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title =
      ROUTE_TITLES[pathname] ??
      'Oyoma General Stores (U) Ltd | Proud Makers of Kabisa Kombucha';
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F3] text-[#151A14]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
