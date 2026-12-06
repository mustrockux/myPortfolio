import { useState, useRef, useEffect, useLayoutEffect, Fragment } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ProjectGrid } from './components/ProjectGrid';
import { ProjectDetail } from './components/ProjectDetail';
import { Resume } from './components/Resume';
import { ComingSoon } from './components/ComingSoon';
import { SocialLinks } from './components/SocialLinks';
import { AboutSection } from './components/AboutSection';
import { MyProcess } from './components/MyProcess';
import { ProcessPage } from './components/ProcessPage';
import { WhatShapesMe } from './components/WhatShapesMe';
import { ContactForm } from './components/ContactForm';
import { BlogList } from './components/BlogList';
import { blogPosts } from '../data/blogPosts';
import { BlogPost } from './components/BlogPost';
import { featuredCaseStudies, projects, type Project } from '../data/projects';
import { Seo } from '../seo/Seo';
import {
  ABOUT_LABEL,
  ABOUT_PATH,
  PROCESS_PATH,
  IDEAS_LABEL,
  IDEAS_PATH,
  HOME_FOCUS_AREAS,
  HOME_H1,
  getSeoPage,
  ideasPostPath,
  workPath,
} from '../seo/config';
import ideasIcon from '../assets/ideas-hero-icon.svg';
import balanceIcon from 'figma:asset/92bce02428686bcce9c41d88339ae8a5646ebba0.png';
import penIcon from "figma:asset/6cd455197da7d4377698c1048f1f62600c81c809.png";
import processIcon from "figma:asset/69f971fcb27c459905b38880b1dd3f5e80470fc3.png";
import silhouetteIcon from "figma:asset/536f24100731a9befdf4d6309a65b02ad3e752a4.png";
import resumeIcon from "figma:asset/9db0df807aed7acc3ac181bebee92c4292e50e26.png";

const MENU_ITEMS = [
  { id: 'work', label: 'Work', href: '/#work', icon: penIcon },
  { id: 'process', label: 'Process', href: '/#process', icon: processIcon },
  { id: 'about', label: ABOUT_LABEL, href: '/#about', icon: silhouetteIcon },
  { id: 'resume', label: 'Résumé', href: '/resume', icon: resumeIcon },
  { id: 'ideas', label: IDEAS_LABEL, href: IDEAS_PATH, icon: ideasIcon },
] as const;

