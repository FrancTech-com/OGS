export type JobDepartment =
  | 'Production & Quality'
  | 'Finance & Admin'
  | 'Sales & Distribution'
  | 'Logistics & Fleet'
  | 'Internships & Industrial Training';

export interface JobOpening {
  id: string;
  title: string;
  department: JobDepartment;
  location: string;
  employmentType: 'Full-Time' | 'Contract' | 'Internship / Attachment';
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  featured?: boolean;
}

export const CAREER_HIGHLIGHTS = [
  {
    value: '500+',
    label: 'Direct Team Members',
    detail: 'Operating across manufacturing, quality assurance, finance, retail & logistics.',
  },
  {
    value: '13+',
    label: 'Branch Workplaces',
    detail: 'Career pathways spanning Parombo HQ, Nebbi, Arua, Paidha, Masindi, Fort Portal & Soroti.',
  },
  {
    value: '100%',
    label: 'Merit-Based Hiring',
    detail: 'Oyoma General Stores (U) Ltd never charges any fee at any stage of recruitment.',
  },
  {
    value: 'Annual',
    label: 'Technical Internships',
    detail: 'Structured field attachments for vocational institutes & university students.',
  },
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'accountant-hq',
    title: 'Accountant — Operations & Branch Reconciliation',
    department: 'Finance & Admin',
    location: 'Parombo HQ (Nebbi District)',
    employmentType: 'Full-Time',
    experience: '2+ Years Experience',
    featured: true,
    summary:
      'Manage daily financial reporting, inventory reconciliations across our 13+ branches, statutory tax compliance (URA), and wholesale debtor/creditor ledgers.',
    responsibilities: [
      'Prepare accurate monthly financial statements, cash-flow summaries, and branch sales reconciliations.',
      'Oversee wholesale invoice tracking, stock valuation, and supplier payment schedules.',
      'Ensure timely statutory filings, URA compliance, and audit-ready financial documentation.',
      'Coordinate with branch supervisors across West Nile, Mid-West, and Eastern depots on cash and stock controls.',
    ],
    requirements: [
      'Bachelor’s Degree in Commerce, Accounting, Finance, or Business Administration (CPA Uganda is an added advantage).',
      'Minimum 2 years hands-on accounting experience in manufacturing, FMCG, or wholesale trade.',
      'Proficiency in Tally / QuickBooks and Microsoft Excel.',
      'High integrity, strong analytical attention to detail, and readiness to work at Parombo Town Council.',
    ],
  },
  {
    id: 'qa-fermentation-tech',
    title: 'Quality Assurance & Fermentation Technician',
    department: 'Production & Quality',
    location: 'Parombo Beverage Plant (Nebbi District)',
    employmentType: 'Full-Time',
    experience: '2+ Years Experience',
    featured: true,
    summary:
      'Safeguard UNBS US 2037:2024 product compliance across every batch of Kabisa, Gold Force, CHezo, Voyage, Riziki, and Nile Fun from raw ginger infusion to final bottling.',
    responsibilities: [
      'Conduct routine pH, Brix, clarity, microbiological, and sensory checks during fermentation and bottling.',
      'Maintain strict GMP hygiene standards, CIP sanitization logs, and UNBS compliance documentation.',
      'Monitor raw botanical quality (ginger, tea, water treatment) prior to production batching.',
      'Compile batch traceability records and collaborate with plant supervisors to prevent production defects.',
    ],
    requirements: [
      'Diploma or Bachelor’s Degree in Food Science & Technology, Industrial Chemistry, Microbiology, or Beverage Processing.',
      'Practical knowledge of UNBS food/beverage standards (including US 2037:2024) and HACCP/GMP practices.',
      'Strong discipline in laboratory record keeping and shift teamwork.',
    ],
  },
  {
    id: 'regional-sales-rep',
    title: 'Regional Sales & Distribution Representative',
    department: 'Sales & Distribution',
    location: 'Arua City / Paidha / Masindi / Fort Portal',
    employmentType: 'Full-Time',
    experience: '1–3 Years Experience',
    featured: true,
    summary:
      'Expand retail shelf presence and wholesale distributor partnerships for OGS alcoholic kombucha brands and general merchandise lines across designated regional territories.',
    responsibilities: [
      'Onboard and manage wholesale stockists, depots, bars, lounges, and supermarkets within assigned districts.',
      'Achieve monthly crate volume targets across Kabisa, Gold Force, CHezo, Voyage, Riziki, and Nile Fun.',
      'Monitor competitor pricing, product visibility, and merchandising standards across retail outlets.',
      'Coordinate timely order dispatch and delivery feedback with branch managers and fleet dispatch.',
    ],
    requirements: [
      'Diploma or Degree in Sales, Marketing, Business Administration, or related commercial field.',
      'Proven track record in FMCG or beverage field sales in Northern or Western Uganda.',
      'Strong communication skills in English plus local regional languages (Alur, Lugbara, Luo, Runyoro/Rutooro, or Swahili).',
      'Valid riding/driving permit is an added advantage.',
    ],
  },
  {
    id: 'branch-store-supervisor',
    title: 'Wholesale Branch & General Merchandise Supervisor',
    department: 'Sales & Distribution',
    location: 'Pakwach / Panyimur / Bweyale / Soroti',
    employmentType: 'Full-Time',
    experience: '2+ Years Experience',
    summary:
      'Lead daily wholesale counter operations, inventory accuracy, customer service, and cash handling at an Oyoma General Stores regional wholesale branch.',
    responsibilities: [
      'Supervise daily wholesale sales of both beverage crates and general merchandise stock.',
      'Perform daily opening/closing physical stock counts and reconcile discrepancies promptly.',
      'Deliver warm, efficient service to local retailers and cross-border wholesale traders.',
      'Report weekly stock replenishment needs directly to Parombo HQ logistics.',
    ],
    requirements: [
      'Diploma in Procurement & Logistics, Business Management, or Stores Management.',
      'At least 2 years supervisory experience in wholesale retail or fast-moving consumer goods.',
      'Demonstrated trustworthiness, numerical accuracy, and team leadership.',
    ],
  },
  {
    id: 'fleet-logistics-driver',
    title: 'Heavy Commercial Distribution Driver',
    department: 'Logistics & Fleet',
    location: 'Parombo HQ — Nationwide & Border Routes',
    employmentType: 'Full-Time',
    experience: '3+ Years Experience',
    summary:
      'Safely transport finished beverage crates and wholesale merchandise between Parombo HQ, regional branches (Nebbi, Arua, Buliisa, Masindi, Fort Portal, Soroti), and border hubs.',
    responsibilities: [
      'Execute timely, damage-free deliveries along West Nile, Albertine, Mid-West, and Eastern routes.',
      'Perform daily pre-trip vehicle safety inspections and log fuel, mileage, and delivery notes.',
      'Verify crate loading counts and obtain signed Proof of Delivery (POD) receipts at every branch.',
      'Strictly obey Ugandan traffic regulations and company road safety protocols.',
    ],
    requirements: [
      'Valid Uganda Driving Permit covering Classes CM / CH (clean driving record).',
      'Minimum 3 years commercial truck driving experience on regional Ugandan highways.',
      'Basic mechanical troubleshooting knowledge and verifiable local references.',
    ],
  },
  {
    id: 'plant-maintenance-tech',
    title: 'Plant Mechanical & Electrical Technician',
    department: 'Production & Quality',
    location: 'Parombo Beverage Plant (Nebbi District)',
    employmentType: 'Full-Time',
    experience: '2+ Years Experience',
    summary:
      'Maintain bottling conveyors, stainless-steel piping, water filtration systems, pumps, and electrical panels to keep Parombo production lines operating smoothly.',
    responsibilities: [
      'Carry out scheduled preventive maintenance on bottling, capping, labeling, and pumping machinery.',
      'Diagnose and resolve electrical, plumbing, and mechanical faults rapidly to minimize downtime.',
      'Enforce industrial electrical safety and power-surge protection protocols across plant units.',
    ],
    requirements: [
      'National Certificate or Diploma in Mechanical, Electrical, Industrial Engineering, or Plumbing.',
      'Experience servicing manufacturing or beverage processing equipment.',
      'Safety-first mindset and hands-on troubleshooting ability.',
    ],
  },
  {
    id: 'industrial-training-program',
    title: 'Industrial Training & Vocational Field Attachment',
    department: 'Internships & Industrial Training',
    location: 'Parombo HQ & Regional Branches',
    employmentType: 'Internship / Attachment',
    experience: 'Students & Recent Graduates',
    featured: true,
    summary:
      'Hands-on industrial placement for technical institute and university students (including Ora Technical Institute and regional colleges) across Plumbing, Electrical, Production, Stores & Accounting.',
    responsibilities: [
      'Work alongside experienced OGS technicians, plant engineers, or branch accountants on live industrial operations.',
      'Gain practical exposure to UNBS quality workflows, bottling utilities, plumbing systems, or commercial store management.',
      'Complete supervised field logbooks and final institutional industrial-training evaluations.',
    ],
    requirements: [
      'Official Industrial Training / Field Attachment introduction letter from a recognized technical institute, college, or university.',
      'Enrolled in Plumbing, Electrical/Mechanical Engineering, Food Science, Accounting, Procurement, or Business Studies.',
      'Positive attitude, punctuality, and commitment to workplace safety rules.',
    ],
  },
];

export const INTERNSHIP_TRACKS = [
  {
    track: 'Mechanical, Electrical & Plumbing',
    desc: 'Plant utilities, piping, bottling line maintenance & electrical systems (welcoming trainees from Ora Technical Institute & regional polytechnics).',
  },
  {
    track: 'Food Science & Quality Control',
    desc: 'Fermentation monitoring, water treatment, hygiene audits & UNBS US 2037:2024 lab documentation.',
  },
  {
    track: 'Accounting, Stores & Procurement',
    desc: 'Wholesale inventory tracking, branch stock control, invoicing & commercial bookkeeping.',
  },
  {
    track: 'Sales, Marketing & Logistics',
    desc: 'Field merchandising, wholesale route planning & regional depot distribution operations.',
  },
];
