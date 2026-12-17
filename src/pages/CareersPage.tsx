import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  GraduationCap,
  ShieldCheck,
  Search,
  Send,
  Mail,
  FileText,
  X,
  CheckCircle2,
  MessageSquare,
  Building2,
  AlertCircle,
  Plus,
  Minus,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useCms, CmsJobOpening } from '../context/CmsContext';
import {
  CAREER_HIGHLIGHTS,
  INTERNSHIP_TRACKS,
  JobDepartment,
} from '../data/careersData';

const DEPARTMENTS: Array<'All' | JobDepartment> = [
  'All',
  'Production & Quality',
  'Finance & Admin',
  'Sales & Distribution',
  'Logistics & Fleet',
  'Internships & Industrial Training',
];

export const CareersPage: React.FC = () => {
  const {
    state: { jobs, company },
  } = useCms();
  const [selectedDept, setSelectedDept] = useState<'All' | JobDepartment>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('accountant-hq');

  const openJobs = useMemo(() => jobs.filter((j) => j.isOpen !== false), [jobs]);

  const [applyingRole, setApplyingRole] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredBranch, setPreferredBranch] = useState('Parombo HQ (Nebbi District)');
  const [qualification, setQualification] = useState('');
  const [cvFileName, setCvFileName] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return openJobs.filter((job) => {
      const matchesDept = selectedDept === 'All' || job.department === selectedDept;
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [openJobs, selectedDept, searchQuery]);

  const openApplication = (roleTitle: string) => {
    setApplyingRole(roleTitle);
    setSubmitted(false);
  };

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildEmailHref = () => {
    const subject = `Job Application: ${applyingRole || 'General Talent Pool'} — ${fullName}`;
    const body =
      `Dear Human Resource Office, Oyoma General Stores (U) Ltd,\n\n` +
      `I am applying for: ${applyingRole || 'General Talent Pool'}\n` +
      `Full Name: ${fullName}\n` +
      `Phone / WhatsApp: ${phone}\n` +
      `Email: ${email}\n` +
      `Preferred Duty Station: ${preferredBranch}\n` +
      `Qualification / Institution: ${qualification}\n` +
      (cvFileName ? `Selected CV Document (please attach before sending): ${cvFileName}\n` : '') +
      `\nApplication Summary:\n${coverNote}\n\n` +
      `Warm regards,\n${fullName}`;
    return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const buildWhatsAppHref = () => {
    const msg =
      `Hello Oyoma General Stores HR Desk,\n` +
      `I have submitted an application for: ${applyingRole || 'General Talent Pool'}\n` +
      `Name: ${fullName}\n` +
      `Qualification: ${qualification}\n` +
      `Preferred Location: ${preferredBranch}\n` +
      `Phone: ${phone}`;
    return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <>
      <PageHeader
        breadcrumb="Careers & Internships"
        eyebrow="Careers at Oyoma General Stores (U) Ltd"
        title="Build Your Career With West Nile's Leading Manufacturer"
        description="With ~500 direct staff at our Parombo facility and across 13+ Ugandan branches, we hire skilled professionals, plant technicians, drivers, commercial staff, and vocational interns."
        rightSlot={
          <div className="rounded-xl border border-[#EAB938]/35 bg-[#154211] p-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAB938] text-[#081C07]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-bold tracking-wide text-[#EAB938] uppercase">
                  Transparent Recruitment
                </div>
                <p className="mt-1 text-sm font-bold text-white">
                  Zero Application Fees — Always Merit-Based
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  Apply online, email{' '}
                  <span className="font-semibold text-[#F4D271]">{company.email}</span>, or
                  deliver applications to Parombo HQ ({company.postalAddress}).
                </p>
              </div>
            </div>
          </div>
        }
      />

      {/* Highlights Bar */}
      <section className="border-b border-[#E3DFD6] bg-[#F1EFE9] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {CAREER_HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <div className="font-display text-3xl font-extrabold text-[#0E310B]">
                  {item.value}
                </div>
                <div className="mt-1 text-sm font-bold text-[#1E5818]">{item.label}</div>
                <p className="mt-1 text-xs leading-relaxed text-[#5E675C]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles & Talent Portal */}
      <section id="openings" className="bg-[#F8F7F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-wider text-[#1E5818] uppercase">
                Opportunities &amp; Talent Pool
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0E310B] sm:text-4xl">
                Explore Roles Across OGS
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#353D34] sm:text-base">
                Filter by department or search by town (Parombo, Nebbi, Arua, Paidha, Masindi, Fort
                Portal, Soroti) to review qualifications and apply.
              </p>
            </div>

            <button
              type="button"
              onClick={() => openApplication('General Spontaneous Application (Talent Pool)')}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#0E310B] bg-white px-5 py-3 text-xs font-bold text-[#0E310B] transition-colors hover:bg-[#0E310B] hover:text-white"
            >
              <Send className="h-3.5 w-3.5 text-[#A87914]" />
              Submit General CV / Talent Pool
            </button>
          </div>

          {/* Search & Department Filters */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#5E675C]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by job title, skill, or town (e.g., Accountant, Arua)..."
                className="w-full rounded-lg border border-[#D0C9BC] bg-white py-3 pr-4 pl-11 text-sm text-[#181C17] placeholder:text-[#5E675C]/70 focus:border-[#0E310B] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    selectedDept === dept
                      ? 'bg-[#0E310B] text-white'
                      : 'border border-[#D0C9BC] bg-white text-[#353D34] hover:border-[#0E310B]/50'
                  }`}
                >
                  {dept === 'All' ? `All Opportunities (${openJobs.length})` : dept}
                </button>
              ))}
            </div>
          </div>

          {/* Job Accordion Cards */}
          <div className="mt-8 space-y-4">
            {filteredJobs.length === 0 ? (
              <div className="rounded-2xl border border-[#E3DFD6] bg-white p-10 text-center">
                <p className="font-display text-xl font-bold text-[#0E310B]">
                  No matching roles found for &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="mt-2 text-sm text-[#5E675C]">
                  You can still submit a spontaneous application to join our regional talent pool.
                </p>
                <button
                  type="button"
                  onClick={() => openApplication('General Spontaneous Application (Talent Pool)')}
                  className="mt-5 inline-flex cursor-pointer items-center rounded-lg bg-[#0E310B] px-6 py-2.5 text-xs font-bold text-white"
                >
                  Submit General Application
                </button>
              </div>
            ) : (
              filteredJobs.map((job: CmsJobOpening) => {
                const isExpanded = expandedId === job.id;
                return (
                  <article
                    key={job.id}
                    className={`overflow-hidden rounded-2xl border transition-all ${
                      isExpanded
                        ? 'border-[#0E310B]/35 bg-white shadow-sm'
                        : 'border-[#E3DFD6] bg-white hover:border-[#0E310B]/35'
                    }`}
                  >
                    <div
                      onClick={() => setExpandedId(isExpanded ? null : job.id)}
                      className="flex cursor-pointer flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-[#0E310B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#0E310B]">
                            {job.department}
                          </span>
                          <span
                            className={`rounded px-2.5 py-0.5 text-[11px] font-bold ${
                              job.employmentType === 'Internship / Attachment'
                                ? 'bg-[#EAB938]/25 text-[#8A610C]'
                                : 'bg-[#1E5818]/12 text-[#1E5818]'
                            }`}
                          >
                            {job.employmentType}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-bold text-[#0E310B]">
                          {job.title}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-medium text-[#5E675C]">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-[#A87914]" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#1E5818]" />
                            {job.experience}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openApplication(job.title);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#0E310B] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1E5818]"
                        >
                          Apply Now
                        </button>
                        <button
                          type="button"
                          aria-label={isExpanded ? 'Collapse role details' : 'Expand role details'}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#E3DFD6] text-[#0E310B] hover:bg-[#F1EFE9]"
                        >
                          {isExpanded ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-[#F1EFE9] bg-[#F8F7F4] px-6 pt-5 pb-6">
                        <p className="text-sm leading-relaxed text-[#353D34]">{job.summary}</p>

                        <div className="mt-6 grid gap-6 md:grid-cols-2">
                          <div>
                            <h4 className="text-xs font-bold tracking-wider text-[#0E310B] uppercase">
                              Key Responsibilities
                            </h4>
                            <ul className="mt-3 space-y-2 text-sm text-[#353D34]">
                              {job.responsibilities.map((r) => (
                                <li key={r} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A12A]" />
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-xs font-bold tracking-wider text-[#0E310B] uppercase">
                              Qualifications &amp; Requirements
                            </h4>
                            <ul className="mt-3 space-y-2 text-sm text-[#353D34]">
                              {job.requirements.map((req) => (
                                <li key={req} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E5818]" />
                                  <span>{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Industrial Training & Vocational Internships */}
      <section className="bg-[#0E310B] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded bg-[#154211] px-3 py-1 text-xs font-bold text-[#EAB938] uppercase">
                <GraduationCap className="h-3.5 w-3.5" />
                Youth Skills Development
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Industrial Training &amp; Technical Internships
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                Oyoma General Stores (U) Ltd welcomes Ugandan vocational and university students for
                supervised field attachments — including trainees from{' '}
                <strong className="font-semibold text-[#F4D271]">Ora Technical Institute</strong>{' '}
                and regional technical colleges across engineering, plant maintenance, quality
                control, and accounting.
              </p>
              <button
                type="button"
                onClick={() => openApplication('Industrial Training & Vocational Field Attachment')}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#EAB938] px-6 py-3.5 text-xs font-bold text-[#081C07] transition-colors hover:bg-[#F4D271]"
              >
                <GraduationCap className="h-4 w-4" />
                Apply for Industrial Training
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {INTERNSHIP_TRACKS.map((item) => (
                <div
                  key={item.track}
                  className="rounded-xl border border-white/15 bg-[#154211] p-6"
                >
                  <Briefcase className="h-5 w-5 text-[#EAB938]" />
                  <h3 className="mt-3.5 font-display text-base font-bold text-white">
                    {item.track}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Official Application Channels & Anti-Fraud Notice */}
      <section className="bg-[#F1EFE9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#1E5818] uppercase">
              Application Channels
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0E310B]">
              Three Official Ways to Apply
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E3DFD6] bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E310B] text-[#EAB938]">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0E310B]">
                1. Online Portal
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#353D34]">
                Select any opening above and complete our guided application form to format and
                dispatch your details directly to OGS HR.
              </p>
            </div>

            <div className="rounded-2xl border border-[#E3DFD6] bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E310B] text-[#EAB938]">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0E310B]">
                2. Direct Email
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#353D34]">
                Send your application letter, updated CV, and academic transcripts in one PDF to{' '}
                <a
                  href={`mailto:${company.email}`}
                  className="font-bold text-[#0E310B] underline underline-offset-4 hover:text-[#1E5818]"
                >
                  {company.email}
                </a>
                .
              </p>
            </div>

            <div className="rounded-2xl border border-[#E3DFD6] bg-white p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0E310B] text-[#EAB938]">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0E310B]">
                3. Hand Delivery / Post
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#353D34]">
                Address physical applications to the Human Resource Manager, {company.hqAddress}{' '}
                ({company.postalAddress}).
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3.5 rounded-xl border border-[#C21C22]/30 bg-[#C21C22]/5 p-5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C21C22]" />
            <p className="text-xs leading-relaxed text-[#353D34] sm:text-sm">
              <strong className="font-bold text-[#0E310B]">Official Recruitment Disclaimer:</strong>{' '}
              Oyoma General Stores (U) Ltd is an equal opportunity employer and{' '}
              <strong className="text-[#C21C22]">does NOT charge any fee</strong> for application
              forms, shortlisting, interviews, or internship placement. Report any solicitation to{' '}
              <span className="font-bold">{company.phones[0]}</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Job & Internship Application Modal */}
      {applyingRole && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081C07]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setApplyingRole(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E3DFD6] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setApplyingRole(null)}
              aria-label="Close application form"
              className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#F1EFE9] text-[#0E310B] hover:bg-[#0E310B] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="text-xs font-bold tracking-wider text-[#1E5818] uppercase">
              OGS Human Resources Desk
            </span>
            <h3 className="mt-1 pr-10 font-display text-2xl font-bold text-[#0E310B]">
              {applyingRole}
            </h3>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#1E5818]/20 bg-[#F8F7F4] p-7 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#1E5818]/15 text-[#1E5818]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h4 className="mt-4 font-display text-2xl font-bold text-[#0E310B]">
                  Application Ready to Dispatch
                </h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#353D34]">
                  Thank you, <strong>{fullName}</strong>. Send your pre-formatted application
                  straight to OGS HR ({company.email}) — remember to attach your CV
                  {cvFileName ? ` (${cvFileName})` : ' & academic transcripts'}.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={buildEmailHref()}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0E310B] px-6 py-3 text-xs font-bold text-white hover:bg-[#1E5818]"
                  >
                    <Mail className="h-4 w-4 text-[#EAB938]" />
                    Send Application via Email
                  </a>
                  <a
                    href={buildWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#1E5818] bg-[#1E5818]/10 px-5 py-3 text-xs font-bold text-[#1E5818] hover:bg-[#1E5818] hover:text-white"
                  >
                    <MessageSquare className="h-4 w-4" />
                    Confirm via WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApplicationSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[#0E310B]" htmlFor="app-name">
                      Full Name *
                    </label>
                    <input
                      id="app-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Acen Grace"
                      className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0E310B]" htmlFor="app-phone">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="app-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+256 7XX XXX XXX"
                      className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold text-[#0E310B]" htmlFor="app-email">
                      Email Address *
                    </label>
                    <input
                      id="app-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0E310B]" htmlFor="app-branch">
                      Preferred Duty Station
                    </label>
                    <select
                      id="app-branch"
                      value={preferredBranch}
                      onChange={(e) => setPreferredBranch(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                    >
                      <option>Parombo HQ (Nebbi District)</option>
                      <option>Nebbi Municipality</option>
                      <option>Paidha / Goli (Zombo &amp; Border)</option>
                      <option>Pakwach / Panyimur / Dei</option>
                      <option>Arua City</option>
                      <option>Buliisa / Bweyale / Masindi</option>
                      <option>Fort Portal City</option>
                      <option>Soroti City</option>
                      <option>Open to Any OGS Branch</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0E310B]" htmlFor="app-qual">
                    Highest Qualification &amp; Institution *
                  </label>
                  <input
                    id="app-qual"
                    type="text"
                    required
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    placeholder="e.g., Diploma in Food Science / National Certificate in Plumbing (Ora Technical Institute)"
                    className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0E310B]" htmlFor="app-cv">
                    Select CV / Academic Documents (PDF or DOCX)
                  </label>
                  <input
                    id="app-cv"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setCvFileName(e.target.files?.[0]?.name || '')}
                    className="mt-1.5 block w-full rounded-lg border border-dashed border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-xs text-[#5E675C] file:mr-4 file:rounded-md file:border-0 file:bg-[#0E310B] file:px-4 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#1E5818]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0E310B]" htmlFor="app-note">
                    Brief Cover Note / Experience Summary *
                  </label>
                  <textarea
                    id="app-note"
                    rows={4}
                    required
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder="Briefly highlight your relevant experience, skills, or industrial training goals..."
                    className="mt-1.5 w-full rounded-lg border border-[#D0C9BC] bg-[#F8F7F4] px-4 py-2.5 text-sm focus:border-[#0E310B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <span className="text-xs font-medium text-[#5E675C]">
                    Sent directly to OGS HR · No fees required
                  </span>
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0E310B] px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-[#1E5818]"
                  >
                    <Send className="h-3.5 w-3.5 text-[#EAB938]" />
                    Continue &amp; Dispatch Application
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};