const navIcons: Record<string, string> = Object.fromEntries(MENU_ITEMS.map(({ id, icon }) => [id, icon]));

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  const [hoveredNavItem, setHoveredNavItem] = useState<string | null>(null);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuDocked, setMenuDocked] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuSlotRef = useRef<HTMLDivElement>(null);
  const dockingRef = useRef(false);
  const menuFocus = useRef<string | null>(null);
  const lastViewedProjectId = useRef<number | null>(null);
  const returnStack = useRef<Array<{ pathname: string; hash: string; scrollY: number }>>([]);
  const pendingRestore = useRef<{ pathname: string; hash: string; scrollY: number } | null>(null);
  const projectTopTimer = useRef<number | null>(null);

  // Derive page state from URL
  const path = location.pathname;
  const showIdeas = path === IDEAS_PATH;
  const selectedPost = blogPosts.find((post) => path === ideasPostPath(post)) ?? null;
  const showResume = path === '/resume';
  const showProcessPage = path === PROCESS_PATH;
  const showWhatShapesMe = path === ABOUT_PATH || path === '/about-me';
  const showDetailPage = showResume || showProcessPage || showWhatShapesMe;
  const workSegment = path.startsWith('/work/') ? path.slice('/work/'.length) : '';
  const selectedProject = workSegment
    ? (projects.find((p) => p.slug === workSegment || String(p.id) === workSegment) ?? null)
    : null;
  const showHomeHero =
    !selectedProject &&
    !showDetailPage &&
    !showIdeas &&
    !selectedPost;

  useEffect(() => {
    if (path === '/about-me') {
      navigate(ABOUT_PATH, { replace: true });
      return;
    }
    if (!workSegment || !selectedProject) return;
    const canonical = workPath(selectedProject);
    if (canonical !== path) {
      navigate(canonical, { replace: true });
    }
  }, [path, workSegment, selectedProject, navigate]);

  const menuCurrent = (id: string) => {
    if (id === 'resume' && showResume) return 'page';
    if (id === 'ideas' && showIdeas) return 'page';
    if (id === 'ideas' && selectedPost) return 'location';
    return undefined;
  };

  useLayoutEffect(() => {
    if (!showHomeHero) return;
    const slot = menuSlotRef.current;
    const header = headerRef.current;
    if (!slot || !header) return;
    let frame = 0;
    const measure = () => {
      const next = slot.getBoundingClientRect().top <= header.getBoundingClientRect().bottom + 12;
      if (next === dockingRef.current) return;
      const active = document.activeElement;
      const oldMenu = next ? slot : header.querySelector('#portfolio-menu-header');
      menuFocus.current = active instanceof HTMLElement && oldMenu?.contains(active) ? active.dataset.menuItem ?? null : null;
      dockingRef.current = next;
      setHoveredNavItem(null);
      setMenuDocked(next);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const resize = new ResizeObserver(schedule);
    resize.observe(header);
    resize.observe(slot.parentElement ?? slot);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [showHomeHero]);

  useLayoutEffect(() => {
    const id = menuFocus.current;
    if (!showHomeHero || !id) return;
    const menu = menuDocked ? headerRef.current?.querySelector('#portfolio-menu-header') : menuSlotRef.current;
    menu?.querySelector<HTMLElement>(`[data-menu-item="${id}"]`)?.focus({ preventScroll: true });
    menuFocus.current = null;
  }, [menuDocked, showHomeHero]);

  // Standalone pages use the document scroll, not an overlay or the landing page's scroll position.
  useLayoutEffect(() => {
    if (showDetailPage && pendingRestore.current?.pathname !== path) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [path, showDetailPage]);

  // Keep the last viewed case study in sync for every entry path:
  // homepage clicks, /about links, direct URLs, and next-project navigation.
  useEffect(() => {
    if (selectedProject) {
      lastViewedProjectId.current = selectedProject.id;
    }
  }, [selectedProject]);

  // Hovered section icons must not persist after leaving (mouseLeave
  // often does not fire when the secondary nav unmounts on navigation).
  useEffect(() => {
    setHoveredNavItem(null);
  }, [path]);

  const captureReturnSpot = () => {
    pendingRestore.current = null;
    const spot = {
      pathname: location.pathname,
      hash: location.hash,
      scrollY: window.scrollY,
    };
    const last = returnStack.current[returnStack.current.length - 1];
    if (last && last.pathname === spot.pathname && last.hash === spot.hash) {
      last.scrollY = spot.scrollY;
      return;
    }
    returnStack.current.push(spot);
  };

  const closeToOrigin = () => {
    setHoveredNavItem(null);
    if (projectTopTimer.current != null) {
      window.clearTimeout(projectTopTimer.current);
      projectTopTimer.current = null;
    }
    const spot = returnStack.current.pop();
    pendingRestore.current = spot ?? null;
    if (spot) navigate({ pathname: spot.pathname || '/', hash: spot.hash });
    else navigate('/#work');
  };

  const goToIdeasIndex = () => {
    const last = returnStack.current[returnStack.current.length - 1];
    if (last?.pathname === IDEAS_PATH) {
      returnStack.current.pop();
    }
    pendingRestore.current = null;
    navigate(IDEAS_PATH);
  };

  const goHomeTop = () => {
    setHoveredNavItem(null);
    returnStack.current = [];
    pendingRestore.current = null;
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a');
      if (!link || link.hasAttribute('data-portfolio-back')) return;
      const href = link.getAttribute('href');
      if (!href || link.getAttribute('target') === '_blank') return;
      if (/^(https?:|mailto:|tel:)/i.test(href)) return;
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (href.startsWith('#')) return;
      if (url.pathname === path) return;
      captureReturnSpot();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [path, location.hash, location.pathname]);

  const handleOpenProject = (project: Project) => {
    lastViewedProjectId.current = project.id;
    if (projectTopTimer.current != null) {
      window.clearTimeout(projectTopTimer.current);
    }
    projectTopTimer.current = window.setTimeout(() => {
      if (window.location.pathname.startsWith('/work/')) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      projectTopTimer.current = null;
    }, 300);
  };

  const handleCloseProject = () => {
    closeToOrigin();
  };

  // Handle going to next project
  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
    const nextProject = projects[(currentIndex + 1) % projects.length];
    navigate(workPath(nextProject));
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const navOffset = (headerRef.current?.offsetHeight ?? 88) + 16;
    const y = element.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: y, behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  const activateMenuLink = (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setMobileMenuOpen(false);
    setHoveredNavItem(null);
    if (href.startsWith('/#') && path === '/' && location.hash === href.slice(1)) {
      scrollToSection(href.slice(2));
    } else if (href === path && (showDetailPage || showIdeas)) {
      if (showIdeas) document.getElementById('portfolio-ideas-scroll')?.scrollTo({ top: 0, behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      navigate(href);
    }
  };

  useEffect(() => {
    const spot = pendingRestore.current;
    if (spot && path === (spot.pathname || '/')) {
      const apply = () => {
        if (pendingRestore.current === spot) window.scrollTo({ top: spot.scrollY, behavior: 'instant' });
      };
      apply();
      const timers = [50, 200, 400, 800].map((ms) => window.setTimeout(apply, ms));
      const done = window.setTimeout(() => {
        if (pendingRestore.current === spot) pendingRestore.current = null;
      }, 850);
      return () => {
        timers.forEach((timer) => window.clearTimeout(timer));
        window.clearTimeout(done);
      };
    }
    if (pendingRestore.current) return;
    if (!showHomeHero) return;
    const id = location.hash.replace(/^#/, '');
    if (!id) return;
    const timer = window.setTimeout(() => scrollToSection(id), 80);
    return () => window.clearTimeout(timer);
  }, [path, showHomeHero, location.hash]);

  const filterCategories = [
    "AI-Workflow",
    "Data Visualization",
    "Design Leadership",
    "Mentorship",
    "Practice Growth",
    "Product Strategy",
    "Service Design",
    "Visual Design",
    "X-Function Collaboration"
  ];

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const filteredProjects = selectedFilters.length === 0
    ? projects
    : projects.filter(project =>
        project.tags.some(tag => selectedFilters.includes(tag))
      );

  const pageSeo = getSeoPage(path);

  return (
    <div className={showDetailPage ? "min-h-screen bg-background [overflow-anchor:none]" : "min-h-screen bg-background"}>
      <Seo
        title={pageSeo.title}
        description={pageSeo.description}
        path={pageSeo.path}
        jsonLd={pageSeo.jsonLd}
        ogType={pageSeo.ogType}
      />
      {/* Coming Soon Page - Full Screen Overlay */}
      <AnimatePresence>
        {showComingSoon && (
          <ComingSoon onClose={() => setShowComingSoon(false)} />
        )}
      </AnimatePresence>

      {/* Blog Post - Full Screen Overlay */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 bg-background z-[90] overflow-y-auto">
            <BlogPost
              post={selectedPost}
              onBack={goToIdeasIndex}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Blog List - Full Screen Overlay */}
      <AnimatePresence>
        {showIdeas && !selectedPost && (
          <div id="portfolio-ideas-scroll" className="fixed inset-0 bg-background z-[80] overflow-y-auto">
            <BlogList
              posts={blogPosts}
              onPostClick={(post) => {
                captureReturnSpot();
                navigate(ideasPostPath(post));
              }}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Navigation - Minimal and Clean - Fixed to top */}
      <motion.header
        ref={headerRef}
        id="portfolio-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-[110] bg-background border-b border-border/40"
        style={{ fontFamily: 'var(--font-lato)' }}
      >
        <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-16 py-4 sm:py-6 flex justify-between items-center">
          <motion.a
            href="/"
            whileHover={{ color: 'var(--brand-accent-readable)' }}
            className="relative cursor-pointer transition-colors duration-100 flex items-center"
            onClick={(e) => {
              e.preventDefault();
              goHomeTop();
            }}
          >
            <span
              className="tracking-[0.1em]"
              style={{ fontWeight: 900, fontSize: '12px' }}
            >
              ROXANNE MUSTAFA
            </span>
            <AnimatePresence initial={false}>
              {showHomeHero && !menuDocked && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -4 }}
                  transition={{ duration: reduceMotion ? 0 : 0.14 }}
                  className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap text-xs font-black uppercase tracking-[0.1em] text-muted-foreground sm:inline"
                >
                  Product Designer &amp; Creative Leader
                </motion.span>
              )}
            </AnimatePresence>
          </motion.a>
          {(!showHomeHero || menuDocked) && (
            <motion.nav
              id="portfolio-menu-header"
              aria-label="Portfolio menu"
              initial={showHomeHero && !reduceMotion ? { opacity: 0, y: 36 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.24, ease: 'easeOut' }}
              className="hidden items-center gap-4 md:flex lg:gap-7"
            >
              {MENU_ITEMS.map(({ id, label, href }) => (
                <a
                  key={id}
                  href={href}
                  data-menu-item={id}
                  aria-current={menuCurrent(id)}
                  className="portfolio-header-link whitespace-nowrap text-xs font-black tracking-[0.1em] uppercase hover:text-brand-accent-readable focus-visible:text-brand-accent-readable"
                  onClick={(event) => activateMenuLink(event, href)}
                >
                  {label}
                </a>
              ))}
            </motion.nav>
          )}
          <div className="flex gap-3 items-center">
            {/* Hamburger Menu Button - Visible on md and below */}
            <motion.button
              whileHover={{ opacity: 0.5 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-9 h-9 rounded-full border-2 border-foreground flex flex-col items-center justify-center gap-[6px] transition-all duration-100 p-2"
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuOpen ? "portfolio-menu-mobile" : undefined}
            >
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-full h-[2px] bg-foreground origin-center"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-full h-[2px] bg-foreground origin-center"
              />
            </motion.button>

            <SocialLinks onEmail={() => setShowContactForm(true)} />
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[105] md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-background/95 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Menu Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute right-0 top-[88px] bottom-0 w-[85%] max-w-[400px] bg-background border-l border-border/40 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <nav id="portfolio-menu-mobile" aria-label="Portfolio menu" className="flex h-full flex-col gap-6 overflow-y-auto p-8" style={{ fontFamily: 'var(--font-lato)' }}>
                {MENU_ITEMS.map(({ id, label, href }) => (
                  <motion.a
                    key={id}
                    whileHover={{ x: 8, color: 'var(--brand-accent-readable)' }}
                    href={href}
                    aria-current={menuCurrent(id)}
                    className="portfolio-header-link border-b border-border/30 py-3 text-lg font-black tracking-[0.1em] uppercase"
                    onClick={(event) => activateMenuLink(event, href)}
                  >
                    {label}
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content wrapper with padding for fixed nav */}
      <div className={showHomeHero ? "pt-[88px]" : undefined}>
        {/* Hero Section - Stark and Spacious - Hide immediately when project selected */}
        {showHomeHero && (
          <AnimatePresence>
            <motion.section
              key="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="min-h-[calc(100vh-144px)] flex flex-col relative overflow-x-hidden"
            >
              {/* Hero Content - Takes up remaining space */}
              <div className="flex-1 flex items-center justify-center px-8 md:px-16 relative">
                {/* Background balance icon - loads first. Focus line is pinned to the
                    image box so it stays just below the see-saw at any viewport. */}
                <div
                  className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
                >
                  <div className="relative w-full max-w-[1152px]">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{
                        opacity: hoveredNavItem ? 0 : 0.4,
                        scale: 1,
                        rotate: hoveredNavItem ? 0 : [-1.5, 1.5, -1.5],
                      }}
                      transition={{
                        opacity: { duration: 0.6, ease: "easeOut" },
                        scale: { duration: 0.6, ease: "easeOut" },
                        rotate: {
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }}
                    >
                      <img
                        src={balanceIcon}
                        alt=""
                        className="h-auto w-full object-contain"
                      />
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1, delay: 1.8, ease: "easeOut" }}
                      className="absolute left-0 right-0 top-full z-10 mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4"
                      style={{
                        fontFamily: "var(--font-lato)",
                        fontWeight: 700,
                        fontSize: "11.5px",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "hsl(0, 0%, 45%)",
                      }}
                    >
                      {HOME_FOCUS_AREAS.map((area, index) => (
                        <Fragment key={area}>
                          {index > 0 && (
                            <span aria-hidden="true" className="text-brand-decoration">
                              •
                            </span>
                          )}
                          <span>{area}</span>
                        </Fragment>
                      ))}
                    </motion.p>
                  </div>
                </div>

                {/* Hovered navigation icon - appears on nav hover */}
                <AnimatePresence>
                  {hoveredNavItem && (
                    <motion.div
                      key={hoveredNavItem}
                      data-hero-icon={hoveredNavItem}
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{
                        opacity: 0.4,
                        scale: [1, 1.03, 1]
                      }}
                      exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.25, ease: "easeOut" } }}
                      transition={{
                        opacity: { duration: 0.6, ease: "easeOut" },
                        scale: {
                          duration: 4.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }
                      }}
                      className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
                    >
                      <img
                        src={navIcons[hoveredNavItem]}
                        alt=""
                        className="w-full h-full object-contain"
                        style={{
                          maxWidth: hoveredNavItem === 'contact' || hoveredNavItem === 'resume' ? '600px' : '800px',
                          maxHeight: hoveredNavItem === 'contact' || hoveredNavItem === 'resume' ? '400px' : '500px'
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Identity and tagline */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 1.4, ease: "easeOut" }}
                  className="max-w-5xl mx-auto text-center relative z-10"
                  style={{ marginTop: '-40px' }}
                >
                  <h1
                    className="portfolio-section-heading portfolio-hero-name relative z-10"
                  >
                    {HOME_H1}
                  </h1>
                  <p
                    className="relative z-10 mt-6 text-brand-decoration"
                    style={{
                      fontFamily: 'var(--font-bodoni)',
                      fontSize: 'clamp(32px, 8vw, 65px)',
                      fontWeight: 400,
                      fontStyle: 'normal',
                      letterSpacing: '0.05em',
                      wordSpacing: '0.15em',
                      lineHeight: '1.2',
                      textDecoration: 'none',
                      textTransform: 'none',
                    }}
                  >
                    Design. Balance. Create.
                  </p>
                </motion.div>

              </div>
            </motion.section>
          </AnimatePresence>
        )}

        {/* Section navigation shares its order and destinations with the mobile menu. */}
        {showHomeHero && (
          <div ref={menuSlotRef} className="md:h-[69px]">
            {!menuDocked && (
              <motion.nav
                id="portfolio-menu"
                aria-label="Portfolio menu"
                className="z-40 hidden h-full border-t border-border/40 bg-background px-4 shadow-sm md:flex md:items-center md:px-16"
                style={{ fontFamily: 'var(--font-lato)' }}
              >
                <div className="mx-auto flex max-w-[1800px] justify-center gap-6 sm:gap-8 md:gap-12">
                  {MENU_ITEMS.map(({ id, label, href }) => (
                    <motion.a
                      key={id}
                      whileHover={{ color: 'var(--brand-accent-readable)' }}
                      transition={{ duration: 0.1 }}
                      href={href}
                      data-menu-item={id}
                      className="group relative text-sm font-black tracking-[0.1em] uppercase"
                      onClick={(event) => activateMenuLink(event, href)}
                      onMouseEnter={() => setHoveredNavItem(id)}
                      onMouseLeave={() => setHoveredNavItem(null)}
                      onFocus={() => setHoveredNavItem(id)}
                      onBlur={() => setHoveredNavItem(null)}
                    >
                      {label}
                      <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-0 bg-brand-accent-readable transition-all duration-100 group-hover:w-full" />
                    </motion.a>
                  ))}
                </div>
              </motion.nav>
            )}
          </div>
        )}

        {/* Standalone pages share the document layout and persistent site header. */}
        {showResume && <Resume />}
        {showProcessPage && <ProcessPage />}
        {showWhatShapesMe && <WhatShapesMe caseStudies={featuredCaseStudies} />}

        {/* Projects Section */}
        {!showDetailPage && (
          <AnimatePresence mode={showHomeHero ? "sync" : "wait"}>
            {showHomeHero ? (
              <motion.section
                key="projects"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                id="work"
                className="py-10 sm:py-12 md:py-16 px-8 md:px-16"
              >
                <div className="max-w-[1800px] mx-auto">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mb-16"
                  >
                    <h2 className="portfolio-section-heading">
                      WORK
                    </h2>
                  </motion.div>

                  {/* Filter Pills */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mb-16"
                    style={{ fontFamily: 'var(--font-lato)' }}
                  >
                    <div
                      className="text-foreground/60 mb-3"
                      style={{
                        fontWeight: 700,
                        fontSize: '11px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase'
                      }}
                    >
                      Filter by
                    </div>
                    <div className="flex flex-wrap gap-0.5" role="group" aria-label="Filter Work projects">
                      {filterCategories.map((filter) => (
                        <motion.button
                          key={filter}
                          onClick={() => toggleFilter(filter)}
                          aria-pressed={selectedFilters.includes(filter)}
                          type="button"
                          className="work-filter"
                        >
                          <span className="portfolio-pill">{filter}</span>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>

                  <ProjectGrid
                    projects={filteredProjects}
                    onProjectClick={handleOpenProject}
                  />
                </div>
              </motion.section>
            ) : selectedProject ? (
              <ProjectDetail
                key={selectedProject.id}
                project={selectedProject}
                onClose={handleCloseProject}
                onNext={handleNextProject}
              />
            ) : null}
          </AnimatePresence>
        )}

        {showHomeHero && (
          <>
            <MyProcess />
            <AboutSection />
            <footer id="contact" className="border-t border-border px-4 py-8 sm:px-8 md:px-16">
              <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-4">
                <p className="text-sm font-bold tracking-[0.08em] uppercase" style={{ fontFamily: 'var(--font-lato)' }}>
                  Roxanne Mustafa
                </p>
                <SocialLinks onEmail={() => setShowContactForm(true)} />
              </div>
            </footer>
          </>
        )}
      </div>

      {/* Contact Form Modal */}
      <ContactForm isOpen={showContactForm} onClose={() => setShowContactForm(false)} />
    </div>
  );
}