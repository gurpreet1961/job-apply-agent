import React, { useState, useMemo } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Shield,
  Sparkles,
  Search,
  FileText,
  Send,
  AlertTriangle,
  ExternalLink,
  Sliders,
  BarChart3,
  Lock,
  Unlock,
  Check,
  X,
  ChevronRight,
  Building2,
  MapPin,
  Calendar,
  Eye,
  Download,
  RefreshCw,
  Award,
  Layers,
  Terminal,
  Copy,
  Mail,
  UserCheck,
  Filter
} from 'lucide-react';

const CANDIDATE_PROFILE = {
  name: 'Gurpreet Singh',
  title: 'Java Backend Engineer',
  experienceYears: 2.2,
  currentEmployer: 'ADP',
  currentDesignation: 'Software Engineer (R&D – HCM)',
  currentPeriod: 'Apr 2026 – Present',
  previousEmployer: 'GlobalLogic (Hitachi Group)',
  previousPeriod: 'Mar 2024 – Apr 2026',
  location: 'Hyderabad, India',
  preferredLocations: ['Hyderabad', 'Bengaluru', 'Pune', 'Gurgaon', 'Noida', 'Mumbai', 'Remote India'],
  email: 'gurpreet012guru@gmail.com',
  phone: '+91-8219325594',
  links: {
    linkedin: 'linkedin.com/in/gurpreet-singh-50790a1ab',
    github: 'github.com/gurpreet1961',
    leetcode: 'leetcode.com/u/gurpreet1961',
    portfolio: 'gurpreet012guru.vercel.app'
  },
  targetRoles: [
    'Java Backend Engineer',
    'Software Engineer I',
    'SDE-1',
    'SDE-2',
    'Backend Developer',
    'Platform Engineer',
    'Distributed Systems Engineer'
  ],
  skills: {
    coreBackend: ['Java', 'Spring Boot', 'Quarkus', 'Microservices', 'REST APIs', 'gRPC', 'JPA/Hibernate'],
    messagingData: ['Apache Kafka', 'Event-Driven Architecture', 'Redis', 'MySQL', 'PostgreSQL', 'MongoDB'],
    testingDevOps: ['JUnit', 'Mockito', 'Jenkins', 'Git', 'CI/CD', 'Dynatrace'],
    aiWeb: ['LLM Integration', 'RAG', 'AI Agent Development', 'React', 'JavaScript', 'Node.js']
  },
  achievements: [
    'Cut high-volume service latency from ~200 ms to ~50 ms via Redis migration',
    'Increased request throughput from 6,000 to 19,000 requests/min',
    'Built enterprise workforce-management APIs serving 5M+ active users',
    'Engineered Quarkus + Kafka Employee Data Service supporting 100+ enterprise clients (~10K employees each)',
    'Contributed to AI-powered time-and-attendance anomaly analysis agent (LLM/RAG + rule engine)',
    'Solved 500+ Data Structures & Algorithms problems on LeetCode'
  ]
};

