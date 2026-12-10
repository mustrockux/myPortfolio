import { blogPosts } from '../data/blogPosts.ts'

export const SITE_ORIGIN = 'https://www.roxannemustafa.com'

export const PERSON_ID = `${SITE_ORIGIN}/#person`

export const LINKEDIN_URL = 'https://www.linkedin.com/in/roxannemustafa/'

export const RESUME_PDF_URL =
  'https://drive.google.com/uc?export=download&id=1Ve2cCJFuauj3nz8dnvICKyQ0S-FEDVEG'

export const RESUME_SUMMARY =
  'Senior Staff / Principal Product Designer with 13 years of experience shaping AI-enabled developer tools, enterprise platforms, and observability. I lead design strategy across teams, build AI-assisted investigation workflows, and scale design systems that help teams adopt technical platforms.'

export const OG_IMAGE_PATH = '/og-image.png'

export const HOME_TITLE =
  'Roxanne Mustafa | Staff Product Designer, AI & Developer Tools'

/** Indexed in meta description and Person JSON-LD rather than on-page copy. */
export const IDENTITY_DESCRIPTION =
  'Roxanne Mustafa is a Staff Product Designer focused on AI, developer tools, observability, and complex enterprise software.'

export const HOME_DESCRIPTION = `${IDENTITY_DESCRIPTION} Explore selected product design case studies and leadership work.`

export const HOME_H1 = 'Roxanne Mustafa'

export const HOME_FOCUS_AREAS = [
  'AI',
  'Developer Tools',
  'Observability',
  'SaaS',
  'Enterprise Systems',
] as const

export const HOME_POSITIONING =
  'Staff Product Designer working across AI, developer tools, observability, and complex enterprise systems.'

export const HOME_INTRO =
  'I design complex technical products for engineers and enterprise teams. My work spans AI, developer tools, observability, machine learning, and infrastructure, turning technically dense systems into products people can understand and act on.'

export const ABOUT_LABEL = 'About'
export const ABOUT_PAGE_LABEL = 'About me'
export const ABOUT_PATH = '/about'
export const PROCESS_LABEL = 'Process'
export const PROCESS_PATH = '/process'
export const CONTACT_LABEL = 'Contact Me'
export const IDEAS_LABEL = 'Ideas'
export const IDEAS_PATH = '/ideas'

export function ideasPostPath({ id }: { id: string }): string {
  return `${IDEAS_PATH}/${id}`
}

/** Earlier Ideas URLs, kept so old links redirect. Mirror new entries in vercel.json. */
export const LEGACY_IDEAS_IDS: Record<string, string> = {
  'designers-should-look-at-ai-evals': 'i-built-my-own-ai-evals-course',
  'thinking-beyond-screens': 'designers-have-to-think-beyond-screens',
}

export const ABOUT_TITLE = `${ABOUT_PAGE_LABEL} | Roxanne Mustafa`

export const ABOUT_DESCRIPTION = IDENTITY_DESCRIPTION

export const ABOUT_BIO = [
  "I've spent my career designing products and platforms for engineers, data teams, and technical organizations. My work spans developer experience, machine learning and experimentation, application modernization, cloud infrastructure, and observability.",
  "I've held design leadership and senior individual contributor roles at Pivotal, VMware, Spotify, and Chronosphere. I bring together product strategy, systems thinking, user research, and interaction design, working closely with engineering and product teams.",
  "Most recently, I was a Senior Staff Product Designer at Palo Alto Networks after it acquired Chronosphere. I explored how AI can help engineers investigate problems, make decisions, and operate complex infrastructure.",
  "I'm drawn to design problems that ask how to make powerful technical systems easier to understand, trust, and act on.",
] as const

export const PERSON_NAME = 'Roxanne Mustafa'

export const PERSON_JOB_TITLE = 'Staff Product Designer'

export const PERSON_DESCRIPTION = IDENTITY_DESCRIPTION

export const PERSON_KNOWS_ABOUT = [
  'Product Design',
  'Artificial Intelligence',
  'Developer Tools',
  'Observability',
  'Enterprise Software',
  'Machine Learning',
  'User Experience Design',
] as const

export const WORK_PREVIEWS = {
  haystack: {
    id: 11, slug: 'haystack', title: 'haystack · AI SRE',
    description: 'A design exploration that builds on a shipped knowledge graph to give engineers and AI shared context during incident investigations. Instead of adding a standalone chatbot, haystack brings AI into the workflow engineers already use to understand what changed and decide what to investigate next.',
  },
  synthetics: {
    id: 12, slug: 'synthetics', title: 'Synthetics',
    description: 'I led design for a 0→1 synthetic monitoring product that helps teams catch availability and performance issues before users notice and investigate them alongside their existing observability data.',
  },
  integrations: {
    id: 13, slug: 'integrations-hub', title: 'Integrations Hub',
    description: 'A central place to find and configure observability integrations and to verify that the telemetry pipeline is healthy.',
  },
  baton: {
    id: 14, slug: 'baton', title: 'Baton',
    description: 'A proposed internal agent workflow that carries context to make every change observable.',
  },
} as const

