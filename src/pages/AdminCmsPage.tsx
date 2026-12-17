import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Wine,
  Briefcase,
  Megaphone,
  MapPin,
  Settings,
  Plus,
  Pencil,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  Lock,
  LogOut,
  CheckCircle2,
  Eye,
  EyeOff,
  Save,
  X,
} from 'lucide-react';
import {
  CmsAnnouncement,
  CmsJobOpening,
  CompanyInfoState,
  ImpactStatItem,
  useCms,
} from '../context/CmsContext';
import { BeverageProduct, BranchLocation } from '../data/ogsData';
import { JobDepartment } from '../data/careersData';

type CmsTab = 'overview' | 'beverages' | 'jobs' | 'announcements' | 'branches' | 'settings';

const DEMO_EMAIL = 'admin@oyomastores.ug';
const DEMO_PASS = 'OGS-Parombo2026';

export const AdminCmsPage: React.FC = () => {
  const {
    state,
    updateCompany,
    updateStats,
    upsertBeverage,
    deleteBeverage,
    upsertJob,
    toggleJobOpen,
    deleteJob,
    upsertBranch,
    deleteBranch,
    upsertAnnouncement,
    toggleAnnouncementActive,
    deleteAnnouncement,
    importStateJson,
    resetToDefaults,
  } = useCms();

  const [authed, setAuthed] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem('ogs_cms_authed') === 'true';
    } catch {
      return false;
    }
  });
  const [loginEmail, setLoginEmail] = useState(DEMO_EMAIL);
  const [loginPass, setLoginPass] = useState(DEMO_PASS);
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<CmsTab>('overview');
  const [toast, setToast] = useState<string | null>(null);

  // Editors State
  const [editingDrink, setEditingDrink] = useState<BeverageProduct | null>(null);
  const [editingJob, setEditingJob] = useState<CmsJobOpening | null>(null);
  const [editingNotice, setEditingNotice] = useState<CmsAnnouncement | null>(null);
  const [editingBranch, setEditingBranch] = useState<BranchLocation | null>(null);

  // Settings local draft
  const [companyDraft, setCompanyDraft] = useState<CompanyInfoState>(state.company);
  const [statsDraft, setStatsDraft] = useState<ImpactStatItem[]>(state.stats);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail.trim().toLowerCase() === DEMO_EMAIL && loginPass === DEMO_PASS) {
      try {
        window.sessionStorage.setItem('ogs_cms_authed', 'true');
      } catch {
        // ignore
      }
      setAuthed(true);
      setLoginError('');
    } else {
      setLoginError('Invalid staff credentials. Use the demo credentials shown below.');
    }
  };

  const handleQuickDemoLogin = () => {
    try {
      window.sessionStorage.setItem('ogs_cms_authed', 'true');
    } catch {
      // ignore
    }
    setAuthed(true);
    setLoginError('');
  };

  const handleLogout = () => {
    try {
      window.sessionStorage.removeItem('ogs_cms_authed');
    } catch {
      // ignore
    }
    setAuthed(false);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ogs-website-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported CMS JSON backup');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importStateJson(String(reader.result || ''));
      if (res.ok) {
        notify('Backup imported — website updated live');
      } else {
        notify(res.error || 'Import failed');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (window.confirm('Reset all website brands, jobs, branches, notices, and settings to defaults?')) {
      resetToDefaults();
      notify('Reset all CMS content to defaults');
    }
  };

  const openSettingsTab = () => {
    setCompanyDraft({
      ...state.company,
      phones: [...state.company.phones],
      socials: { ...state.company.socials },
    });
    setStatsDraft(state.stats.map((s) => ({ ...s })));
    setActiveTab('settings');
  };

  // Staff Login Gate
  if (!authed) {
    return (
      <section className="min-h-screen bg-[#0E310B] px-4 pt-28 pb-16">
        <div className="mx-auto max-w-md overflow-hidden rounded-2xl border border-[#EAB938]/30 bg-white shadow-2xl">
          <div className="bg-[#081C07] px-7 py-6 text-center text-white">
            <div className="mx-auto inline-flex rounded-xl bg-white px-4 py-2 shadow-sm">
              <img
                src="/images/ogs-logo.png"
                alt="Oyoma General Stores Logo"
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="mt-3 text-xs font-bold tracking-wider text-[#EAB938] uppercase">
              Staff Content Management System
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-white">
              OGS Admin Portal
            </h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 p-7">
            <div className="rounded-xl border border-[#E3DFD6] bg-[#F8F7F4] p-3.5 text-xs text-[#353D34]">
              <div className="font-bold text-[#0E310B]">Pitch Demo Credentials (Pre-filled)</div>
              <div className="mt-1">
                Email: <strong className="text-[#0E310B]">{DEMO_EMAIL}</strong>
              </div>
              <div>
                Password: <strong className="text-[#0E310B]">{DEMO_PASS}</strong>
              </div>
            </div>

            {loginError && (
              <div className="rounded-lg bg-[#C21C22]/10 px-3.5 py-2.5 text-xs font-semibold text-[#C21C22]">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0E310B]" htmlFor="cms-email">
                Staff Email
              </label>
              <input
                id="cms-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0E310B]" htmlFor="cms-pass">
                Password
              </label>
              <input
                id="cms-pass"
                type="password"
                required
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0E310B] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1E5818]"
            >
              <Lock className="h-4 w-4 text-[#EAB938]" />
              Sign In to CMS
            </button>

            <button
              type="button"
              onClick={handleQuickDemoLogin}
              className="inline-flex w-full cursor-pointer items-center justify-center rounded-lg border border-[#0E310B]/25 bg-[#F8F7F4] px-5 py-2.5 text-xs font-bold text-[#0E310B] transition-colors hover:bg-[#F1EFE9]"
            >
              One-Click Demo Access
            </button>

            <div className="pt-2 text-center">
              <Link
                to="/"
                className="text-xs font-semibold text-[#5E675C] underline underline-offset-4 hover:text-[#0E310B]"
              >
                Return to Public Website
              </Link>
            </div>
          </form>
        </div>
      </section>
    );
  }

  const navItems: Array<{ id: CmsTab; label: string; count?: number; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'beverages', label: 'Our Products', count: state.beverages.length, icon: Wine },
    { id: 'jobs', label: 'Jobs & Internships', count: state.jobs.length, icon: Briefcase },
    { id: 'announcements', label: 'Latest Updates', count: state.announcements.length, icon: Megaphone },
    { id: 'branches', label: 'Branches & Map', count: state.branches.length, icon: MapPin },
    { id: 'settings', label: 'Company & Socials', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#F1EFE9] pt-22 pb-16">
      {/* Live Save Toast */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#EAB938]/40 bg-[#0E310B] px-5 py-3 text-xs font-bold text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-[#EAB938]" />
          <span>{toast}</span>
        </div>
      )}

      {/* CMS Top Sub-Header */}
      <div className="border-b border-[#D9D4C9] bg-[#0E310B] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div>
            <p className="text-[11px] font-bold tracking-wider text-[#EAB938] uppercase">
              Oyoma General Stores (U) Ltd · Live Content Management System
            </p>
            <h1 className="mt-0.5 font-display text-2xl font-extrabold text-white">
              Website Control Panel
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/"
              className="inline-flex items-center rounded-lg bg-[#EAB938] px-4 py-2 text-xs font-bold text-[#081C07] transition-colors hover:bg-[#F4D271]"
            >
              View Live Website
            </Link>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" />
              Export Backup
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/25 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#C21C22] hover:border-[#C21C22]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock CMS
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Navigation Sidebar */}
          <aside className="lg:col-span-3">
            <div className="rounded-2xl border border-[#E3DFD6] bg-white p-3 shadow-xs">
              <div className="flex flex-wrap gap-1.5 lg:flex-col">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        item.id === 'settings' ? openSettingsTab() : setActiveTab(item.id)
                      }
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-bold transition-colors lg:w-full ${
                        active
                          ? 'bg-[#0E310B] text-white'
                          : 'text-[#353D34] hover:bg-[#F8F7F4] hover:text-[#0E310B]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 ${active ? 'text-[#EAB938]' : 'text-[#5E675C]'}`}
                        />
                        {item.label}
                      </span>
                      {typeof item.count === 'number' && (
                        <span
                          className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                            active ? 'bg-white/15 text-[#EAB938]' : 'bg-[#F1EFE9] text-[#5E675C]'
                          }`}
                        >
                          {item.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-[#F1EFE9] pt-4 text-[11px] text-[#5E675C]">
                <div className="font-semibold text-[#0E310B]">Storage Mode</div>
                <p className="mt-1 leading-relaxed">
                  Changes apply instantly across all 6 website pages and save locally in this
                  browser. Ready to connect to Supabase/cloud DB for multi-staff login.
                </p>
              </div>
            </div>
          </aside>

          {/* Main Workspace Panel */}
          <div className="lg:col-span-9">
            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-[#E3DFD6] bg-white p-5">
                    <div className="text-xs font-bold text-[#5E675C] uppercase">Our Products</div>
                    <div className="mt-2 font-display text-3xl font-extrabold text-[#0E310B]">
                      {state.beverages.length}
                    </div>
                    <div className="mt-1 text-xs text-[#1E5818]">
                      {state.beverages.filter((b) => b.unbsCertified).length} UNBS Certified
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E3DFD6] bg-white p-5">
                    <div className="text-xs font-bold text-[#5E675C] uppercase">Open Positions</div>
                    <div className="mt-2 font-display text-3xl font-extrabold text-[#0E310B]">
                      {state.jobs.filter((j) => j.isOpen !== false).length}
                    </div>
                    <div className="mt-1 text-xs text-[#5E675C]">
                      of {state.jobs.length} total listings
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#E3DFD6] bg-white p-5">
                    <div className="text-xs font-bold text-[#5E675C] uppercase">Map Locations</div>
                    <div className="mt-2 font-display text-3xl font-extrabold text-[#0E310B]">
                      {state.branches.length}
                    </div>
                    <div className="mt-1 text-xs text-[#5E675C]">Active GPS map pins</div>
                  </div>

                  <div className="rounded-2xl border border-[#E3DFD6] bg-white p-5">
                    <div className="text-xs font-bold text-[#5E675C] uppercase">Live Notices</div>
                    <div className="mt-2 font-display text-3xl font-extrabold text-[#0E310B]">
                      {state.announcements.filter((a) => a.active).length}
                    </div>
                    <div className="mt-1 text-xs text-[#5E675C]">Shown on Homepage</div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="rounded-2xl border border-[#E3DFD6] bg-white p-6">
                  <h2 className="font-display text-lg font-bold text-[#0E310B]">
                    Quick Management Actions
                  </h2>
                  <p className="mt-1 text-xs text-[#5E675C]">
                    Last updated: {new Date(state.lastUpdated).toLocaleString()}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('beverages');
                        setEditingDrink(createEmptyBeverage());
                      }}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0E310B] px-4 py-3 text-xs font-bold text-white hover:bg-[#1E5818]"
                    >
                      <Plus className="h-4 w-4 text-[#EAB938]" />
                      Add New Drink
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('jobs');
                        setEditingJob(createEmptyJob());
                      }}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0E310B] px-4 py-3 text-xs font-bold text-white hover:bg-[#1E5818]"
                    >
                      <Plus className="h-4 w-4 text-[#EAB938]" />
                      Post Job Opening
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('announcements');
                        setEditingNotice(createEmptyAnnouncement());
                      }}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0E310B] px-4 py-3 text-xs font-bold text-white hover:bg-[#1E5818]"
                    >
                      <Plus className="h-4 w-4 text-[#EAB938]" />
                      Post Promotion / Notice
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('branches');
                        setEditingBranch(createEmptyBranch());
                      }}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0E310B] px-4 py-3 text-xs font-bold text-white hover:bg-[#1E5818]"
                    >
                      <Plus className="h-4 w-4 text-[#EAB938]" />
                      Add Branch Pin
                    </button>
                  </div>
                </div>

                {/* Backup / Restore */}
                <div className="rounded-2xl border border-[#E3DFD6] bg-white p-6">
                  <h2 className="font-display text-lg font-bold text-[#0E310B]">
                    Backup, Restore &amp; Reset
                  </h2>
                  <p className="mt-1 text-xs text-[#5E675C]">
                    Download all website data as JSON to share across staff computers, restore a
                    previous backup, or reset to the original Parombo sample dataset.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#0E310B] bg-white px-4 py-2.5 text-xs font-bold text-[#0E310B] hover:bg-[#F8F7F4]"
                    >
                      <Download className="h-4 w-4" />
                      Export JSON Backup
                    </button>

                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-xs font-bold text-[#353D34] hover:border-[#0E310B]">
                      <Upload className="h-4 w-4" />
                      Import JSON Backup
                      <input
                        type="file"
                        accept="application/json"
                        onChange={handleImportFile}
                        className="hidden"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#C21C22]/30 bg-[#C21C22]/5 px-4 py-2.5 text-xs font-bold text-[#C21C22] hover:bg-[#C21C22] hover:text-white"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset to Defaults
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: BEVERAGE BRANDS */}
            {activeTab === 'beverages' && (
              <div className="rounded-2xl border border-[#E3DFD6] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EFE9] pb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0E310B]">
                      Our Products ({state.beverages.length})
                    </h2>
                    <p className="text-xs text-[#5E675C]">
                      Add, update, or remove products shown on the Home page and Our Products page.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingDrink(createEmptyBeverage())}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0E310B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1E5818]"
                  >
                    <Plus className="h-4 w-4 text-[#EAB938]" />
                    Add New Drink
                  </button>
                </div>

                <div className="mt-5 divide-y divide-[#F1EFE9]">
                  {state.beverages.map((drink) => (
                    <div
                      key={drink.id}
                      className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-16 w-14 shrink-0 items-center justify-center rounded-xl bg-[#F8F7F4] p-1.5">
                          <img
                            src={drink.image}
                            alt={drink.name}
                            className="h-full w-auto object-contain"
                          />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-base font-bold text-[#0E310B]">
                              {drink.name}
                            </h3>
                            {drink.unbsCertified && (
                              <span className="inline-flex items-center gap-1 rounded bg-[#1E5818]/10 px-2 py-0.5 text-[10px] font-bold text-[#1E5818]">
                                UNBS Certified
                              </span>
                            )}
                            {drink.isFlagship && (
                              <span className="rounded bg-[#EAB938]/25 px-2 py-0.5 text-[10px] font-bold text-[#8A610C]">
                                Flagship
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-medium text-[#5E675C]">{drink.subtitle}</p>
                          <p className="mt-0.5 text-xs text-[#353D34]">{drink.tagline}</p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingDrink({ ...drink, tastingNotes: [...drink.tastingNotes], metrics: { ...drink.metrics } })}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D0C9BC] px-3 py-1.5 text-xs font-bold text-[#0E310B] hover:bg-[#F8F7F4]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Remove "${drink.name}" from the website?`)) {
                              deleteBeverage(drink.id);
                              notify(`Removed ${drink.name}`);
                            }
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#C21C22]/30 px-2.5 py-1.5 text-xs font-bold text-[#C21C22] hover:bg-[#C21C22] hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: JOBS & INTERNSHIPS */}
            {activeTab === 'jobs' && (
              <div className="rounded-2xl border border-[#E3DFD6] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EFE9] pb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0E310B]">
                      Jobs &amp; Industrial Training ({state.jobs.length})
                    </h2>
                    <p className="text-xs text-[#5E675C]">
                      Publish new vacancies, pause filled positions, or edit requirements for{' '}
                      <Link to="/careers" className="font-bold text-[#0E310B] underline">
                        /careers
                      </Link>
                      .
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingJob(createEmptyJob())}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0E310B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1E5818]"
                  >
                    <Plus className="h-4 w-4 text-[#EAB938]" />
                    Post New Opening
                  </button>
                </div>

                <div className="mt-5 divide-y divide-[#F1EFE9]">
                  {state.jobs.map((job) => {
                    const isOpen = job.isOpen !== false;
                    return (
                      <div
                        key={job.id}
                        className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                                isOpen
                                  ? 'bg-[#1E5818]/12 text-[#1E5818]'
                                  : 'bg-[#5E675C]/15 text-[#5E675C]'
                              }`}
                            >
                              {isOpen ? 'Open / Live' : 'Closed / Hidden'}
                            </span>
                            <span className="rounded bg-[#F1EFE9] px-2 py-0.5 text-[10px] font-bold text-[#353D34]">
                              {job.department}
                            </span>
                          </div>
                          <h3 className="mt-1.5 font-display text-base font-bold text-[#0E310B]">
                            {job.title}
                          </h3>
                          <p className="text-xs text-[#5E675C]">
                            {job.location} · {job.employmentType} · {job.experience}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              toggleJobOpen(job.id);
                              notify(isOpen ? `Closed "${job.title}"` : `Re-opened "${job.title}"`);
                            }}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D0C9BC] px-3 py-1.5 text-xs font-bold text-[#353D34] hover:bg-[#F8F7F4]"
                          >
                            {isOpen ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                            {isOpen ? 'Close' : 'Re-open'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingJob({
                                ...job,
                                responsibilities: [...job.responsibilities],
                                requirements: [...job.requirements],
                              })
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D0C9BC] px-3 py-1.5 text-xs font-bold text-[#0E310B] hover:bg-[#F8F7F4]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Delete job "${job.title}"?`)) {
                                deleteJob(job.id);
                                notify(`Deleted "${job.title}"`);
                              }
                            }}
                            className="inline-flex cursor-pointer items-center rounded-lg border border-[#C21C22]/30 px-2.5 py-1.5 text-xs font-bold text-[#C21C22] hover:bg-[#C21C22] hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 4: ANNOUNCEMENTS & PROMOTIONS */}
            {activeTab === 'announcements' && (
              <div className="rounded-2xl border border-[#E3DFD6] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EFE9] pb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0E310B]">
                      Announcements &amp; Seasonal Promotions ({state.announcements.length})
                    </h2>
                    <p className="text-xs text-[#5E675C]">
                      Active notices appear immediately in the Updates banner on the Homepage.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingNotice(createEmptyAnnouncement())}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0E310B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1E5818]"
                  >
                    <Plus className="h-4 w-4 text-[#EAB938]" />
                    New Notice / Promo
                  </button>
                </div>

                <div className="mt-5 divide-y divide-[#F1EFE9]">
                  {state.announcements.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                              item.active
                                ? 'bg-[#1E5818]/12 text-[#1E5818]'
                                : 'bg-[#5E675C]/15 text-[#5E675C]'
                            }`}
                          >
                            {item.active ? 'Published' : 'Draft / Hidden'}
                          </span>
                          <span className="rounded bg-[#F1EFE9] px-2 py-0.5 text-[10px] font-bold text-[#0E310B]">
                            {item.category}
                          </span>
                          <span className="text-xs text-[#5E675C]">{item.date}</span>
                        </div>
                        <h3 className="mt-1.5 font-display text-base font-bold text-[#0E310B]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#353D34]">{item.summary}</p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            toggleAnnouncementActive(item.id);
                            notify(item.active ? 'Hidden from Homepage' : 'Published on Homepage');
                          }}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D0C9BC] px-3 py-1.5 text-xs font-bold text-[#353D34] hover:bg-[#F8F7F4]"
                        >
                          {item.active ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                          {item.active ? 'Hide' : 'Publish'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingNotice({ ...item })}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D0C9BC] px-3 py-1.5 text-xs font-bold text-[#0E310B] hover:bg-[#F8F7F4]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Delete "${item.title}"?`)) {
                              deleteAnnouncement(item.id);
                              notify('Deleted announcement');
                            }
                          }}
                          className="inline-flex cursor-pointer items-center rounded-lg border border-[#C21C22]/30 px-2.5 py-1.5 text-xs font-bold text-[#C21C22] hover:bg-[#C21C22] hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: BRANCHES & MAP PINS */}
            {activeTab === 'branches' && (
              <div className="rounded-2xl border border-[#E3DFD6] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EFE9] pb-4">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0E310B]">
                      Branches &amp; Road Map Pins ({state.branches.length})
                    </h2>
                    <p className="text-xs text-[#5E675C]">
                      Add or update regional depots with GPS coordinates to plot them live on the
                      Uganda corridor map.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingBranch(createEmptyBranch())}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0E310B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#1E5818]"
                  >
                    <Plus className="h-4 w-4 text-[#EAB938]" />
                    Add New Branch
                  </button>
                </div>

                <div className="mt-5 divide-y divide-[#F1EFE9]">
                  {state.branches.map((branch) => (
                    <div
                      key={branch.id}
                      className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-sm font-bold text-[#0E310B]">
                            {branch.name}
                          </h3>
                          <span className="rounded bg-[#F1EFE9] px-2 py-0.5 text-[10px] font-bold text-[#1E5818]">
                            {branch.regionLabel}
                          </span>
                          {branch.isHQ && (
                            <span className="rounded bg-[#EAB938] px-2 py-0.5 text-[10px] font-bold text-[#081C07]">
                              HQ
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-[#5E675C]">
                          {branch.role} · GPS: {branch.lat.toFixed(4)}° N, {branch.lng.toFixed(4)}° E
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingBranch({ ...branch })}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D0C9BC] px-3 py-1.5 text-xs font-bold text-[#0E310B] hover:bg-[#F8F7F4]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        {!branch.isHQ && (
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Remove branch "${branch.name}" from map?`)) {
                                deleteBranch(branch.id);
                                notify(`Removed ${branch.name}`);
                              }
                            }}
                            className="inline-flex cursor-pointer items-center rounded-lg border border-[#C21C22]/30 px-2.5 py-1.5 text-xs font-bold text-[#C21C22] hover:bg-[#C21C22] hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: COMPANY SETTINGS & STATS */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    updateCompany(companyDraft);
                    updateStats(statsDraft);
                    notify('Saved company profile, contacts & impact stats');
                  }}
                  className="rounded-2xl border border-[#E3DFD6] bg-white p-6 space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1EFE9] pb-4">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#0E310B]">
                        Company Details, Contacts &amp; UNBS Standing
                      </h2>
                      <p className="text-xs text-[#5E675C]">
                        Updates Navbar, Hero, Contact page, Careers instructions, and Footer
                        automatically.
                      </p>
                    </div>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0E310B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1E5818]"
                    >
                      <Save className="h-4 w-4 text-[#EAB938]" />
                      Save All Changes
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]">
                        Official Legal Name
                      </label>
                      <input
                        type="text"
                        value={companyDraft.legalName}
                        onChange={(e) =>
                          setCompanyDraft({ ...companyDraft, legalName: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]">
                        Proprietor / Director
                      </label>
                      <input
                        type="text"
                        value={companyDraft.director}
                        onChange={(e) =>
                          setCompanyDraft({ ...companyDraft, director: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]">
                        Primary Phone Line
                      </label>
                      <input
                        type="text"
                        value={companyDraft.phones[0] || ''}
                        onChange={(e) =>
                          setCompanyDraft({
                            ...companyDraft,
                            phones: [e.target.value, companyDraft.phones[1] || ''].filter(Boolean),
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]">
                        Secondary Phone Line
                      </label>
                      <input
                        type="text"
                        value={companyDraft.phones[1] || ''}
                        onChange={(e) =>
                          setCompanyDraft({
                            ...companyDraft,
                            phones: [companyDraft.phones[0] || '', e.target.value].filter(Boolean),
                          })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]">
                        Official Email Address
                      </label>
                      <input
                        type="email"
                        value={companyDraft.email}
                        onChange={(e) =>
                          setCompanyDraft({ ...companyDraft, email: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]">
                        WhatsApp Number (No +, e.g. 256781900336)
                      </label>
                      <input
                        type="text"
                        value={companyDraft.whatsappNumber}
                        onChange={(e) =>
                          setCompanyDraft({ ...companyDraft, whatsappNumber: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#0E310B]">
                        Physical Headquarters Address
                      </label>
                      <input
                        type="text"
                        value={companyDraft.hqAddress}
                        onChange={(e) =>
                          setCompanyDraft({ ...companyDraft, hqAddress: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]">
                        Facebook Page URL
                      </label>
                      <input
                        type="url"
                        value={companyDraft.socials?.facebook || ''}
                        onChange={(e) =>
                          setCompanyDraft({
                            ...companyDraft,
                            socials: {
                              facebook: e.target.value,
                              tiktok: companyDraft.socials?.tiktok || '',
                            },
                          })
                        }
                        placeholder="https://www.facebook.com/yourpage"
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]">
                        TikTok Profile URL
                      </label>
                      <input
                        type="url"
                        value={companyDraft.socials?.tiktok || ''}
                        onChange={(e) =>
                          setCompanyDraft({
                            ...companyDraft,
                            socials: {
                              facebook: companyDraft.socials?.facebook || '',
                              tiktok: e.target.value,
                            },
                          })
                        }
                        placeholder="https://www.tiktok.com/@oyomageneralstores"
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]">
                        UNBS Standard Code
                      </label>
                      <input
                        type="text"
                        value={companyDraft.unbsStandard}
                        onChange={(e) =>
                          setCompanyDraft({ ...companyDraft, unbsStandard: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#0E310B]">
                        UNBS Validity Note
                      </label>
                      <input
                        type="text"
                        value={companyDraft.unbsValidity}
                        onChange={(e) =>
                          setCompanyDraft({ ...companyDraft, unbsValidity: e.target.value })
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-3.5 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Impact Stats Editor */}
                  <div className="border-t border-[#F1EFE9] pt-5">
                    <h3 className="font-display text-base font-bold text-[#0E310B]">
                      Homepage Impact Metrics
                    </h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {statsDraft.map((stat, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-[#E3DFD6] bg-[#F8F7F4] p-4 space-y-2.5"
                        >
                          <div className="grid grid-cols-2 gap-2.5">
                            <div>
                              <label className="block text-[11px] font-bold text-[#5E675C]">
                                Value
                              </label>
                              <input
                                type="text"
                                value={stat.value}
                                onChange={(e) => {
                                  const next = [...statsDraft];
                                  next[idx] = { ...next[idx], value: e.target.value };
                                  setStatsDraft(next);
                                }}
                                className="mt-1 w-full rounded-md border border-[#D0C9BC] bg-white px-2.5 py-1.5 text-sm font-bold text-[#0E310B]"
                              />
                            </div>
                            <div>
                              <label className="block text-[11px] font-bold text-[#5E675C]">
                                Label
                              </label>
                              <input
                                type="text"
                                value={stat.label}
                                onChange={(e) => {
                                  const next = [...statsDraft];
                                  next[idx] = { ...next[idx], label: e.target.value };
                                  setStatsDraft(next);
                                }}
                                className="mt-1 w-full rounded-md border border-[#D0C9BC] bg-white px-2.5 py-1.5 text-xs font-semibold"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-[#5E675C]">
                              Short Description
                            </label>
                            <input
                              type="text"
                              value={stat.detail}
                              onChange={(e) => {
                                const next = [...statsDraft];
                                next[idx] = { ...next[idx], detail: e.target.value };
                                setStatsDraft(next);
                              }}
                              className="mt-1 w-full rounded-md border border-[#D0C9BC] bg-white px-2.5 py-1.5 text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL 1: ADD / EDIT BEVERAGE */}
      {editingDrink && (
        <BeverageEditorModal
          initial={editingDrink}
          onClose={() => setEditingDrink(null)}
          onSave={(drink) => {
            upsertBeverage(drink);
            setEditingDrink(null);
            notify(`Saved beverage "${drink.name}" — now live`);
          }}
        />
      )}

      {/* MODAL 2: ADD / EDIT JOB */}
      {editingJob && (
        <JobEditorModal
          initial={editingJob}
          onClose={() => setEditingJob(null)}
          onSave={(job) => {
            upsertJob(job);
            setEditingJob(null);
            notify(`Saved job opening "${job.title}" — now live on /careers`);
          }}
        />
      )}

      {/* MODAL 3: ADD / EDIT ANNOUNCEMENT */}
      {editingNotice && (
        <AnnouncementEditorModal
          initial={editingNotice}
          onClose={() => setEditingNotice(null)}
          onSave={(notice) => {
            upsertAnnouncement(notice);
            setEditingNotice(null);
            notify(`Saved notice "${notice.title}"`);
          }}
        />
      )}

      {/* MODAL 4: ADD / EDIT BRANCH */}
      {editingBranch && (
        <BranchEditorModal
          initial={editingBranch}
          onClose={() => setEditingBranch(null)}
          onSave={(branch) => {
            upsertBranch(branch);
            setEditingBranch(null);
            notify(`Saved branch "${branch.name}" — plotted live on map`);
          }}
        />
      )}
    </div>
  );
};

/* ---------- Empty Factory Helpers ---------- */

function createEmptyBeverage(): BeverageProduct {
  return {
    id: `drink-${Date.now()}`,
    name: '',
    subtitle: 'Alcoholic Kombucha Drink',
    tagline: '',
    category: 'ginger',
    unbsCertified: true,
    isFlagship: false,
    image: '/images/bottles/kabisa.png',
    pedestalBg: 'from-[#F5ECD8] to-[#EAE0C9]',
    accentColor: '#0E310B',
    badgeText: 'UNBS Certified',
    description: '',
    tastingNotes: ['Fresh Ginger', 'Smooth Fermentation', 'Crisp Finish'],
    serveTemp: 'Serve Chilled (4°C – 6°C)',
    packFormat: 'Sealed PET Retail Bottles · Wholesale Crates & Cartons',
    metrics: { botanicalSpice: 4, crispness: 4, bodyDepth: 4 },
  };
}

function createEmptyJob(): CmsJobOpening {
  return {
    id: `job-${Date.now()}`,
    title: '',
    department: 'Sales & Distribution',
    location: 'Parombo HQ (Nebbi District)',
    employmentType: 'Full-Time',
    experience: '1–2 Years Experience',
    featured: false,
    isOpen: true,
    summary: '',
    responsibilities: ['Deliver daily departmental targets with integrity and accuracy.'],
    requirements: ['Relevant diploma, certificate, or verifiable regional work experience.'],
  };
}

function createEmptyAnnouncement(): CmsAnnouncement {
  return {
    id: `notice-${Date.now()}`,
    title: '',
    category: 'Promotion',
    date: new Date().toLocaleDateString('en-UG', { month: 'short', year: 'numeric' }),
    summary: '',
    active: true,
  };
}

function createEmptyBranch(): BranchLocation {
  return {
    id: `branch-${Date.now()}`,
    name: '',
    region: 'west-nile',
    regionLabel: 'West Nile Hub',
    role: 'Regional Wholesale Depot',
    addressNote: '',
    corridorNote: 'Connected to Parombo HQ distribution fleet',
    isHQ: false,
    lat: 2.25,
    lng: 32.9,
  };
}

/* ---------- Modal Editor Components ---------- */

const BeverageEditorModal: React.FC<{
  initial: BeverageProduct;
  onClose: () => void;
  onSave: (item: BeverageProduct) => void;
}> = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState<BeverageProduct>(initial);
  const [notesText, setNotesText] = useState(initial.tastingNotes.join(', '));

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <ModalShell title={initial.name ? `Edit ${initial.name}` : 'Add New Beverage'} onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({
            ...form,
            tastingNotes: notesText
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean),
          });
        }}
        className="space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Brand Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Kabisa Gold Reserve"
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Subtitle *</label>
            <input
              type="text"
              required
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0E310B]">Short Tagline *</label>
          <input
            type="text"
            required
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            placeholder="One crisp sentence shown on the product card..."
            className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Category</label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as BeverageProduct['category'] })
              }
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            >
              <option value="ginger">Ginger &amp; Spiced</option>
              <option value="bold">Bold &amp; Crisp</option>
              <option value="fruity">Berry &amp; Social</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Badge Label</label>
            <input
              type="text"
              value={form.badgeText}
              onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            />
          </div>
          <div className="flex items-end gap-4 pb-2">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0E310B]">
              <input
                type="checkbox"
                checked={form.unbsCertified}
                onChange={(e) => setForm({ ...form, unbsCertified: e.target.checked })}
              />
              UNBS Certified
            </label>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">
              Bottle Image Path or URL
            </label>
            <input
              type="text"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">
              Or Upload Bottle Photo (PNG/JPG)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="mt-1 block w-full rounded-lg border border-dashed border-[#D0C9BC] px-3 py-1.5 text-xs"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0E310B]">
            Tasting Notes (comma separated)
          </label>
          <input
            type="text"
            value={notesText}
            onChange={(e) => setNotesText(e.target.value)}
            className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0E310B]">Full Description *</label>
          <textarea
            rows={3}
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-[#D0C9BC] px-4 py-2 text-xs font-bold text-[#353D34]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-[#0E310B] px-5 py-2 text-xs font-bold text-white hover:bg-[#1E5818]"
          >
            Save Beverage
          </button>
        </div>
      </form>
    </ModalShell>
  );
};

const JobEditorModal: React.FC<{
  initial: CmsJobOpening;
  onClose: () => void;
  onSave: (item: CmsJobOpening) => void;
}> = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState<CmsJobOpening>(initial);
  const [respText, setRespText] = useState(initial.responsibilities.join('\n'));
  const [reqText, setReqText] = useState(initial.requirements.join('\n'));

  return (
    <ModalShell title={initial.title ? `Edit ${initial.title}` : 'Post New Job Opening'} onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({
            ...form,
            responsibilities: respText
              .split('\n')
              .map((s) => s.trim())
              .filter(Boolean),
            requirements: reqText
              .split('\n')
              .map((s) => s.trim())
              .filter(Boolean),
          });
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-[#0E310B]">Job Title *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g., Branch Cashier — Arua City"
            className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Department</label>
            <select
              value={form.department}
              onChange={(e) =>
                setForm({ ...form, department: e.target.value as JobDepartment })
              }
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            >
              <option>Production &amp; Quality</option>
              <option>Finance &amp; Admin</option>
              <option>Sales &amp; Distribution</option>
              <option>Logistics &amp; Fleet</option>
              <option>Internships &amp; Industrial Training</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Employment Type</label>
            <select
              value={form.employmentType}
              onChange={(e) =>
                setForm({
                  ...form,
                  employmentType: e.target.value as CmsJobOpening['employmentType'],
                })
              }
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            >
              <option>Full-Time</option>
              <option>Contract</option>
              <option>Internship / Attachment</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Duty Station / Town *</label>
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Experience Level</label>
            <input
              type="text"
              value={form.experience}
              onChange={(e) => setForm({ ...form, experience: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0E310B]">Role Summary *</label>
          <textarea
            rows={2}
            required
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">
              Responsibilities (one per line)
            </label>
            <textarea
              rows={4}
              value={respText}
              onChange={(e) => setRespText(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">
              Qualifications (one per line)
            </label>
            <textarea
              rows={4}
              value={reqText}
              onChange={(e) => setReqText(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-xs"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-4">
            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0E310B]">
              <input
                type="checkbox"
                checked={form.isOpen !== false}
                onChange={(e) => setForm({ ...form, isOpen: e.target.checked })}
              />
              Open on Careers Page
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0E310B]">
              <input
                type="checkbox"
                checked={Boolean(form.featured)}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              Feature on Homepage
            </label>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-[#D0C9BC] px-4 py-2 text-xs font-bold text-[#353D34]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-[#0E310B] px-5 py-2 text-xs font-bold text-white hover:bg-[#1E5818]"
            >
              Publish Opening
            </button>
          </div>
        </div>
      </form>
    </ModalShell>
  );
};

const AnnouncementEditorModal: React.FC<{
  initial: CmsAnnouncement;
  onClose: () => void;
  onSave: (item: CmsAnnouncement) => void;
}> = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState<CmsAnnouncement>(initial);

  return (
    <ModalShell
      title={initial.title ? 'Edit Notice / Promotion' : 'Post New Notice or Promotion'}
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave(form);
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-[#0E310B]">Headline *</label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g., Festive Kabisa Kombucha Wholesale Season"
            className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Category</label>
            <select
              value={form.category}
              onChange={(e) =>
                setForm({ ...form, category: e.target.value as CmsAnnouncement['category'] })
              }
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            >
              <option>Promotion</option>
              <option>Quality &amp; UNBS</option>
              <option>Careers</option>
              <option>Expansion</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Date / Tag</label>
            <input
              type="text"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0E310B]">Summary *</label>
          <textarea
            rows={3}
            required
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
          />
        </div>

        <div className="flex items-center justify-between pt-2">
          <label className="inline-flex items-center gap-2 text-xs font-bold text-[#0E310B]">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
            />
            Publish Live on Homepage
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-[#D0C9BC] px-4 py-2 text-xs font-bold text-[#353D34]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-[#0E310B] px-5 py-2 text-xs font-bold text-white hover:bg-[#1E5818]"
            >
              Save Notice
            </button>
          </div>
        </div>
      </form>
    </ModalShell>
  );
};

const BranchEditorModal: React.FC<{
  initial: BranchLocation;
  onClose: () => void;
  onSave: (item: BranchLocation) => void;
}> = ({ initial, onClose, onSave }) => {
  const [form, setForm] = useState<BranchLocation>(initial);

  const regionLabelMap: Record<BranchLocation['region'], string> = {
    'west-nile': 'West Nile Hub',
    'mid-west': 'Albertine & Mid-West',
    eastern: 'Eastern Uganda',
    'cross-border': 'Cross-Border Trade',
  };

  return (
    <ModalShell
      title={initial.name ? `Edit ${initial.name}` : 'Add Branch to Distribution Map'}
      onClose={onClose}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave({
            ...form,
            regionLabel: regionLabelMap[form.region],
          });
        }}
        className="space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Town / Branch Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Lira City"
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">Region</label>
            <select
              value={form.region}
              onChange={(e) =>
                setForm({ ...form, region: e.target.value as BranchLocation['region'] })
              }
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            >
              <option value="west-nile">West Nile Hub</option>
              <option value="mid-west">Albertine &amp; Mid-West</option>
              <option value="eastern">Eastern Uganda</option>
              <option value="cross-border">Cross-Border Trade</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0E310B]">Branch Role *</label>
          <input
            type="text"
            required
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            placeholder="e.g., Northern Wholesale Distribution Branch"
            className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0E310B]">Address / Location Note *</label>
          <input
            type="text"
            required
            value={form.addressNote}
            onChange={(e) => setForm({ ...form, addressNote: e.target.value })}
            className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0E310B]">Corridor Route Note</label>
          <input
            type="text"
            value={form.corridorNote}
            onChange={(e) => setForm({ ...form, corridorNote: e.target.value })}
            className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">GPS Latitude *</label>
            <input
              type="number"
              step="0.0001"
              required
              value={form.lat}
              onChange={(e) => setForm({ ...form, lat: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0E310B]">GPS Longitude *</label>
            <input
              type="number"
              step="0.0001"
              required
              value={form.lng}
              onChange={(e) => setForm({ ...form, lng: Number(e.target.value) })}
              className="mt-1 w-full rounded-lg border border-[#D0C9BC] px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg border border-[#D0C9BC] px-4 py-2 text-xs font-bold text-[#353D34]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-[#0E310B] px-5 py-2 text-xs font-bold text-white hover:bg-[#1E5818]"
          >
            Save &amp; Plot on Map
          </button>
        </div>
      </form>
    </ModalShell>
  );
};

const ModalShell: React.FC<{
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ title, onClose, children }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#081C07]/75 p-4 backdrop-blur-xs"
    role="dialog"
    aria-modal="true"
    onClick={onClose}
  >
    <div
      className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E3DFD6] bg-white p-6 shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="mb-4 flex items-center justify-between border-b border-[#F1EFE9] pb-3">
        <h3 className="font-display text-lg font-bold text-[#0E310B]">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#F1EFE9] text-[#0E310B] hover:bg-[#0E310B] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      {children}
    </div>
  </div>
);