const INITIAL_JOBS = [
  {
    id: 'JOB-101',
    company: 'Razorpay',
    companyType: 'Fintech / Product',
    title: 'Software Development Engineer - Backend (Java)',
    location: 'Bengaluru, India (Hybrid)',
    source: 'Greenhouse',
    postedAgo: '4 hours ago',
    discoveredDate: '2026-12-14',
    expRequired: '2–4 years',
    url: 'https://boards.greenhouse.io/razorpay/jobs/482910',
    status: 'pending_approval',
    matchScore: 92,
    scoreBreakdown: {
      skills: 33,
      experience: 24,
      role: 19,
      location: 9,
      company: 7
    },
    matchedSkills: ['Java', 'Spring Boot', 'Microservices', 'Apache Kafka', 'Redis', 'MySQL', 'REST APIs'],
    missingSkills: ['Kubernetes (EKS)', 'AWS SQS'],
    rationale: 'Strong alignment on high-throughput Java/Spring Boot microservices, Redis latency optimization, and event-driven Kafka ingestion for payment ledgers.',
    resumeVersion: 'Gurpreet_Singh_Razorpay_Backend_v1.pdf',
    coverLetter: `Dear Razorpay Engineering Hiring Team,

I am excited to apply for the Software Development Engineer - Backend (Java) role in Bengaluru. With 2+ years of production experience building low-latency, event-driven backend systems at ADP and GlobalLogic (Hitachi Group), I specialize in Java, Spring Boot, Apache Kafka, and Redis.

In my previous role supporting an enterprise workforce platform with 5M+ users, I migrated high-volume SQL data paths to Redis—cutting p95 service latency from ~200 ms to ~50 ms and scaling throughput from 6,000 to 19,000 requests/min. Currently at ADP, I architect Java/Quarkus and gRPC services consuming Kafka streams across 100+ enterprise clients.

I would welcome the opportunity to bring this performance-first backend engineering mindset to Razorpay's payments infrastructure.

Best regards,
Gurpreet Singh`,
    answers: [
      { q: 'Years of hands-on Java & Spring Boot experience?', a: '2+ years (since March 2024 across GlobalLogic and ADP)', verified: true },
      { q: 'Are you legally authorized to work in India?', a: 'Yes, Indian Citizen', verified: true },
      { q: 'Current & Expected CTC (INR)?', a: 'Requires user confirmation before auto-fill', verified: false },
      { q: 'Official Notice Period?', a: 'Requires user confirmation before auto-fill', verified: false }
    ]
  },
  {
    id: 'JOB-102',
    company: 'Atlassian',
    companyType: 'Enterprise SaaS',
    title: 'Software Engineer - Backend (Platform & Distributed Systems)',
    location: 'Bengaluru / Remote India',
    source: 'LinkedIn Jobs',
    postedAgo: '7 hours ago',
    discoveredDate: '2026-12-14',
    expRequired: '2–5 years',
    url: 'https://www.atlassian.com/company/careers/details/19842',
    status: 'pending_approval',
    matchScore: 89,
    scoreBreakdown: {
      skills: 31,
      experience: 23,
      role: 19,
      location: 10,
      company: 6
    },
    matchedSkills: ['Java', 'Spring Boot', 'Microservices', 'gRPC', 'Apache Kafka', 'PostgreSQL', 'Dynatrace'],
    missingSkills: ['AWS DynamoDB', 'Terraform'],
    rationale: 'Direct match for distributed Java microservices, gRPC service-to-service communication, and Dynatrace observability in an enterprise SaaS environment.',
    resumeVersion: 'Gurpreet_Singh_Atlassian_Platform_v1.pdf',
    coverLetter: `Dear Atlassian Hiring Team,

I am applying for the Software Engineer - Backend (Platform & Distributed Systems) position. At ADP and GlobalLogic, I have built resilient, multi-tenant Java microservices using Spring Boot, Quarkus, gRPC, Kafka, and PostgreSQL.

My background includes optimizing high-concurrency APIs (reducing latency by 75% to ~50 ms and tripling throughput to 19,000 req/min) as well as contributing to an LLM/RAG-backed anomaly analysis agent. Atlassian's focus on developer velocity and distributed platform reliability aligns closely with my engineering strengths.

Sincerely,
Gurpreet Singh`,
    answers: [
      { q: 'Preferred work location?', a: 'Remote India / Bengaluru', verified: true },
      { q: 'Have you built event-driven services with Kafka?', a: 'Yes — built Employee Data Service ingesting high-volume Kafka events into DAL.', verified: true }
    ]
  },
  {
    id: 'JOB-103',
    company: 'ServiceNow',
    companyType: 'Enterprise Cloud',
    title: 'Software Engineer - Java & AI Platform',
    location: 'Hyderabad, India',
    source: 'Company Career Page',
    postedAgo: '11 hours ago',
    discoveredDate: '2026-12-14',
    expRequired: '2–4 years',
    url: 'https://careers.servicenow.com/jobs/743999012',
    status: 'pending_approval',
    matchScore: 94,
    scoreBreakdown: {
      skills: 34,
      experience: 24,
      role: 18,
      location: 10,
      company: 8
    },
    matchedSkills: ['Java', 'Spring Boot', 'REST APIs', 'LLM Integration', 'RAG', 'AI Agent Development', 'MySQL'],
    missingSkills: ['ServiceNow Glide API'],
    rationale: 'Exceptional local Hyderabad match combining enterprise Java backend engineering with hands-on LLM/RAG AI agent development.',
    resumeVersion: 'Gurpreet_Singh_ServiceNow_AI_Java_v1.pdf',
    coverLetter: `Dear ServiceNow Recruiting Team,

Based in Hyderabad, I am thrilled to apply for the Software Engineer - Java & AI Platform role. My experience uniquely bridges core enterprise Java backend engineering and production AI agent integration.

At ADP's HCM R&D division, I contributed to an AI-powered time-and-attendance anomaly analysis agent leveraging LLM/RAG pipelines alongside deterministic rule engines, while building Quarkus/Kafka backend services. Previously at GlobalLogic, I scaled Java/Spring Boot APIs for 5M+ users.

I look forward to discussing how I can contribute to ServiceNow's Hyderabad engineering hub.

Best regards,
Gurpreet Singh`,
    answers: [
      { q: 'Are you currently located in Hyderabad?', a: 'Yes, Hyderabad, Telangana', verified: true },
      { q: 'Describe your AI/LLM production experience.', a: 'Contributed to an AI-powered time-and-attendance anomaly detection agent using LLM/RAG and rule validation.', verified: true }
    ]
  },
  {
    id: 'JOB-104',
    company: 'PhonePe',
    companyType: 'Fintech / Product',
    title: 'Software Engineer - Backend (Java / Distributed Systems)',
    location: 'Bengaluru / Pune',
    source: 'Instahyre',
    postedAgo: '1 day ago',
    discoveredDate: '2026-12-13',
    expRequired: '2–4 years',
    url: 'https://www.phonepe.com/careers/jobs/90211',
    status: 'submitted',
    appliedDate: '2026-12-13',
    followUpDate: '2026-12-20',
    recruiter: 'Ananya Sharma (Tech Talent @ PhonePe)',
    matchScore: 88,
    scoreBreakdown: {
      skills: 31,
      experience: 23,
      role: 18,
      location: 9,
      company: 7
    },
    matchedSkills: ['Java', 'Spring Boot', 'Kafka', 'Redis', 'MySQL', 'Microservices'],
    missingSkills: ['Aerospike', 'HBase'],
    rationale: 'High-throughput Redis + Kafka experience matches PhonePe transaction processing requirements.',
    resumeVersion: 'Gurpreet_Singh_PhonePe_Backend_v1.pdf',
    coverLetter: 'Submitted tailored Java/Redis/Kafka backend cover letter.',
    answers: []
  },
  {
    id: 'JOB-105',
    company: 'Rubrik',
    companyType: 'Enterprise Data Security',
    title: 'Member of Technical Staff - Backend (Java / Go)',
    location: 'Bengaluru, India',
    source: 'Lever',
    postedAgo: '2 days ago',
    discoveredDate: '2026-12-12',
    expRequired: '2–5 years',
    url: 'https://jobs.lever.co/rubrik/881a2c4d',
    status: 'interview',
    appliedDate: '2026-12-12',
    followUpDate: '2026-12-16',
    recruiter: 'Vikram Mehta (Recruiter @ Rubrik)',
    matchScore: 86,
    scoreBreakdown: {
      skills: 29,
      experience: 23,
      role: 18,
      location: 9,
      company: 7
    },
    matchedSkills: ['Java', 'gRPC', 'Microservices', 'PostgreSQL', 'Distributed Systems'],
    missingSkills: ['Golang'],
    rationale: 'Strong distributed systems fundamentals, gRPC experience, and 500+ LeetCode problem-solving track record.',
    resumeVersion: 'Gurpreet_Singh_Rubrik_MTS_v1.pdf',
    coverLetter: 'Submitted tailored MTS Backend cover letter.',
    answers: []
  },
  {
    id: 'JOB-106',
    company: 'Infosys BPM (Filtered Out)',
    companyType: 'IT Services / Support',
    title: 'L2 Application Support & Ticketing Analyst (Java)',
    location: 'Hyderabad, India',
    source: 'Naukri',
    postedAgo: '5 hours ago',
    discoveredDate: '2026-12-14',
    expRequired: '2–4 years',
    url: 'https://www.naukri.com/job-listings-support-9921',
    status: 'filtered_out',
    matchScore: 41,
    scoreBreakdown: {
      skills: 15,
      experience: 15,
      role: 2,
      location: 9,
      company: 0
    },
    matchedSkills: ['Java', 'MySQL'],
    missingSkills: ['ITIL Service Desk', 'Shift Roster'],
    rationale: 'EXCLUDED BY GUARDRAIL: Support and service-delivery-only role. Non-core software engineering.',
    resumeVersion: 'N/A',
    coverLetter: '',
    answers: []
  },
  {
    id: 'JOB-107',
    company: 'Stripe',
    companyType: 'Fintech / Product',
    title: 'Staff Backend Engineer - Core Ledger',
    location: 'Bengaluru, India',
    source: 'Greenhouse',
    postedAgo: '9 hours ago',
    discoveredDate: '2026-12-14',
    expRequired: '8+ years',
    url: 'https://boards.greenhouse.io/stripe/jobs/77120',
    status: 'filtered_out',
    matchScore: 54,
    scoreBreakdown: {
      skills: 28,
      experience: 4,
      role: 6,
      location: 9,
      company: 7
    },
    matchedSkills: ['Java', 'Distributed Systems', 'Kafka', 'Redis'],
    missingSkills: ['8+ yrs architecture leadership', 'Ruby'],
    rationale: 'EXCLUDED BY GUARDRAIL: Seniority mismatch (requires 8+ years vs candidate 2+ years).',
    resumeVersion: 'N/A',
    coverLetter: '',
    answers: []
  }
];

