import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  BEVERAGES,
  BRANCH_LOCATIONS,
  BeverageProduct,
  BranchLocation,
  COMPANY_INFO,
  IMPACT_STATS,
} from '../data/ogsData';
import { JOB_OPENINGS, JobOpening } from '../data/careersData';

export interface CompanyInfoState {
  legalName: string;
  shortName: string;
  director: string;
  hqAddress: string;
  postalAddress: string;
  phones: string[];
  whatsappNumber: string;
  email: string;
  unbsStandard: string;
  unbsValidity: string;
  hqCoords: { lat: number; lng: number };
  socials: {
    facebook: string;
    tiktok: string;
  };
}

export interface ImpactStatItem {
  value: string;
  label: string;
  detail: string;
}

export interface CmsJobOpening extends JobOpening {
  isOpen?: boolean;
}

export interface CmsAnnouncement {
  id: string;
  title: string;
  category: 'Promotion' | 'Quality & UNBS' | 'Careers' | 'Expansion';
  date: string;
  summary: string;
  active: boolean;
}

export interface CmsState {
  company: CompanyInfoState;
  stats: ImpactStatItem[];
  beverages: BeverageProduct[];
  branches: BranchLocation[];
  jobs: CmsJobOpening[];
  announcements: CmsAnnouncement[];
  lastUpdated: string;
}

const DEFAULT_ANNOUNCEMENTS: CmsAnnouncement[] = [
  {
    id: 'festive-wholesale',
    title: 'Seasonal Crate Wholesale & Regional Distributor Supply Open',
    category: 'Promotion',
    date: 'Trade Notice',
    summary:
      'Wholesale stockists and regional depots across West Nile, Bunyoro, Tooro, and Teso can schedule bulk crate deliveries straight from Parombo HQ.',
    active: true,
  },
  {
    id: 'cross-border-supply',
    title: 'Active Supply Across 13+ Ugandan Towns & Border Gateways',
    category: 'Expansion',
    date: 'Distribution',
    summary:
      'Consistent beverage and general merchandise availability across Parombo, Nebbi, Paidha, Goli, Panyimur, Dei, Pakwach, Arua, Masindi, Fort Portal, and Soroti.',
    active: true,
  },
  {
    id: 'industrial-training-intake',
    title: 'Vocational Industrial Training & Field Attachment Applications',
    category: 'Careers',
    date: 'Ongoing Intake',
    summary:
      'Students from recognized technical institutes and universities (Plumbing, Electrical, Food Science, Accounting) may submit placement letters to OGS HR.',
    active: true,
  },
];

const STORAGE_KEY = 'ogs_cms_state_v3';

const getInitialDefaultState = (): CmsState => ({
  company: {
    ...COMPANY_INFO,
    phones: [...COMPANY_INFO.phones],
    hqCoords: { ...COMPANY_INFO.hqCoords },
    socials: { ...COMPANY_INFO.socials },
  },
  stats: IMPACT_STATS.map((s) => ({ ...s })),
  beverages: BEVERAGES.map((b) => ({
    ...b,
    tastingNotes: [...b.tastingNotes],
    metrics: { ...b.metrics },
  })),
  branches: BRANCH_LOCATIONS.map((br) => ({ ...br })),
  jobs: JOB_OPENINGS.map((j) => ({
    ...j,
    responsibilities: [...j.responsibilities],
    requirements: [...j.requirements],
    isOpen: true,
  })),
  announcements: DEFAULT_ANNOUNCEMENTS.map((a) => ({ ...a })),
  lastUpdated: new Date().toISOString(),
});

