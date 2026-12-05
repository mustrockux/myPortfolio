import { ArrowDownToLine, X } from 'lucide-react';
import { motion } from 'motion/react';
import { LINKEDIN_URL, RESUME_PDF_URL, RESUME_SUMMARY } from '../../seo/config';

const experience = [
  {
    dates: 'Apr 2023–Oct 2026',
    company: 'Palo Alto Networks (formerly Chronosphere) · XCOR',
    title: 'Senior Staff Product Designer',
    details: [
      'Led UX for Trace Control Plane, Synthetics, and Integrations Hub, supporting competitive takeouts, tracing deals, and a $2.8M total contract value account expansion.',
      'Designed head- and tail-sampling configurations that reduced trace volume by 68–75% while retaining 100% of critical error data.',
      'Led enterprise onboarding UX, cutting time to value from hours to minutes and supporting the migration of 866 users, 3,200+ monitors, and 497+ dashboards.',
      'Led the redesign of Trace Explorer, the Waterfall UI, and Differential Diagnosis (DDx), automating root-cause analysis and removing manual query construction for on-call engineers.',
    ],
  },
  {
    dates: 'Sep 2021–Jan 2023',
    company: 'Spotify Data & Insights',
    title: 'Design Manager',
    details: [
      'Managed eight designers across ML Platform, Experimentation, Analytics, and Governance.',
      'Established UX metrics, practice maturity, and ecosystem frameworks.',
    ],
  },
  {
    dates: 'Jan 2020–Aug 2021',
    company: 'VMware (formerly Pivotal) · Tanzu App Transformer',
    title: 'Design Lead',
    details: [
      'Led UX for the modernization platform.',
      'Built enterprise workflows that laid the groundwork for AI-driven automation.',
    ],
  },
  {
    dates: 'Jul 2019–Jan 2020',
    company: 'VMware (formerly Pivotal) · Pivotal Tracker',
    title: 'Design Lead, Manager',
    details: [
      'Defined and executed design and product strategy for the Program Portfolio.',
      'Led design strategy and process for three product designers, establishing shared design patterns across product teams.',
    ],
  },
  {
    dates: 'Sep 2015–Jul 2019',
    company: 'Pivotal Labs',
    title: 'Senior Product Designer, Consultant, People Manager',
    details: [
      'Coached Fortune 500 client teams in agile and lean methods.',
      'Created low- and high-fidelity prototypes to meet user and business goals.',
      'Managed designers, product managers, and engineers and communicated their growth to leadership.',
    ],
  },
  {
    dates: 'May 2014–Aug 2015',
    company: 'Nickelfish IDM / Endava',
    title: 'Senior User Experience Designer',
    details: ['Designed native apps and responsive web experiences for consumer-facing and internal products.'],
  },
];

const expertise = [
  'AI-augmented design', 'Agentic workflows', 'Distributed tracing and root-cause analysis',
  'Observability', 'Data visualization', 'Developer and platform UX',
  'AI-augmented research, synthesis, and insights', 'Design strategy and leadership',
  'Stakeholder and contextual interviews',
];

const projects = [
  ['AI evaluation app', 'Independent exploration of evaluation workflows for AI-enabled systems.'],
  ['Braintrust experimentation', 'Independent experimentation with AI evaluation tooling.'],
  ['Change Agent', 'Proposal for a code review tool to improve pull request reviews and time to production.'],
  ['Knowunity', 'Teaching app with voice recall.'],
];

const tools = [
  'Cursor', 'Claude Code', 'Google Gemini', 'NotebookLM', 'Figma', 'Figma Make',
  'FigJam', 'Miro', 'Mural', 'Adobe Suite', 'GitHub', 'Vercel', 'HTML', 'CSS',
  'SQL', 'Excel', 'Google Sheets', 'Tableau',
];

const sectionHeading = 'mb-5 border-b border-border pb-2 text-sm font-black tracking-widest uppercase';
const serif = { fontFamily: '"EB Garamond", Georgia, serif' };

export function Resume({ onClose }: { onClose: () => void }) {
  return (
    <motion.article
      aria-labelledby="resume-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto min-h-screen max-w-[1200px] px-6 pt-24 pb-20 sm:px-10 lg:px-16"
      style={{ fontFamily: 'var(--font-lato)' }}
    >
      <header className="mb-12 border-b border-border pb-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-black tracking-widest uppercase">Résumé</p>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
            aria-label="Close résumé"
          >
            <X size={19} />
          </button>
        </div>
        <h1 id="resume-title" className="mt-2 text-4xl leading-tight sm:text-6xl" style={serif}>Roxanne Mustafa</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed sm:text-xl" style={serif}>{RESUME_SUMMARY}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={RESUME_PDF_URL}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand-magenta px-5 text-sm font-bold text-on-brand-magenta transition-colors duration-200 hover:bg-[#d66bd3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-ink"
          >
            Download résumé (PDF)
            <ArrowDownToLine aria-hidden="true" size={16} className="shrink-0" />
          </a>
          <a className="text-sm underline underline-offset-4" href={LINKEDIN_URL}>LinkedIn</a>
        </div>
      </header>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="space-y-12">
          <section aria-labelledby="resume-experience">
            <h2 id="resume-experience" className={sectionHeading}>Relevant experience</h2>
            <div className="space-y-8">
              {experience.map(({ dates, company, title, details }) => (
                <div key={company}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-bold">{company}</h3>
                    <p className="text-sm text-muted-foreground">{dates}</p>
                  </div>
                  <p className="mt-1 text-sm italic">{title}</p>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed sm:text-base">
                    {details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="resume-education">
            <h2 id="resume-education" className={sectionHeading}>Education &amp; training</h2>
            <div className="space-y-4 text-sm leading-relaxed sm:text-base">
              <div>
                <h3 className="font-bold">General Assembly</h3>
                <p>Student and instructor assistant · Dec 2013–Dec 2019</p>
                <p>Data Analytics, Visual Design, and User Experience Design Immersion</p>
              </div>
              <div>
                <h3 className="font-bold">New York University</h3>
                <p>Student and graduate assistant · Sep 1998–Aug 2001</p>
                <p>Master of Music, Music Technology; Bachelor of Arts, Music and Politics</p>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-9">
          <section aria-labelledby="resume-expertise">
            <h2 id="resume-expertise" className={sectionHeading}>Core expertise</h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed">
              {expertise.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section aria-labelledby="resume-projects">
            <h2 id="resume-projects" className={sectionHeading}>Selected projects</h2>
            <ul className="space-y-4 text-sm leading-relaxed">
              {projects.map(([name, description]) => (
                <li key={name}>
                  <h3 className="font-bold">{name}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="resume-tools">
            <h2 id="resume-tools" className={sectionHeading}>Tools</h2>
            <p className="text-sm leading-relaxed">{tools.join(', ')}</p>
          </section>
        </div>
      </div>
    </motion.article>
  );
}