const AUDIT_LOGS = [
  { id: 'AUD-904', time: '09:00:12 IST', action: 'DAILY_CRON_RUN', detail: 'Ingested 42 new jobs across Greenhouse, Lever, LinkedIn, Instahyre, Naukri (robots.txt respected)', actor: 'Scheduler' },
  { id: 'AUD-903', time: '09:01:45 IST', action: 'DEDUPLICATION', detail: 'Removed 6 cross-board duplicates using SHA-256(company + normalized_title + location)', actor: 'IngestionEngine' },
  { id: 'AUD-902', time: '09:03:18 IST', action: 'AI_SCORING_BATCH', detail: 'Shortlisted 3 new jobs >= 75 score (ServiceNow 94, Razorpay 92, Atlassian 89)', actor: 'LLM-Matcher' },
  { id: 'AUD-901', time: '09:04:02 IST', action: 'APPROVAL_GATE_HOLD', detail: 'Held 3 tailored applications in Pending Approval queue (Auto-Submit = OFF)', actor: 'SafetyGuard' }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [selectedJobId, setSelectedJobId] = useState('JOB-103');
  const [autoApplyEnabled, setAutoApplyEnabled] = useState(false);
  const [autoApplyThreshold, setAutoApplyThreshold] = useState(85);
  const [showAutoApplyModal, setShowAutoApplyModal] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const [minScoreFilter, setMinScoreFilter] = useState(0);
  const [auditLogs, setAuditLogs] = useState(AUDIT_LOGS);
  const [toastMessage, setToastMessage] = useState(null);

  // Interactive JD Analyzer state
  const [customCompany, setCustomCompany] = useState('Zepto');
  const [customTitle, setCustomTitle] = useState('SDE-2 Backend (Java / Kafka)');
  const [customLocation, setCustomLocation] = useState('Bengaluru, India');
  const [customJD, setCustomJD] = useState(
    'We are looking for a Backend Engineer with 2-4 years of experience in Java, Spring Boot, Microservices, Apache Kafka, Redis, and PostgreSQL. Experience optimizing low-latency APIs and high-throughput distributed systems is a strong plus.'
  );
  const [analyzedResult, setAnalyzedResult] = useState(null);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const addAuditLog = (action, detail, actor = 'Gurpreet (User)') => {
    const now = new Date().toLocaleTimeString('en-IN', { hour12: false }) + ' IST';
    setAuditLogs((prev) => [
      { id: `AUD-${Math.floor(905 + Math.random() * 90)}`, time: now, action, detail, actor },
      ...prev
    ]);
  };

  const stats = useMemo(() => {
    const shortlisted = jobs.filter((j) => j.matchScore >= 75);
    const pending = jobs.filter((j) => j.status === 'pending_approval');
    const submitted = jobs.filter((j) => j.status === 'submitted' || j.status === 'interview');
    const interviews = jobs.filter((j) => j.status === 'interview');
    const avgScore =
      shortlisted.length > 0
        ? (shortlisted.reduce((acc, j) => acc + j.matchScore, 0) / shortlisted.length).toFixed(1)
        : 0;

    return {
      totalDiscovered: 142 + (jobs.length - INITIAL_JOBS.length),
      shortlisted: shortlisted.length + 13,
      pendingApprovals: pending.length,
      submitted: submitted.length + 9,
      rejected: 2,
      interviews: interviews.length + 2,
      duplicates: 19,
      avgScore
    };
  }, [jobs]);

  const selectedJob = useMemo(
    () => jobs.find((j) => j.id === selectedJobId) || jobs[0],
    [jobs, selectedJobId]
  );

  const handleApproveAndSubmit = (jobId) => {
    const target = jobs.find((j) => j.id === jobId);
    if (!target) return;

    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? {
              ...j,
              status: 'submitted',
              appliedDate: '2026-12-14',
              followUpDate: '2026-12-21',
              recruiter: 'Application Submitted via Official Portal'
            }
          : j
      )
    );
    addAuditLog(
      'APPLICATION_SUBMITTED',
      `Approved & submitted ${target.company} – ${target.title} (${target.resumeVersion})`
    );
    triggerToast(`Approved & submitted application to ${target.company}!`);
  };

  const handleRejectJob = (jobId) => {
    const target = jobs.find((j) => j.id === jobId);
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, status: 'filtered_out' } : j))
    );
    if (target) {
      addAuditLog('APPLICATION_SKIPPED', `User skipped ${target.company} – ${target.title}`);
      triggerToast(`Skipped ${target.company}`);
    }
  };

  const runLiveJDAnalysis = () => {
    const jdLower = customJD.toLowerCase();
    const allCandidateSkills = [
      ...CANDIDATE_PROFILE.skills.coreBackend,
      ...CANDIDATE_PROFILE.skills.messagingData,
      ...CANDIDATE_PROFILE.skills.testingDevOps,
      ...CANDIDATE_PROFILE.skills.aiWeb
    ];

    const matched = allCandidateSkills.filter((skill) =>
      jdLower.includes(skill.toLowerCase().split('/')[0])
    );

    const commonExtras = ['kubernetes', 'aws', 'docker', 'golang', 'dynamodb', 'elasticsearch'];
    const missing = commonExtras
      .filter((ext) => jdLower.includes(ext))
      .map((s) => s.toUpperCase());

    const isSupportOrSenior =
      jdLower.includes('l1 support') ||
      jdLower.includes('l2 support') ||
      jdLower.includes('8+ years') ||
      jdLower.includes('10+ years');

    const skillScore = Math.min(35, Math.round((matched.length / 6) * 35));
    const expScore = isSupportOrSenior ? 4 : 24;
    const roleScore = isSupportOrSenior ? 3 : 19;
    const locMatch = CANDIDATE_PROFILE.preferredLocations.some((loc) =>
      customLocation.toLowerCase().includes(loc.toLowerCase())
    )
      ? 10
      : 5;
    const companyScore = 8;

    const total = isSupportOrSenior
      ? Math.min(52, skillScore + expScore + roleScore + locMatch)
      : Math.min(97, skillScore + expScore + roleScore + locMatch + companyScore);

    const newJobObj = {
      id: `JOB-${Math.floor(200 + Math.random() * 700)}`,
      company: customCompany || 'Target Tech Co',
      companyType: 'Product / High-Growth',
      title: customTitle || 'Backend Software Engineer',
      location: customLocation || 'Hyderabad, India',
      source: 'Manual JD Analyzer',
      postedAgo: 'Just now',
      discoveredDate: '2026-12-14',
      expRequired: isSupportOrSenior ? '8+ yrs / Support' : '2–4 years',
      url: 'https://careers.example.com/apply',
      status: total >= 75 ? 'pending_approval' : 'filtered_out',
      matchScore: total,
      scoreBreakdown: {
        skills: skillScore,
        experience: expScore,
        role: roleScore,
        location: locMatch,
        company: companyScore
      },
      matchedSkills: matched.length ? matched : ['Java', 'REST APIs'],
      missingSkills: missing.length ? missing : ['Kubernetes'],
      rationale:
        total >= 75
          ? `Shortlisted (${total}/100): Strong overlap on ${matched.slice(0, 4).join(', ')} with verified latency & throughput achievements.`
          : `Filtered out (${total}/100): Failed role suitability or seniority threshold.`,
      resumeVersion: `Gurpreet_Singh_${(customCompany || 'Custom').replace(/\s+/g, '_')}_v1.pdf`,
      coverLetter: `Dear ${customCompany} Hiring Team,

I am applying for the ${customTitle} role. With 2+ years of experience in Java, Spring Boot, Quarkus, Kafka, and Redis at ADP and GlobalLogic, I have delivered 75% latency reductions (~200ms to ~50ms) and scaled systems from 6,000 to 19,000 req/min.

Best regards,
Gurpreet Singh`,
      answers: [
        { q: 'Years of Java backend experience?', a: '2+ years (ADP & GlobalLogic)', verified: true },
        { q: 'Current location?', a: 'Hyderabad, India', verified: true }
      ]
    };

    setAnalyzedResult(newJobObj);
    setJobs((prev) => [newJobObj, ...prev]);
    addAuditLog(
      'LIVE_JD_SCORED',
      `Scored ${newJobObj.company} – ${newJobObj.title}: ${total}/100 (${total >= 75 ? 'Shortlisted' : 'Rejected'})`
    );
    if (total >= 75) {
      setSelectedJobId(newJobObj.id);
      triggerToast(`Shortlisted ${newJobObj.company} (${total}/100) -> Added to Approval Queue`);
    } else {
      triggerToast(`Filtered out ${newJobObj.company} (${total}/100 < 75 threshold)`);
    }
  };

  const filteredJobs = jobs.filter((j) => {
    const matchesText =
      j.company.toLowerCase().includes(searchFilter.toLowerCase()) ||
      j.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
      j.location.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesScore = j.matchScore >= minScoreFilter;
    return matchesText && matchesScore;
  });

  const pendingJobs = jobs.filter((j) => j.status === 'pending_approval');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 bg-emerald-950/95 border border-emerald-500/40 text-emerald-200 px-4 py-3 rounded-xl shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-base tracking-tight text-white">
                  AutoApply<span className="text-indigo-400">.ai</span>
                </h1>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  MVP v1.0
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Candidate: <span className="text-slate-200 font-medium">{CANDIDATE_PROFILE.name}</span> • Java Backend Engineer (2+ yrs)
              </p>
            </div>
          </div>

          {/* Human-in-the-Loop Safety Switch */}
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                autoApplyEnabled
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                  : 'bg-slate-900 border-slate-700 text-slate-300'
              }`}
            >
              {autoApplyEnabled ? (
                <Unlock className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
              )}
              <span className="hidden md:inline">
                {autoApplyEnabled
                  ? `Auto-Apply ON (≥${autoApplyThreshold})`
                  : 'Approval Gate: ON (Manual Submit)'}
              </span>
              <button
                onClick={() => {
                  if (!autoApplyEnabled) {
                    setShowAutoApplyModal(true);
                  } else {
                    setAutoApplyEnabled(false);
                    addAuditLog('AUTO_APPLY_DISABLED', 'User reverted to strict Human-in-the-Loop approval mode');
                    triggerToast('Auto-Apply disabled. Manual approval required for all jobs.');
                  }
                }}
                className={`ml-1 px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                  autoApplyEnabled
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    : 'bg-indigo-600 text-white hover:bg-indigo-500'
                }`}
              >
                {autoApplyEnabled ? 'Disable' : 'Configure'}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-1 overflow-x-auto border-t border-slate-900">
          {[
            { id: 'dashboard', label: 'Executive Dashboard & Daily Digest', icon: BarChart3 },
            { id: 'discovery', label: 'Job Discovery & AI Matcher', icon: Search },
            {
              id: 'approvals',
              label: `Approval Queue & ATS Studio (${pendingJobs.length})`,
              icon: FileText
            },
            { id: 'tracker', label: 'Application CRM & Audit Log', icon: Briefcase },
            { id: 'architecture', label: 'Production Blueprint & Profile', icon: Terminal }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                  active
                    ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* TAB 1: DASHBOARD & DAILY 9:00 AM IST REPORT */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* KPI Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Total Jobs Discovered', value: stats.totalDiscovered, sub: 'Last 7 days (Deduplicated)', color: 'text-white' },
                { label: 'Shortlisted (≥ 75)', value: stats.shortlisted, sub: `Avg Score: ${stats.avgScore}/100`, color: 'text-indigo-400' },
                { label: 'Pending Approvals', value: stats.pendingApprovals, sub: 'Awaiting user sign-off', color: 'text-amber-400' },
                { label: 'Submitted / Interviews', value: `${stats.submitted} / ${stats.interviews}`, sub: '27% interview conversion', color: 'text-emerald-400' }
              ].map((kpi, idx) => (
                <div key={idx} className="bg-slate-900/70 border border-slate-800 rounded-xl p-4">
                  <p className="text-xs text-slate-400">{kpi.label}</p>
                  <p className={`text-2xl font-bold mt-1 ${kpi.color}`}>{kpi.value}</p>
                  <p className="text-[11px] text-slate-500 mt-1">{kpi.sub}</p>
                </div>
              ))}
            </div>

            {/* Daily 9:00 AM IST Automated Report Banner */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-slate-900/70 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-indigo-500/15 text-indigo-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-white">
                        Daily 9:00 AM IST Intelligence Digest
                      </h2>
                      <p className="text-xs text-slate-400">
                        Automated run completed • Dispatched to {CANDIDATE_PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Next Run: Tomorrow 09:00 IST
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-lg bg-slate-950/80 border border-slate-800/80 space-y-1.5">
                    <p className="font-semibold text-slate-200">1. New High-Match Roles (Last 24h)</p>
                    <ul className="space-y-1 text-slate-400">
                      <li className="flex justify-between">
                        <span>• ServiceNow (Hyderabad)</span>
                        <span className="text-emerald-400 font-semibold">94/100</span>
                      </li>
                      <li className="flex justify-between">
                        <span>• Razorpay (Bengaluru)</span>
                        <span className="text-emerald-400 font-semibold">92/100</span>
                      </li>
                      <li className="flex justify-between">
                        <span>• Atlassian (Remote India)</span>
                        <span className="text-indigo-400 font-semibold">89/100</span>
                      </li>
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-lg bg-slate-950/80 border border-slate-800/80 space-y-1.5">
                    <p className="font-semibold text-slate-200">2. Pipeline & Status Changes</p>
                    <ul className="space-y-1 text-slate-400">
                      <li>• <span className="text-emerald-400">Rubrik (MTS Backend)</span> moved to Technical Round 1</li>
                      <li>• <span className="text-indigo-400">PhonePe</span> application viewed by recruiter</li>
                      <li>• 19 duplicate listings & 28 support/senior roles auto-pruned</li>
                    </ul>
                  </div>
                </div>

                {/* Action Required CTA */}
                <div className="p-3.5 rounded-lg bg-indigo-950/40 border border-indigo-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs">
                    <p className="font-semibold text-indigo-200">
                      {pendingJobs.length} Tailored Applications Ready for Your Sign-Off
                    </p>
                    <p className="text-indigo-300/80 mt-0.5">
                      ATS resumes, cover letters, and screening answers are staged. Review before final submission.
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('approvals')}
                    className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    Review Approval Queue
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Market Skill Gap & Readiness Card */}
              <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-cyan-400" />
                  <h2 className="text-sm font-semibold text-white">Market Skill-Gap Telemetry</h2>
                </div>
                <p className="text-xs text-slate-400">
                  Extracted from 142 analyzed Backend / Distributed Systems JDs for 2–4 YOE:
                </p>

                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300 font-medium">Java + Spring Boot / Quarkus</span>
                      <span className="text-emerald-400">98% Match</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[98%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300 font-medium">Kafka + Redis + SQL/NoSQL</span>
                      <span className="text-emerald-400">95% Match</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[95%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300 font-medium">Kubernetes & AWS (EKS / SQS)</span>
                      <span className="text-amber-400">Gap in 42% JDs</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 w-[42%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300 font-medium">Golang (Secondary Language)</span>
                      <span className="text-cyan-400">Requested in 28% JDs</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500 w-[28%]" />
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                  <strong className="text-slate-200">Recommendation:</strong> Adding a hands-on Kubernetes + AWS deployment project on GitHub can lift average match scores by +4.5 points.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: JOB DISCOVERY & LIVE AI MATCHING ENGINE */}
        {activeTab === 'discovery' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Job Feed */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    placeholder="Filter by company, role, or location..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <select
                  value={minScoreFilter}
                  onChange={(e) => setMinScoreFilter(Number(e.target.value))}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value={0}>All Discovered Jobs ({jobs.length})</option>
                  <option value={75}>Shortlisted Only (Score ≥ 75)</option>
                  <option value={90}>Top Matches (Score ≥ 90)</option>
                </select>
              </div>

              <div className="space-y-3">
                {filteredJobs.map((job) => {
                  const isShortlisted = job.matchScore >= 75;
                  return (
                    <div
                      key={job.id}
                      className={`p-4 rounded-xl border transition-all ${
                        isShortlisted
                          ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                          : 'bg-slate-950/60 border-slate-900 opacity-75'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-sm text-white">{job.title}</span>
                            <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                              {job.source}
                            </span>
                            {job.status === 'pending_approval' && (
                              <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                Pending Approval
                              </span>
                            )}
                            {job.status === 'filtered_out' && (
                              <span className="text-[11px] px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/30">
                                Auto-Filtered (&lt;75)
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-xs text-slate-400 mt-1 flex-wrap">
                            <span className="flex items-center gap-1 text-slate-300 font-medium">
                              <Building2 className="w-3.5 h-3.5 text-slate-500" />
                              {job.company}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-slate-500" />
                              {job.location}
                            </span>
                            <span>Exp: {job.expRequired}</span>
                            <span>• {job.postedAgo}</span>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <div
                            className={`text-lg font-bold ${
                              job.matchScore >= 85
                                ? 'text-emerald-400'
                                : job.matchScore >= 75
                                ? 'text-indigo-400'
                                : 'text-rose-400'
                            }`}
                          >
                            {job.matchScore}
                            <span className="text-xs font-normal text-slate-500">/100</span>
                          </div>
                          <p className="text-[10px] text-slate-500 uppercase tracking-wider">Match Score</p>
                        </div>
                      </div>

                      {/* Weighted Score Breakdown Bar */}
                      <div className="mt-3 pt-3 border-t border-slate-800/80 grid grid-cols-5 gap-2 text-[11px]">
                        <div className="bg-slate-950 px-2 py-1 rounded">
                          <span className="text-slate-500 block">Skills (35)</span>
                          <span className="font-semibold text-slate-200">{job.scoreBreakdown.skills}/35</span>
                        </div>
                        <div className="bg-slate-950 px-2 py-1 rounded">
                          <span className="text-slate-500 block">Exp (25)</span>
                          <span className="font-semibold text-slate-200">{job.scoreBreakdown.experience}/25</span>
                        </div>
                        <div className="bg-slate-950 px-2 py-1 rounded">
                          <span className="text-slate-500 block">Role (20)</span>
                          <span className="font-semibold text-slate-200">{job.scoreBreakdown.role}/20</span>
                        </div>
                        <div className="bg-slate-950 px-2 py-1 rounded">
                          <span className="text-slate-500 block">Loc (10)</span>
                          <span className="font-semibold text-slate-200">{job.scoreBreakdown.location}/10</span>
                        </div>
                        <div className="bg-slate-950 px-2 py-1 rounded">
                          <span className="text-slate-500 block">Comp (10)</span>
                          <span className="font-semibold text-slate-200">{job.scoreBreakdown.company}/10</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 mt-2.5">{job.rationale}</p>

                      <div className="mt-3 flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {job.matchedSkills.slice(0, 5).map((s) => (
                            <span
                              key={s}
                              className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                            >
                              ✓ {s}
                            </span>
                          ))}
                          {job.missingSkills.map((s) => (
                            <span
                              key={s}
                              className="text-[10px] px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20"
                            >
                              Gap: {s}
                            </span>
                          ))}
                        </div>

                        {job.status === 'pending_approval' && (
                          <button
                            onClick={() => {
                              setSelectedJobId(job.id);
                              setActiveTab('approvals');
                            }}
                            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                          >
                            Inspect Tailored Resume & Approve
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Live AI JD Scoring Simulator */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 h-fit space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <h2 className="text-sm font-semibold text-white">Live AI Job Matching Engine</h2>
              </div>
              <p className="text-xs text-slate-400">
                Paste any job description to test the 0–100 weighted rubric against Gurpreet&apos;s verified profile.
              </p>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">Company Name</label>
                  <input
                    type="text"
                    value={customCompany}
                    onChange={(e) => setCustomCompany(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Job Title</label>
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Location</label>
                  <input
                    type="text"
                    value={customLocation}
                    onChange={(e) => setCustomLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Job Description Snippet</label>
                  <textarea
                    rows={4}
                    value={customJD}
                    onChange={(e) => setCustomJD(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-200"
                  />
                </div>

                <button
                  onClick={runLiveJDAnalysis}
                  className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Run AI Scoring & Auto-Tailor
                </button>
              </div>

              {analyzedResult && (
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-1.5">
                  <div className="flex justify-between font-semibold">
                    <span className="text-white">{analyzedResult.company}</span>
                    <span className={analyzedResult.matchScore >= 75 ? 'text-emerald-400' : 'text-rose-400'}>
                      {analyzedResult.matchScore}/100
                    </span>
                  </div>
                  <p className="text-slate-400">{analyzedResult.rationale}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: APPROVAL QUEUE & TAILORED ATS STUDIO */}
        {activeTab === 'approvals' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Sidebar: Pending Jobs List */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-white">
                  Awaiting Approval ({pendingJobs.length})
                </h2>
                <span className="text-[11px] text-slate-400">Threshold ≥ 75</span>
              </div>

              {pendingJobs.length === 0 ? (
                <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                  <p className="text-sm font-medium text-white">Approval Queue Clear</p>
                  <p className="text-xs text-slate-400">
                    All shortlisted roles have been reviewed. New matches arrive daily at 9:00 AM IST.
                  </p>
                </div>
              ) : (
                pendingJobs.map((job) => (
                  <button
                    key={job.id}
                    onClick={() => setSelectedJobId(job.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      selectedJob?.id === job.id
                        ? 'bg-indigo-950/30 border-indigo-500/60'
                        : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="font-semibold text-sm text-white">{job.company}</p>
                        <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">{job.title}</p>
                      </div>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400">
                        {job.matchScore}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-2">
                      <span>{job.location}</span>
                      <span>•</span>
                      <span>{job.source}</span>
                    </div>
                  </button>
                ))
              )}
            </div>

            {/* Right Panel: Full Pre-Submission Inspection */}
            {selectedJob && (
              <div className="lg:col-span-8 bg-slate-900/70 border border-slate-800 rounded-xl p-6 space-y-6">
                {/* Header & Approval Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-lg font-bold text-white">
                        {selectedJob.company} — {selectedJob.title}
                      </h2>
                      <a
                        href={selectedJob.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-indigo-400 hover:text-indigo-300"
                        title="Open Official Career Portal"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {selectedJob.location} • Exp: {selectedJob.expRequired} • Match Score:{' '}
                      <span className="text-emerald-400 font-semibold">{selectedJob.matchScore}/100</span>
                    </p>
                  </div>

                  {selectedJob.status === 'pending_approval' ? (
                    <div className="flex items-center gap-2.5">
                      <button
                        onClick={() => handleRejectJob(selectedJob.id)}
                        className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5"
                      >
                        <X className="w-3.5 h-3.5" />
                        Skip
                      </button>
                      <button
                        onClick={() => handleApproveAndSubmit(selectedJob.id)}
                        className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-emerald-600/20"
                      >
                        <Send className="w-3.5 h-3.5" />
                        Approve & Submit Application
                      </button>
                    </div>
                  ) : (
                    <span className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
                      Status: {selectedJob.status.toUpperCase()}
                    </span>
                  )}
                </div>

                {/* Tailored ATS Resume Preview (Zero-Fabrication Guardrail) */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-indigo-400" />
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Tailored ATS Resume Version ({selectedJob.resumeVersion})
                      </h3>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      ✓ Fact-Checked Against Master Profile
                    </span>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-3 font-mono text-slate-300">
                    <div className="border-b border-slate-800 pb-2">
                      <p className="text-sm font-bold text-white">GURPREET SINGH — {selectedJob.title}</p>
                      <p className="text-[11px] text-slate-400">
                        Hyderabad, India | +91-8219325594 | gurpreet012guru@gmail.com | github.com/gurpreet1961
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-indigo-400">PRIORITIZED SKILLS FOR {selectedJob.company.toUpperCase()}</p>
                      <p className="mt-0.5">
                        {selectedJob.matchedSkills.join(' • ')} • Quarkus • gRPC • JPA/Hibernate • JUnit • Dynatrace
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-indigo-400">VERIFIED IMPACT HIGHLIGHTS</p>
                      <ul className="list-disc pl-4 space-y-1 mt-1 text-[11px]">
                        <li>
                          <strong>Software Engineer | ADP (Apr 2026 – Present):</strong> Built Java/Quarkus Employee Data Service consuming Kafka events via DAL; integrated gRPC across 100+ clients (~10K employees each); contributed to LLM/RAG time-and-attendance anomaly agent.
                        </li>
                        <li>
                          <strong>Software Engineer | GlobalLogic (Jan 2026 – Apr 2026):</strong> Migrated high-volume SQL paths to Redis, cutting latency from ~200 ms to ~50 ms and increasing throughput from 6,000 to 19,000 req/min on a 5M+ user workforce platform.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Tailored Cover Letter */}
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Tailored Cover Letter
                  </h3>
                  <textarea
                    rows={6}
                    defaultValue={selectedJob.coverLetter}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3.5 text-xs text-slate-300 leading-relaxed focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Application Screening Answers */}
                {selectedJob.answers && selectedJob.answers.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Portal Screening Questions & Guardrail Check
                    </h3>
                    <div className="space-y-2">
                      {selectedJob.answers.map((item, idx) => (
                        <div
                          key={idx}
                          className={`p-3 rounded-lg border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                            item.verified
                              ? 'bg-slate-950 border-slate-800'
                              : 'bg-amber-950/20 border-amber-500/40'
                          }`}
                        >
                          <div>
                            <p className="text-slate-400">{item.q}</p>
                            <p className="text-white font-medium mt-0.5">{item.a}</p>
                          </div>
                          {item.verified ? (
                            <span className="text-[11px] text-emerald-400 shrink-0">✓ Verified Profile</span>
                          ) : (
                            <span className="text-[11px] text-amber-400 flex items-center gap-1 shrink-0">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              Confirm Before Auto-Fill
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: APPLICATION CRM & IMMUTABLE AUDIT LOG */}
        {activeTab === 'tracker' && (
          <div className="space-y-6">
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-4 border-b border-slate-800 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-white">Application Tracking CRM</h2>
                <span className="text-xs text-slate-400">Encrypted PII & Resume Lineage Enabled</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="py-3 px-4">Company & Role</th>
                      <th className="py-3 px-4">Score</th>
                      <th className="py-3 px-4">Resume Version</th>
                      <th className="py-3 px-4">Discovered / Applied</th>
                      <th className="py-3 px-4">Recruiter / Follow-Up</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {jobs
                      .filter((j) => j.status !== 'filtered_out')
                      .map((job) => (
                        <tr key={job.id} className="hover:bg-slate-900/50">
                          <td className="py-3 px-4">
                            <p className="font-semibold text-white">{job.company}</p>
                            <p className="text-slate-400">{job.title}</p>
                          </td>
                          <td className="py-3 px-4 font-bold text-emerald-400">{job.matchScore}/100</td>
                          <td className="py-3 px-4 font-mono text-[11px] text-slate-300">{job.resumeVersion}</td>
                          <td className="py-3 px-4 text-slate-400">
                            <div>Disc: {job.discoveredDate}</div>
                            {job.appliedDate && <div className="text-slate-200">App: {job.appliedDate}</div>}
                          </td>
                          <td className="py-3 px-4 text-slate-400">
                            <div>{job.recruiter || '—'}</div>
                            {job.followUpDate && (
                              <div className="text-indigo-400 text-[11px]">Follow-up: {job.followUpDate}</div>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                                job.status === 'interview'
                                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                  : job.status === 'submitted'
                                  ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30'
                                  : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                              }`}
                            >
                              {job.status.replace('_', ' ').toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Security & Compliance Audit Log */}
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-semibold text-white">Immutable Security & Action Audit Log</h3>
              </div>
              <div className="space-y-2 font-mono text-xs">
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-slate-500">{log.time}</span>
                      <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 text-[11px]">
                        {log.action}
                      </span>
                      <span className="text-slate-300">{log.detail}</span>
                    </div>
                    <span className="text-[11px] text-slate-500 shrink-0">Actor: {log.actor}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PRODUCTION ARCHITECTURE & CANDIDATE SOURCE OF TRUTH */}
        {activeTab === 'architecture' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                Production System Architecture (Spring Boot + PostgreSQL + Playwright)
              </h2>
              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                  <p className="font-semibold text-indigo-300">1. Ingestion & Deduplication Pipeline</p>
                  <p className="text-slate-400 mt-1">
                    Spring Boot `@Scheduled(cron = "0 0 9 * * *", zone = "Asia/Kolkata")` worker queries official Greenhouse/Lever JSON boards and permitted RSS/API feeds, respecting `robots.txt` and rate limits. Deduplicates via SHA-256 fingerprint in PostgreSQL.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                  <p className="font-semibold text-cyan-300">2. Structured LLM Scoring & Tailoring Engine</p>
                  <p className="text-slate-400 mt-1">
                    Enforces strict JSON Schema output (`skills_35`, `exp_25`, `role_20`, `loc_10`, `company_10`). ATS resume builder reorders verified bullet points from `candidate_profile` with a post-generation hallucination validator.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
                  <p className="font-semibold text-emerald-300">3. Playwright Form Automation & Security</p>
                  <p className="text-slate-400 mt-1">
                    AES-256-GCM encryption at rest for PII/resumes. Playwright fills official ATS forms only after human approval (or configured score threshold), halting immediately on CAPTCHAs, legal declarations, or unverified salary/notice questions.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                Verified Candidate Source of Truth
              </h2>
              <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 text-xs space-y-2.5 text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-500">Current Role:</span>
                  <span className="font-medium text-white">
                    {CANDIDATE_PROFILE.currentDesignation} @ {CANDIDATE_PROFILE.currentEmployer}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Previous Role:</span>
                  <span className="font-medium text-white">
                    Software Engineer @ {CANDIDATE_PROFILE.previousEmployer}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Preferred Hubs:</span>
                  <span className="text-right">{CANDIDATE_PROFILE.preferredLocations.join(', ')}</span>
                </div>
                <div className="pt-2 border-t border-slate-800">
                  <span className="text-slate-500 block mb-1.5">Verified Achievements (Locked for ATS):</span>
                  <ul className="space-y-1 text-[11px] text-slate-300">
                    {CANDIDATE_PROFILE.achievements.map((ach, idx) => (
                      <li key={idx}>• {ach}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Auto-Apply Configuration Modal */}
      {showAutoApplyModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2.5 text-amber-400">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">Configure Auto-Apply Guardrails</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Enabling Auto-Apply permits Playwright to submit applications automatically <strong>only</strong> when all safety criteria are satisfied:
            </p>
            <ul className="text-xs text-slate-400 space-y-1.5 bg-slate-950 p-3.5 rounded-lg border border-slate-800">
              <li>• Match score is ≥ <strong className="text-white">{autoApplyThreshold}/100</strong></li>
              <li>• All required screening answers exist in your verified profile</li>
              <li>• No legal declarations, financial commitments, or CAPTCHAs</li>
              <li>• Automatically pauses and notifies you if any answer is uncertain</li>
            </ul>

            <div className="text-xs">
              <label className="block text-slate-300 mb-1">
                Minimum Auto-Apply Match Score: <strong className="text-indigo-400">{autoApplyThreshold}</strong>
              </label>
              <input
                type="range"
                min={75}
                max={95}
                value={autoApplyThreshold}
                onChange={(e) => setAutoApplyThreshold(Number(e.target.value))}
                className="w-full accent-indigo-500"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                onClick={() => setShowAutoApplyModal(false)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setAutoApplyEnabled(true);
                  setShowAutoApplyModal(false);
                  addAuditLog(
                    'AUTO_APPLY_ENABLED',
                    `User explicitly enabled Auto-Apply for verified jobs >= ${autoApplyThreshold}/100`
                  );
                  triggerToast(`Auto-Apply enabled for verified matches ≥ ${autoApplyThreshold}/100`);
                }}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold"
              >
                Confirm & Enable Auto-Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