/** Public case studies in the sitemap. Titles/descriptions match src/data/projects.ts. */
export const WORK_PAGES = [
  WORK_PREVIEWS.haystack,
  WORK_PREVIEWS.synthetics,
  WORK_PREVIEWS.integrations,
  WORK_PREVIEWS.baton,
  {
    id: 1,
    slug: 'developer-onboarding',
    title: 'Developer Onboarding',
    description:
      'Designed a comprehensive onboarding experience that guides new developers through the Chronosphere platform. Created interactive tutorials, contextual help, and progressive disclosure patterns that reduce time-to-value and increase product adoption across engineering teams.',
  },
  {
    id: 2,
    slug: 'alert-deciphering',
    title: 'Alert Deciphering',
    description:
      'Designed an intelligent alert management system that helps teams quickly understand and respond to critical system issues. The interface prioritizes clarity and actionability in high-pressure situations.',
  },
  {
    id: 3,
    slug: 'comments-and-collaboration',
    title: 'Comments & Collaboration',
    description:
      'Created an intuitive commenting and collaboration interface that enables teams to discuss metrics, traces, and alerts in context. Designed threaded conversations and @mentions to facilitate asynchronous team communication and decision-making around observability data.',
  },
  {
    id: 4,
    slug: 'trace-control-plane',
    title: 'Trace Control Plane',
    description:
      'Led the design of a sophisticated control plane for managing distributed tracing at scale. Created intuitive controls for sampling strategies, data retention policies, and trace routing that empower platform teams to optimize observability costs while maintaining critical visibility.',
  },
  {
    id: 5,
    slug: 'differential-diagnosis',
    title: 'Differential Diagnosis (DDx)',
    description:
      'Led the design of an advanced differential diagnosis tool that empowers SREs to compare system states and pinpoint root causes. Established a cohesive design system for data-dense interfaces while maintaining clarity and usability.',
  },
  {
    id: 6,
    slug: 'distributed-tracing',
    title: 'Distributed Tracing',
    description:
      'Designed an intuitive distributed tracing interface that helps engineers quickly identify performance bottlenecks across microservices. Created a visual language that transforms complex trace data into actionable insights, reducing mean time to resolution by 60%.',
  },
  {
    id: 7,
    slug: 'data-and-insights',
    title: 'Data & Insights',
    description:
      "As a Design Lead, I helped lead the creation of a comprehensive data visualization and analytics platform that empowers experimentation engineers, data scientists and machine learning engineers to understand their audience. I also managed product designers to work with cross-functional teams that deliver internal tools that drive strategic insights for Spotify's Engineering Community that serves millions of creators and listeners worldwide.",
  },
  {
    id: 8,
    slug: 'tanzu-app-transformer',
    title: 'Tanzu App Transformer',
    description:
      'As Product Design Lead, designed an innovative platform that helps enterprises modernize legacy applications for cloud-native environments. Translated complex technical workflows into intuitive experiences that accelerate digital transformation initiatives.',
  },
  {
    id: 9,
    slug: 'tracker-redesign',
    title: 'Tracker Redesign',
    description:
      'Served as Product Design Lead and Manager for a complete platform redesign. Modernized the agile project management experience while maintaining the speed and efficiency that teams depend on. Led design strategy, user research, and execution across web and mobile.',
  },
  {
    id: 10,
    slug: 'project-rioja',
    title: 'Project Rioja',
    description:
      'Led product design for a sophisticated investment management platform serving institutional clients. Created elegant interfaces for complex financial instruments while ensuring regulatory compliance and building trust through thoughtful design decisions.',
  },
] as const

export const CASE_STUDY_PATHS = WORK_PAGES.map(
  (project) => `/work/${project.slug}` as const,
)

export function workPath(project: { slug: string }): string {
  return `/work/${project.slug}`
}

/** Earlier case study slugs, kept so old links redirect. Mirror new entries in vercel.json. */
export const LEGACY_WORK_SLUGS: Record<string, string> = {
  'onboarding': 'developer-onboarding',
  'alerts': 'alert-deciphering',
  'comments': 'comments-and-collaboration',
  'control-plane': 'trace-control-plane',
  'ddx': 'differential-diagnosis',
  'tracing': 'distributed-tracing',
  'insights': 'data-and-insights',
  'tanzu': 'tanzu-app-transformer',
  'tracker': 'tracker-redesign',
  'rioja': 'project-rioja',
}

export function canonicalWorkSegment(segment: string): string {
  return LEGACY_WORK_SLUGS[segment] ?? segment
}

export function findWorkPage(segment: string) {
  const slug = canonicalWorkSegment(segment)
  return WORK_PAGES.find(
    (project) => project.slug === slug || String(project.id) === slug,
  )
}

export function workSlugForId(id: number): string {
  const page = WORK_PAGES.find((project) => project.id === id)
  if (!page) {
    throw new Error(`Missing work slug for project ${id}`)
  }
  return page.slug
}

