import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Snowflake, Package, X } from 'lucide-react';
import { BeverageProduct } from '../data/ogsData';
import { useCms } from '../context/CmsContext';

type FilterKey = 'all' | 'unbs' | 'ginger' | 'fruity';

export const BrandPortfolio: React.FC = () => {
  const {
    state: { beverages, company },
  } = useCms();
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedProduct, setSelectedProduct] = useState<BeverageProduct | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const productParam = searchParams.get('product');
    if (productParam) {
      const match = beverages.find((b) => b.id === productParam);
      if (match) {
        setSelectedProduct(match);
      }
    }
  }, [searchParams, beverages]);

  const closeProductModal = () => {
    setSelectedProduct(null);
    if (searchParams.has('product')) {
      searchParams.delete('product');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const filtered = beverages.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'unbs') return item.unbsCertified;
    if (filter === 'ginger') return item.category === 'ginger' || item.category === 'bold';
    if (filter === 'fruity') return item.category === 'fruity';
    return true;
  });

  const handleInquiryFromModal = (brandName: string) => {
    closeProductModal();
    navigate(`/contact?product=${encodeURIComponent(brandName)}`);
  };

  return (
    <section id="brands" className="bg-[#F8F7F4] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filters */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#1E5818] uppercase">
              Full Product Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0E310B] sm:text-4xl">
              Six Signature Alcoholic Kombucha Brands
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#353D34]">
              Fermented, tested, and sealed at our Parombo facility in Nebbi District using fresh
              Ugandan ginger and botanicals. Select any drink for full tasting notes and wholesale
              crate supply.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'all', label: `All ${beverages.length} Brands` },
                { key: 'unbs', label: 'UNBS Certified' },
                { key: 'ginger', label: 'Ginger & Bold' },
                { key: 'fruity', label: 'Berry & Social' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                  filter === tab.key
                    ? 'bg-[#0E310B] text-white'
                    : 'border border-[#D0C9BC] bg-white text-[#353D34] hover:border-[#0E310B]/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Complete Studio Lineup Showcase */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E3DFD6] bg-white shadow-xs">
          <div className="grid items-center lg:grid-cols-12">
            <div className="lg:col-span-8">
              <img
                src="/images/lineup-studio.jpg"
                alt="Complete Oyoma General Stores alcoholic kombucha collection: Nile Fun, Gold Force, Kabisa Kombucha, CHezo, Voyage, and Riziki"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="p-7 sm:p-9 lg:col-span-4">
              <p className="text-xs font-bold tracking-wider text-[#1E5818] uppercase">
                Complete Beverage Family
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#0E310B]">
                One Brewery. Six Distinct Tastes.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#353D34]">
                Distributed to wholesale depots, bars, lounges, and shops across West Nile,
                Mid-Western &amp; Eastern Uganda, and neighboring export markets.
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {beverages.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedProduct(b)}
                    className="cursor-pointer rounded-md border border-[#D0C9BC] bg-[#F8F7F4] px-3 py-1 text-xs font-semibold text-[#0E310B] transition-colors hover:border-[#0E310B] hover:bg-[#0E310B] hover:text-white"
                  >
                    {b.name}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[#E3DFD6] pt-4 text-xs font-semibold text-[#5E675C]">
                <img
                  src="/images/unbs-logo.png"
                  alt="UNBS Official Logo"
                  className="h-9 w-auto shrink-0 object-contain"
                />
                <span>
                  Uganda National Bureau of Standards Certified ({company.unbsStandard}) · Strictly
                  18+
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 6-Card Studio Product Grid (Zero small arrows) */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <article
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#E3DFD6] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0E310B]/40 hover:shadow-md"
            >
              <div
                className={`relative flex h-76 items-center justify-center bg-gradient-to-b ${product.pedestalBg} px-6 pt-8 pb-6`}
              >
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase"
                    style={{
                      backgroundColor: product.isFlagship ? '#0E310B' : 'rgba(255,255,255,0.94)',
                      color: product.isFlagship ? '#EAB938' : '#0E310B',
                    }}
                  >
                    {product.unbsCertified && (
                      <img
                        src="/images/unbs-logo.png"
                        alt="UNBS"
                        className="h-4 w-auto object-contain"
                      />
                    )}
                    {product.badgeText}
                  </span>
                  {product.unbsCode && (
                    <span className="rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold text-[#353D34]">
                      {product.unbsCode}
                    </span>
                  )}
                </div>

                <div className="pointer-events-none absolute bottom-5 h-4 w-24 rounded-full bg-black/15 blur-md" />

                <img
                  src={product.image}
                  alt={`${product.name} — ${product.subtitle}`}
                  className="relative z-10 h-60 w-auto object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.16)] transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold text-[#0E310B]">{product.name}</h3>
                <p
                  className="mt-1 text-xs font-bold tracking-wide uppercase"
                  style={{ color: product.accentColor }}
                >
                  {product.subtitle}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#353D34]">
                  {product.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {product.tastingNotes.slice(0, 3).map((note) => (
                    <span
                      key={note}
                      className="rounded bg-[#F1EFE9] px-2.5 py-1 text-[11px] font-medium text-[#353D34]"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                <div className="mt-5 border-t border-[#F1EFE9] pt-4">
                  <span className="inline-block text-xs font-bold text-[#0E310B] underline decoration-[#D0C9BC] underline-offset-4 transition-colors group-hover:text-[#1E5818] group-hover:decoration-[#1E5818]">
                    View Tasting Notes &amp; Wholesale Crates
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081C07]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={closeProductModal}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E3DFD6] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeProductModal}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0E310B] shadow hover:bg-[#0E310B] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid sm:grid-cols-12">
              <div
                className={`relative flex flex-col items-center justify-center bg-gradient-to-b ${selectedProduct.pedestalBg} p-8 sm:col-span-5`}
              >
                <div className="pointer-events-none absolute bottom-10 h-5 w-28 rounded-full bg-black/15 blur-md" />
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="relative z-10 h-72 w-auto object-contain drop-shadow-[0_16px_22px_rgba(0,0,0,0.2)] sm:h-80"
                />
                {selectedProduct.unbsCertified && (
                  <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-[11px] font-bold text-[#0E310B] uppercase shadow-xs">
                    <img
                      src="/images/unbs-logo.png"
                      alt="UNBS Official Logo"
                      className="h-6 w-auto object-contain"
                    />
                    <span>UNBS Certified · {selectedProduct.unbsCode}</span>
                  </div>
                )}
              </div>

              <div className="p-6 sm:col-span-7 sm:p-8">
                <p
                  className="text-xs font-bold tracking-wider uppercase"
                  style={{ color: selectedProduct.accentColor }}
                >
                  {selectedProduct.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0E310B] sm:text-3xl">
                  {selectedProduct.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#353D34]">
                  {selectedProduct.description}
                </p>

                <div className="mt-6 space-y-3 rounded-xl border border-[#E3DFD6] bg-[#F8F7F4] p-4">
                  <div className="text-[11px] font-bold tracking-wider text-[#5E675C] uppercase">
                    Flavor Profile
                  </div>
                  {(
                    [
                      { label: 'Botanical & Ginger Spice', val: selectedProduct.metrics.botanicalSpice },
                      { label: 'Crisp Effervescence', val: selectedProduct.metrics.crispness },
                      { label: 'Fermented Body Depth', val: selectedProduct.metrics.bodyDepth },
                    ] as const
                  ).map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#353D34]">{row.label}</span>
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((dot) => (
                          <span
                            key={dot}
                            className="h-2 w-6 rounded-sm"
                            style={{
                              backgroundColor:
                                dot <= row.val ? selectedProduct.accentColor : '#E3DFD6',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5 rounded-xl bg-[#F1EFE9] p-3">
                    <Snowflake className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5818]" />
                    <div>
                      <div className="text-xs font-bold text-[#0E310B]">Best Served</div>
                      <div className="text-xs text-[#353D34]">{selectedProduct.serveTemp}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-xl bg-[#F1EFE9] p-3">
                    <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#A87914]" />
                    <div>
                      <div className="text-xs font-bold text-[#0E310B]">Trade Packaging</div>
                      <div className="text-xs text-[#353D34]">{selectedProduct.packFormat}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E3DFD6] pt-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E675C]">
                    <span className="rounded bg-[#C21C22] px-1.5 py-0.5 text-[10px] font-bold text-white">
                      18+
                    </span>
                    Not for sale to persons under 18
                  </span>
                  <button
                    type="button"
                    onClick={() => handleInquiryFromModal(selectedProduct.name)}
                    className="inline-flex cursor-pointer items-center rounded-lg bg-[#0E310B] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1E5818]"
                  >
                    Order Wholesale / Stock {selectedProduct.name}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
