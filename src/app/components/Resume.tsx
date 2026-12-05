import { PortfolioActionAnchor } from './PortfolioActions';
import { DetailSectionHeading, DetailSubheading, PortfolioDetailPage } from './PortfolioDetailPage';
import { ArrowDownToLine, ChevronRight } from 'lucide-react';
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


export function Resume({ onClose }: { onClose: () => void }) {
  return (
    <PortfolioDetailPage
      id="resume"
      label="Résumé"
      labelClassName="portfolio-section-heading"
      title="Roxanne Mustafa"
      displayTitle
      intro={RESUME_SUMMARY}
      onClose={onClose}
      actions={(
        <>
          <PortfolioActionAnchor href={RESUME_PDF_URL}>
            Download résumé (PDF)
            <ArrowDownToLine aria-hidden="true" size={16} className="portfolio-action-chevron portfolio-action-chevron--down" />
          </PortfolioActionAnchor>
          <PortfolioActionAnchor href={LINKEDIN_URL} variant="secondary">
            LinkedIn
            <ChevronRight size={16} aria-hidden="true" className="portfolio-action-chevron" />
          </PortfolioActionAnchor>
        </>
      )}
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="space-y-12">
          <section aria-labelledby="resume-experience">
            <DetailSectionHeading id="resume-experience">Relevant experience</DetailSectionHeading>
            <div className="space-y-8">
              {experience.map(({ dates, company, title, details }) => (
                <div key={company}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <DetailSubheading>{company}</DetailSubheading>
                    <p className="text-sm text-muted-foreground">{dates}</p>
                  </div>
                  <p className="mt-1 text-sm italic">{title}</p>
                  <ul className="portfolio-body-copy mt-3 list-disc space-y-2 pl-5">
                    {details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="resume-education">
            <DetailSectionHeading id="resume-education">Education &amp; training</DetailSectionHeading>
            <div className="space-y-4">
              <div>
                <DetailSubheading>General Assembly</DetailSubheading>
                <p>Student and instructor assistant · Dec 2013–Dec 2019</p>
                <p className="portfolio-body-copy">Data Analytics, Visual Design, and User Experience Design Immersion</p>
              </div>
              <div>
                <DetailSubheading>New York University</DetailSubheading>
                <p>Student and graduate assistant · Sep 1998–Aug 2001</p>
                <p className="portfolio-body-copy">Master of Music, Music Technology; Bachelor of Arts, Music and Politics</p>
              </div>
            </div>
          </section>
        </div>

        <div className="space-y-9">
          <section aria-labelledby="resume-expertise">
            <DetailSectionHeading id="resume-expertise">Core expertise</DetailSectionHeading>
            <ul className="portfolio-body-copy list-disc space-y-2 pl-5">
              {expertise.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <section aria-labelledby="resume-projects">
            <DetailSectionHeading id="resume-projects">Selected projects</DetailSectionHeading>
            <ul className="space-y-4">
              {projects.map(([name, description]) => (
                <li key={name}>
                  <DetailSubheading>{name}</DetailSubheading>
                  <p className="portfolio-body-copy">{description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="resume-tools">
            <DetailSectionHeading id="resume-tools">Tools</DetailSectionHeading>
            <p className="portfolio-body-copy">{tools.join(', ')}</p>
          </section>
        </div>
      </div>
    </PortfolioDetailPage>
  );
}