interface CmsContextValue {
  state: CmsState;
  updateCompany: (company: CompanyInfoState) => void;
  updateStats: (stats: ImpactStatItem[]) => void;
  upsertBeverage: (beverage: BeverageProduct) => void;
  deleteBeverage: (id: string) => void;
  upsertJob: (job: CmsJobOpening) => void;
  toggleJobOpen: (id: string) => void;
  deleteJob: (id: string) => void;
  upsertBranch: (branch: BranchLocation) => void;
  deleteBranch: (id: string) => void;
  upsertAnnouncement: (item: CmsAnnouncement) => void;
  toggleAnnouncementActive: (id: string) => void;
  deleteAnnouncement: (id: string) => void;
  importStateJson: (rawJson: string) => { ok: boolean; error?: string };
  resetToDefaults: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<CmsState>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<CmsState>;
        const defaults = getInitialDefaultState();
        return {
          company: parsed.company
            ? {
                ...defaults.company,
                ...parsed.company,
                socials: {
                  ...defaults.company.socials,
                  ...(parsed.company.socials ?? {}),
                },
              }
            : defaults.company,
          stats: Array.isArray(parsed.stats) && parsed.stats.length ? parsed.stats : defaults.stats,
          beverages:
            Array.isArray(parsed.beverages) && parsed.beverages.length
              ? parsed.beverages
              : defaults.beverages,
          branches:
            Array.isArray(parsed.branches) && parsed.branches.length
              ? parsed.branches
              : defaults.branches,
          jobs: Array.isArray(parsed.jobs) ? parsed.jobs : defaults.jobs,
          announcements: Array.isArray(parsed.announcements)
            ? parsed.announcements
            : defaults.announcements,
          lastUpdated: parsed.lastUpdated ?? defaults.lastUpdated,
        };
      }
    } catch {
      // fall back to defaults if localStorage is unavailable or malformed
    }
    return getInitialDefaultState();
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const touch = (updater: (prev: CmsState) => Omit<CmsState, 'lastUpdated'>) => {
    setState((prev) => ({
      ...updater(prev),
      lastUpdated: new Date().toISOString(),
    }));
  };

  const updateCompany = (company: CompanyInfoState) =>
    touch((prev) => ({ ...prev, company }));

  const updateStats = (stats: ImpactStatItem[]) =>
    touch((prev) => ({ ...prev, stats }));

  const upsertBeverage = (beverage: BeverageProduct) =>
    touch((prev) => {
      const exists = prev.beverages.some((b) => b.id === beverage.id);
      return {
        ...prev,
        beverages: exists
          ? prev.beverages.map((b) => (b.id === beverage.id ? beverage : b))
          : [beverage, ...prev.beverages],
      };
    });

  const deleteBeverage = (id: string) =>
    touch((prev) => ({
      ...prev,
      beverages: prev.beverages.filter((b) => b.id !== id),
    }));

  const upsertJob = (job: CmsJobOpening) =>
    touch((prev) => {
      const exists = prev.jobs.some((j) => j.id === job.id);
      return {
        ...prev,
        jobs: exists
          ? prev.jobs.map((j) => (j.id === job.id ? job : j))
          : [job, ...prev.jobs],
      };
    });

  const toggleJobOpen = (id: string) =>
    touch((prev) => ({
      ...prev,
      jobs: prev.jobs.map((j) =>
        j.id === id ? { ...j, isOpen: j.isOpen === false ? true : false } : j
      ),
    }));

  const deleteJob = (id: string) =>
    touch((prev) => ({
      ...prev,
      jobs: prev.jobs.filter((j) => j.id !== id),
    }));

  const upsertBranch = (branch: BranchLocation) =>
    touch((prev) => {
      const exists = prev.branches.some((b) => b.id === branch.id);
      return {
        ...prev,
        branches: exists
          ? prev.branches.map((b) => (b.id === branch.id ? branch : b))
          : [...prev.branches, branch],
      };
    });

  const deleteBranch = (id: string) =>
    touch((prev) => ({
      ...prev,
      branches: prev.branches.filter((b) => b.id !== id),
    }));

  const upsertAnnouncement = (item: CmsAnnouncement) =>
    touch((prev) => {
      const exists = prev.announcements.some((a) => a.id === item.id);
      return {
        ...prev,
        announcements: exists
          ? prev.announcements.map((a) => (a.id === item.id ? item : a))
          : [item, ...prev.announcements],
      };
    });

  const toggleAnnouncementActive = (id: string) =>
    touch((prev) => ({
      ...prev,
      announcements: prev.announcements.map((a) =>
        a.id === id ? { ...a, active: !a.active } : a
      ),
    }));

  const deleteAnnouncement = (id: string) =>
    touch((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((a) => a.id !== id),
    }));

  const importStateJson = (rawJson: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(rawJson) as Partial<CmsState>;
      if (!parsed || typeof parsed !== 'object' || !parsed.company || !Array.isArray(parsed.beverages)) {
        return { ok: false, error: 'Invalid OGS CMS backup file format.' };
      }
      const defaults = getInitialDefaultState();
      setState({
        company: parsed.company,
        stats: Array.isArray(parsed.stats) ? parsed.stats : defaults.stats,
        beverages: parsed.beverages,
        branches: Array.isArray(parsed.branches) ? parsed.branches : defaults.branches,
        jobs: Array.isArray(parsed.jobs) ? parsed.jobs : defaults.jobs,
        announcements: Array.isArray(parsed.announcements)
          ? parsed.announcements
          : defaults.announcements,
        lastUpdated: new Date().toISOString(),
      });
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON file. Please verify the file is valid JSON.' };
    }
  };

  const resetToDefaults = () => {
    const fresh = getInitialDefaultState();
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <CmsContext.Provider
      value={{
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
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export const useCms = (): CmsContextValue => {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return ctx;
};