export const INDEXABLE_PATHS = [
  '/', ABOUT_PATH, '/resume', PROCESS_PATH, IDEAS_PATH,
  ...blogPosts.map(ideasPostPath),
  ...CASE_STUDY_PATHS,
] as const

export interface SeoPage {
  path: string
  title: string
  description: string
  ogType: 'website' | 'profile'
  jsonLd: unknown[]
}

export function normalizePathname(pathname: string): string {
  const path = pathname.split('?')[0] ?? '/'
  if (path === '' || path === '/') {
    return '/'
  }
  return path.replace(/\/+$/, '')
}

export function getSeoPage(pathname: string): SeoPage {
  const path = normalizePathname(pathname)

  if (path === ABOUT_PATH || path === '/about-me') {
    return {
      path: ABOUT_PATH,
      title: ABOUT_TITLE,
      description: ABOUT_DESCRIPTION,
      ogType: 'profile',
      jsonLd: [personJsonLd(), profilePageJsonLd()],
    }
  }

  const workMatch = path.match(/^\/work\/([^/]+)$/)
  if (workMatch) {
    const work = findWorkPage(workMatch[1])
    if (work) {
      return {
        path: workPath(work),
        title: `${work.title} | Roxanne Mustafa`,
        description: work.description,
        ogType: 'website',
        jsonLd: [personJsonLd()],
      }
    }
  }

  if (path === '/resume') {
    return {
      path: '/resume',
      title: 'Résumé | Roxanne Mustafa',
      description: RESUME_SUMMARY,
      ogType: 'website',
      jsonLd: [personJsonLd()],
    }
  }

  if (path === PROCESS_PATH) {
    return {
      path: PROCESS_PATH,
      title: `${PROCESS_LABEL} | Roxanne Mustafa`,
      description: 'How Roxanne Mustafa helps teams understand the people who use complex technical products, bringing research, systems thinking, and AI-assisted analysis together to design responsibly.',
      ogType: 'website',
      jsonLd: [personJsonLd()],
    }
  }

  if (path === IDEAS_PATH) {
    return {
      path: IDEAS_PATH,
      title: `${IDEAS_LABEL} | Roxanne Mustafa`,
      description: HOME_DESCRIPTION,
      ogType: 'website',
      jsonLd: [personJsonLd()],
    }
  }

  const post = blogPosts.find((post) => path === ideasPostPath(post))
  if (post) {
    return {
      path,
      title: `${post.title} | Roxanne Mustafa`,
      description: post.subtitle,
      ogType: 'website',
      jsonLd: [personJsonLd()],
    }
  }

  return {
    path: '/',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    ogType: 'website',
    jsonLd: [personJsonLd()],
  }
}

function escapeAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

export function seoHeadMarkup(page: SeoPage): string {
  const canonical = canonicalUrl(page.path)
  const image = `${SITE_ORIGIN}${OG_IMAGE_PATH}`
  const jsonLd = page.jsonLd
    .map((node) => `<script type="application/ld+json">${JSON.stringify(node)}</script>`)
    .join('\n    ')

  return `<!--seo-start-->
    <title>${escapeAttr(page.title)}</title>
    <meta name="description" content="${escapeAttr(page.description)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:type" content="${page.ogType}" />
    <meta property="og:title" content="${escapeAttr(page.title)}" />
    <meta property="og:description" content="${escapeAttr(page.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:site_name" content="Roxanne Mustafa" />
    <meta property="og:locale" content="en_US" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(page.title)}" />
    <meta name="twitter:description" content="${escapeAttr(page.description)}" />
    <meta name="twitter:image" content="${image}" />
    ${jsonLd}
    <!--seo-end-->`
}

export function htmlFileForPath(pathname: string): string {
  const path = normalizePathname(pathname)
  if (path === '/') {
    return 'index.html'
  }
  return `${path.replace(/^\//, '')}.html`
}

export function canonicalUrl(pathname: string): string {
  if (pathname === '/' || pathname === '') {
    return `${SITE_ORIGIN}/`
  }
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`
  return `${SITE_ORIGIN}${normalized.replace(/\/+$/, '')}`
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON_NAME,
    url: `${SITE_ORIGIN}/`,
    jobTitle: PERSON_JOB_TITLE,
    description: PERSON_DESCRIPTION,
    image: `${SITE_ORIGIN}${OG_IMAGE_PATH}`,
    knowsAbout: [...PERSON_KNOWS_ABOUT],
    sameAs: [LINKEDIN_URL],
  }
}

export function profilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: canonicalUrl(ABOUT_PATH),
    name: ABOUT_TITLE,
    mainEntity: {
      '@id': PERSON_ID,
    },
  }
}

export function robotsTxt(): string {
  return [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    '',
  ].join('\n')
}

export function sitemapXml(): string {
  const urls = INDEXABLE_PATHS.map((path) => {
    const loc = canonicalUrl(path)
    return `  <url>\n    <loc>${loc}</loc>\n  </url>`
  }).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}
