import { DetailSectionHeading, DetailSubheading, PortfolioDetailPage } from './PortfolioDetailPage';
import { PROCESS_LABEL } from '../../seo/config';

const PROCESS_PHASES = [
  {
    title: 'Discovery & Research',
    subtitle: 'Understanding the problem space',
    description: 'I start by immersing myself in the problem space through user research, competitive analysis, and stakeholder interviews. AI-assisted analysis helps me find sentiment and patterns in large datasets.',
    practices: [
      'User interviews & ethnographic research',
      'Competitive audits & benchmarking',
      'AI-enhanced data analysis',
      'Stakeholder alignment workshops',
      'Journey mapping & pain point identification',
    ],
  },
  {
    title: 'Ideation & Synthesis',
    subtitle: 'Collaborative problem-solving',
    description: 'Through design studios and collaborative workshops, I bring cross-functional teams together to generate and refine ideas. AI helps with rapid prototyping and exploring design variations.',
    practices: [
      'Design studios & brainstorming sessions',
      'AI-generated design explorations',
      'Collaborative workshopping',
      'Rapid concept sketching',
      'Design system integration',
    ],
  },
  {
    title: 'Design & Prototype',
    subtitle: 'Crafting the experience',
    description: 'I create high-fidelity designs and interactive prototypes that bring ideas to life. Modern tools and AI design assistants help keep the work consistent while I explore creative solutions.',
    practices: [
      'High-fidelity UI design',
      'Interactive prototyping',
      'Design system development',
      'AI-assisted component generation',
      'Accessibility & inclusive design',
    ],
  },
  {
    title: 'Test & Iterate',
    subtitle: 'Validating with users',
    description: "Small releases and continuous feedback loops make sure we're building the right thing. AI helps analyze behavior patterns and spot friction before it reaches users.",
    practices: [
      'Usability testing & A/B testing',
      'Early access programs',
      'AI-powered analytics & insights',
      'Iterative refinement',
      'Cross-functional collaboration',
    ],
  },
];

const TOOL_CATEGORIES = [
  { category: 'Methodologies', tools: ['Design Thinking', 'Product Development', 'User-Centered Design', 'MCP Protocol', 'Data Analysis'] },
  { category: 'Skills', tools: ['User Research', 'Visual Design', 'Interaction Design', 'Facilitation', 'Prototyping'] },
  { category: 'People Skills', tools: ['Empathy', 'Communication', 'Collaboration', 'Mentorship', 'Stakeholder Management'] },
  { category: 'AI Tools', tools: ['LLMs', 'Vibe Design', 'Deep Research & Synthesis', 'Agents & Automation', 'Prompting & Evaluation'] },
];

export function ProcessPage() {
  return (
    <PortfolioDetailPage
      id="process"
      label={PROCESS_LABEL}
      labelClassName="portfolio-section-heading"
      title="Building with Clarity and Purpose"
      displayTitle
      divider={false}
    >
      <div className="max-w-3xl space-y-6">
        <p className="portfolio-body-copy text-foreground">
          I help teams understand the people who use complex technical products. I bring research, systems thinking, and AI-assisted analysis together to make problems clearer and design responsibly.
        </p>
        <p className="portfolio-body-copy text-foreground">
          Every feature I design is measured by its impact, its clarity, and its respect for the people using it. Whether I'm working on observability, developer experience, or AI-assisted workflows, my aim is the same: create tools that make difficult work feel supported, intuitive, and meaningful.
        </p>
      </div>

      <section className="mt-16" aria-labelledby="process-phases">
        <DetailSectionHeading id="process-phases">How I work</DetailSectionHeading>
        <ol>
          {PROCESS_PHASES.map((phase, index) => (
            <li key={phase.title} className="grid gap-4 border-b border-border py-8 last:border-b-0 lg:grid-cols-12 lg:gap-x-12">
              <div className="lg:col-span-4">
                <p className="portfolio-h4" aria-hidden="true">{String(index + 1).padStart(2, '0')}</p>
                <DetailSubheading>{phase.title}</DetailSubheading>
                <p className="portfolio-body-copy text-foreground/75">{phase.subtitle}</p>
              </div>
              <div className="max-w-3xl lg:col-span-8">
                <p className="portfolio-body-copy text-foreground">{phase.description}</p>
                <ul className="mt-4 grid gap-x-8 gap-y-1 sm:grid-cols-2">
                  {phase.practices.map((practice) => (
                    <li key={practice} className="portfolio-body-copy flex gap-3 text-foreground before:mt-[0.7em] before:size-1.5 before:shrink-0 before:rounded-full before:bg-brand-accent before:content-['']">
                      {practice}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16 grid gap-4 lg:grid-cols-12 lg:gap-x-12" aria-labelledby="process-ai">
        <div className="lg:col-span-4">
          <DetailSectionHeading divider={false} id="process-ai">AI-augmented design</DetailSectionHeading>
        </div>
        <p className="portfolio-body-copy max-w-3xl text-foreground lg:col-span-8">
          Throughout my process, I treat AI as a collaborative partner. From research to release, I use AI tools to augment creative problem-solving, not replace it, so every decision is backed by both data and human insight. It helps me work faster, explore deeper, and make more informed decisions while keeping the work grounded in the people it serves.
        </p>
      </section>

      <section className="mt-16" aria-labelledby="process-tools">
        <DetailSectionHeading id="process-tools">Tool belt</DetailSectionHeading>
        <div className="grid gap-8 pt-3 sm:grid-cols-2 lg:grid-cols-4">
          {TOOL_CATEGORIES.map(({ category, tools }) => (
            <div key={category}>
              <DetailSubheading>{category}</DetailSubheading>
              <ul className="mt-2 space-y-1">
                {tools.map((tool) => (
                  <li key={tool} className="portfolio-body-copy text-foreground">{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PortfolioDetailPage>
  );
}
