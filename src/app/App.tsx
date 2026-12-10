import { usePortfolioReducedMotion } from './hooks/usePortfolioReducedMotion';
import { useCallback, useState, useRef, useEffect, useLayoutEffect, Fragment } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'motion/react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ProjectGrid } from './components/ProjectGrid';
import { ProjectDetail } from './components/ProjectDetail';
import { BlogList, BlogPost, ExperimentsPage, ProcessPage, Resume, WhatShapesMe } from './SecondaryRoutes';
import { ComingSoon } from './components/ComingSoon';
import { SocialLinks } from './components/SocialLinks';
import { AboutSection } from './components/AboutSection';
import { ContactForm } from './components/ContactForm';
import { blogPosts } from '../data/blogPosts';
import { projects } from '../data/projects';
import { Seo } from '../seo/Seo';
import {
  ABOUT_LABEL,
  ABOUT_PATH,
  PROCESS_LABEL,
  PROCESS_PATH,
  IDEAS_LABEL,
  IDEAS_PATH,
  EXPERIMENTS_LABEL,
  EXPERIMENTS_PATH,
  HOME_FOCUS_AREAS,
  HOME_H1,
  getSeoPage,
  ideasPostPath,
  workPath,
} from '../seo/config';
import ideasIcon from '../assets/ideas-hero-icon.svg';
import experimentsIcon from '../assets/experiments-hero-icon.svg';
import faviconMark from '../imports/image.png';
import balanceIcon from 'figma:asset/92bce02428686bcce9c41d88339ae8a5646ebba0.png';
import penIcon from "figma:asset/6cd455197da7d4377698c1048f1f62600c81c809.png";
import processIcon from "figma:asset/69f971fcb27c459905b38880b1dd3f5e80470fc3.png";
import silhouetteIcon from "figma:asset/536f24100731a9befdf4d6309a65b02ad3e752a4.png";
import resumeIcon from "figma:asset/9db0df807aed7acc3ac181bebee92c4292e50e26.png";

type MenuItem = { id: string; label: string; href: string; icon: string; badge?: string };

const MENU_ITEMS: readonly MenuItem[] = [
  { id: 'work', label: 'Work', href: '/#work', icon: penIcon },
  { id: 'process', label: PROCESS_LABEL, href: PROCESS_PATH, icon: processIcon },
  { id: 'about', label: ABOUT_LABEL, href: '/#about', icon: silhouetteIcon },
  { id: 'resume', label: 'Résumé', href: '/resume', icon: resumeIcon },
  { id: 'ideas', label: IDEAS_LABEL, href: IDEAS_PATH, icon: ideasIcon },
  { id: 'experiments', label: EXPERIMENTS_LABEL, href: EXPERIMENTS_PATH, icon: experimentsIcon, badge: 'coming soon' },
];

const LANDING_SECTIONS = ['work', 'about'] as const;
type LandingSection = typeof LANDING_SECTIONS[number];

const navIcons: Record<string, string> = Object.fromEntries(MENU_ITEMS.map(({ id, icon }) => [id, icon]));

function MenuLabel({ label, badge, compact = false }: Pick<MenuItem, 'label' | 'badge'> & { compact?: boolean }) {
  if (!badge) return label;
  if (!compact) {
    return (
      <>
        {label}
        <span className="ml-1.5 text-[0.72em] font-bold tracking-[0.06em] text-foreground/65">({badge})</span>
      </>
    );
  }
  // The header row is width-limited, so the badge shrinks to a superscript there.
  return (
    <>
      {label}
      <sup aria-hidden="true" className="ml-1 align-super text-[9px] leading-none tracking-[0.08em] text-brand-accent-readable">Soon</sup>
      <span className="sr-only"> ({badge})</span>
    </>
  );
}

const MENU_LINK_METRICS = 'whitespace-nowrap text-sm font-black uppercase tracking-[0.1em]';

function PortfolioMenuLinks({
  menuCurrent,
  onActivate,
  onHover,
}: {
  menuCurrent: (id: string) => 'page' | 'location' | undefined;
  onActivate: (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => void;
  onHover: (id: string | null) => void;
}) {
  return (
    <>
      {MENU_ITEMS.map(({ id, label, href, badge }) => (
        <a
          key={id}
          href={href}
          data-menu-item={id}
          aria-current={menuCurrent(id)}
          className={`portfolio-header-link group relative ${MENU_LINK_METRICS} hover:text-brand-accent-readable focus-visible:text-brand-accent-readable`}
          onClick={(event) => onActivate(event, href)}
          onMouseEnter={() => onHover(id)}
          onMouseLeave={() => onHover(null)}
          onFocus={() => onHover(id)}
          onBlur={() => onHover(null)}
        >
          <MenuLabel label={label} badge={badge} compact />
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-0 bg-brand-accent-readable transition-all duration-100 group-hover:w-full" />
        </a>
      ))}
    </>
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const reduceMotion = usePortfolioReducedMotion();

  const [hover, setHover] = useState<{ item: string; entry: string } | null>(null);
  const hoveredNavItem = hover?.entry === location.key ? hover.item : null;
  const setHoveredNavItem = useCallback((item: string | null) => {
    setHover(item ? { item, entry: location.key } : null);
  }, [location.key]);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuDocked, setMenuDocked] = useState(false);
  const headerMenuY = useMotionValue(0);
  const [activeLandingSection, setActiveLandingSection] = useState<LandingSection | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const headerRowRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const navGroupMeasureRef = useRef<HTMLDivElement>(null);
  const [navCollapsed, setNavCollapsed] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const menuSlotRef = useRef<HTMLDivElement>(null);
  const dockingRef = useRef(false);
  const menuFocus = useRef<string | null>(null);

  // Derive page state from URL
  const path = location.pathname;
  const showIdeas = path === IDEAS_PATH;
  const selectedPost = blogPosts.find((post) => path === ideasPostPath(post)) ?? null;
  const showResume = path === '/resume';
  const showProcessPage = path === PROCESS_PATH;
  const showExperiments = path === EXPERIMENTS_PATH;
  const showWhatShapesMe = path === ABOUT_PATH || path === '/about-me';
  const showDetailPage = showResume || showProcessPage || showWhatShapesMe || showExperiments;
  const workSegment = path.startsWith('/work/') ? path.slice('/work/'.length) : '';
  const selectedProject = workSegment
    ? (projects.find((p) => p.slug === workSegment || String(p.id) === workSegment) ?? null)
    : null;
  const projectIndex = selectedProject ? projects.indexOf(selectedProject) : -1;
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject = projectIndex >= 0 ? projects[(projectIndex + 1) % projects.length] : null;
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
    if (id === 'work' && selectedProject) return 'location';
    if (id === 'about' && showWhatShapesMe) return 'location';
    if (id === 'process' && showProcessPage) return 'page';
    if (id === 'experiments' && showExperiments) return 'page';
    if (showHomeHero && id === activeLandingSection) return 'location';
    return undefined;
  };

  useLayoutEffect(() => {
    if (!showHomeHero) return;
    const slot = menuSlotRef.current;
    const header = headerRef.current;
    if (!slot || !header) return;
    let frame = 0;
    let previousSection: LandingSection | null | undefined;
    const measure = () => {
      const headerBottom = header.getBoundingClientRect().bottom;
      const activeLine = headerBottom + Math.min(96, window.innerHeight * 0.16);
      let activeSection: LandingSection | null = null;
      let aboutTop = Infinity;
      for (const id of LANDING_SECTIONS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
        if (top <= activeLine) activeSection = id;
        if (id === 'about') aboutTop = top;
      }
      const scroller = document.scrollingElement;
      // About can be fully visible at the end without reaching the active line.
      if (scroller && scroller.scrollTop > 0 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2 && aboutTop < window.innerHeight) {
        activeSection = 'about';
      }
      if (activeSection !== previousSection) {
        previousSection = activeSection;
        setActiveLandingSection(activeSection);
      }

      // The bar has a 1px top border, so its links sit 1px lower than the header row's.
      const rowHeight = headerRowRef.current?.offsetHeight ?? header.offsetHeight;
      const tuck = Math.min(Math.max(slot.getBoundingClientRect().top - header.getBoundingClientRect().top + 1, 0), rowHeight);
      headerMenuY.set(tuck);
      const next = tuck <= rowHeight / 2;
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
  }, [showHomeHero, setHoveredNavItem, headerMenuY]);

  useLayoutEffect(() => {
    const id = menuFocus.current;
    if (!showHomeHero || !id) return;
    const menu = menuDocked ? headerRef.current?.querySelector('#portfolio-menu-header') : menuSlotRef.current;
    menu?.querySelector<HTMLElement>(`[data-menu-item="${id}"]`)?.focus({ preventScroll: true });
    menuFocus.current = null;
  }, [menuDocked, showHomeHero]);

  // Standalone pages use the document scroll, not an overlay or the landing page's scroll position.
  useLayoutEffect(() => {
    if (showDetailPage) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [path, showDetailPage]);

  useLayoutEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    if (mobileMenuOpen && !drawer.open) {
      drawer.showModal();
      drawer.querySelector<HTMLAnchorElement>('nav a')?.focus({ preventScroll: true });
    } else if (!mobileMenuOpen && drawer.open) {
      drawer.close();
    }
  }, [mobileMenuOpen]);

  useLayoutEffect(() => {
    const row = headerRowRef.current;
    const brand = brandRef.current;
    const social = socialRef.current;
    const links = navGroupMeasureRef.current;
    if (!row || !brand || !social || !links) return;

    // One rule for every page: the links show only where the centered header slot can hold them.
    const measure = () => {
      const rowStyle = getComputedStyle(row);
      const rowPad = parseFloat(rowStyle.paddingLeft) + parseFloat(rowStyle.paddingRight);
      const rowHalf = (row.clientWidth - rowPad) / 2;
      const sideRoom = rowHalf - Math.max(brand.offsetWidth, social.offsetWidth) - 24;
      const nextCollapsed = links.offsetWidth / 2 > sideRoom;
      setNavCollapsed(nextCollapsed);
      if (!nextCollapsed && mobileMenuOpen) {
        setMobileMenuOpen(false);
        requestAnimationFrame(() => headerRef.current?.querySelector<HTMLAnchorElement>('a[href="/"]')?.focus({ preventScroll: true }));
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    observer.observe(brand);
    observer.observe(social);
    observer.observe(links);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [mobileMenuOpen]);

  const dismissMobileMenu = () => {
    setMobileMenuOpen(false);
    requestAnimationFrame(() => menuToggleRef.current?.focus({ preventScroll: true }));
  };

  const goHomeTop = () => {
    setHoveredNavItem(null);
    navigate('/');
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const navOffset = (headerRef.current?.offsetHeight ?? 88) + 16;
    const y = element.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top: y, behavior: reduceMotion ? 'instant' : 'smooth' });
  }, [reduceMotion]);

  const activateMenuLink = (event: ReactMouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (mobileMenuOpen) requestAnimationFrame(() => mainRef.current?.focus({ preventScroll: true }));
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
    if (!showHomeHero) return;
    const id = location.hash.replace(/^#/, '');
    if (!id) return;
    if (id === 'process') {
      navigate(PROCESS_PATH, { replace: true });
      return;
    }
    const timer = window.setTimeout(() => scrollToSection(id), 80);
    return () => window.clearTimeout(timer);
  }, [path, showHomeHero, location.hash, scrollToSection, navigate]);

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
      <a
        href="#portfolio-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[115] focus:rounded focus:bg-background focus:px-4 focus:py-3 focus:outline-2 focus:outline-brand-accent-readable"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to main content
      </a>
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

      {/* Navigation - Minimal and Clean - Fixed to top */}
      <motion.header
        ref={headerRef}
        id="portfolio-header"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 1, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-[110] border-b border-border/40 bg-background"
        style={{ fontFamily: 'var(--font-lato)' }}
      >
        <div
          ref={navGroupMeasureRef}
          aria-hidden="true"
          className={`pointer-events-none invisible absolute top-0 left-0 flex w-max flex-nowrap gap-6 sm:gap-8 md:gap-9 2xl:gap-12 ${MENU_LINK_METRICS}`}
        >
          {MENU_ITEMS.map(({ id, label, badge }) => (
            <span key={id}><MenuLabel label={label} badge={badge} compact /></span>
          ))}
        </div>
        <div ref={headerRowRef} className="relative mx-auto flex h-[var(--portfolio-nav-height)] max-w-[1800px] items-center justify-between gap-3 px-4 sm:px-8 md:px-16">
          <motion.a
            ref={brandRef}
            href="/"
            whileHover={{ color: 'var(--brand-accent-readable)' }}
            className="group/header-brand relative flex min-w-0 cursor-pointer items-center gap-2 transition-colors duration-100"
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              goHomeTop();
            }}
          >
            <img
              src={faviconMark}
              alt=""
              width={24}
              height={28}
              className="h-7 w-6 shrink-0 object-contain grayscale transition-[filter] duration-200 group-hover/header-brand:grayscale-0 group-focus-visible/header-brand:grayscale-0 motion-reduce:transition-none"
            />
            <span className="flex min-w-0 flex-col">
              <span className="truncate text-[clamp(10px,3.1vw,12px)] font-black tracking-[0.1em]">
                ROXANNE MUSTAFA
              </span>
              <span className="truncate text-[clamp(7.5px,2.2vw,11px)] font-bold uppercase leading-4 tracking-[0.05em] text-muted-foreground sm:tracking-[0.1em]">
                Product Designer &amp; Creative Leader
              </span>
            </span>
          </motion.a>
          {(!showHomeHero || menuDocked || !reduceMotion) && !navCollapsed && (
            // Clipped so the links rise in from the header's bottom edge as the lower bar slides under it.
            <div className="pointer-events-none absolute inset-y-0 left-1/2 flex -translate-x-1/2 items-center overflow-hidden">
              <motion.nav
                id="portfolio-menu-header"
                aria-label="Portfolio menu"
                inert={showHomeHero && !menuDocked}
                style={{ y: showHomeHero && !reduceMotion ? headerMenuY : 0 }}
                className={`${showHomeHero && !menuDocked ? '' : 'pointer-events-auto '}flex shrink-0 items-center gap-6 sm:gap-8 md:gap-9 2xl:gap-12`}
              >
                <PortfolioMenuLinks menuCurrent={menuCurrent} onActivate={activateMenuLink} onHover={setHoveredNavItem} />
              </motion.nav>
            </div>
          )}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {navCollapsed && (
            <motion.button
              ref={menuToggleRef}
              whileHover={{ opacity: 0.5 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-8 w-8 sm:h-9 sm:w-9 rounded-full border-2 border-foreground flex-col items-center justify-center gap-[6px] transition-all duration-100 p-2"
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
              aria-haspopup="dialog"
              aria-controls="portfolio-mobile-drawer"
            >
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
                className="w-full h-[2px] bg-foreground origin-center"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
                className="w-full h-[2px] bg-foreground origin-center"
              />
            </motion.button>
            )}

            <div ref={socialRef}>
              <SocialLinks onEmail={() => {
                setMobileMenuOpen(false);
                setShowContactForm(true);
              }} />
            </div>
          </div>
        </div>
      </motion.header>

      <dialog
        ref={drawerRef}
        id="portfolio-mobile-drawer"
        aria-label="Site menu"
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const items = event.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]');
          const first = items[0];
          const last = items[items.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onCancel={(event) => {
          event.preventDefault();
          dismissMobileMenu();
        }}
        className="portfolio-mobile-drawer fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-transparent p-0 text-foreground backdrop:bg-transparent"
      >
        {mobileMenuOpen && (
          <>
            <div aria-hidden="true" onClick={dismissMobileMenu} className="absolute inset-x-0 bottom-0 top-[88px] bg-background/95 backdrop-blur-md" />
            <button type="button" aria-label="Close menu" onClick={dismissMobileMenu} className="absolute right-4 top-3 flex size-11 items-center justify-center rounded-full border-2 border-foreground bg-background text-lg sm:right-8 sm:top-4">
              <span aria-hidden="true">×</span>
            </button>
            <motion.div
              initial={reduceMotion ? false : { x: '100%' }}
              animate={{ x: 0 }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 right-0 top-[88px] w-[85%] max-w-[400px] border-l border-border/40 bg-background shadow-2xl"
            >
              <nav id="portfolio-menu-mobile" aria-label="Portfolio menu" className="flex h-full flex-col gap-6 overflow-y-auto overscroll-contain p-8" style={{ fontFamily: 'var(--font-lato)' }}>
                {MENU_ITEMS.map(({ id, label, href, badge }) => (
                  <motion.a
                    key={id}
                    whileHover={{ x: reduceMotion ? 0 : 8, color: 'var(--brand-accent-readable)' }}
                    href={href}
                    aria-current={menuCurrent(id)}
                    className="portfolio-header-link border-b border-border/30 py-3 text-lg font-black tracking-[0.1em] uppercase"
                    onClick={(event) => activateMenuLink(event, href)}
                  >
                    <MenuLabel label={label} badge={badge} />
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </dialog>

      {/* Content wrapper with padding for fixed nav */}
      <main ref={mainRef} id="portfolio-main" tabIndex={-1} className={showHomeHero ? "pt-[88px] focus:outline-none" : "focus:outline-none"}>
        {/* Blog Post - Full Screen Overlay */}
        <AnimatePresence>
          {selectedPost && (
            <div className="fixed inset-0 bg-background z-[90] overflow-y-auto">
              <BlogPost post={selectedPost} />
            </div>
          )}
        </AnimatePresence>

        {/* Blog List - Full Screen Overlay */}
        <AnimatePresence>
          {showIdeas && !selectedPost && (
            <div id="portfolio-ideas-scroll" className="fixed inset-0 bg-background z-[80] overflow-y-auto">
              <BlogList posts={blogPosts} />
            </div>
          )}
        </AnimatePresence>


        {/* Hero Section - Stark and Spacious - Hide immediately when project selected */}
        {showHomeHero && (
          <AnimatePresence>
            <motion.section
              key="hero"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.8 }}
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
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
                      animate={{
                        opacity: hoveredNavItem ? 0 : 0.4,
                        scale: 1,
                        rotate: reduceMotion || hoveredNavItem ? 0 : [-1.5, 1.5, -1.5],
                      }}
                      transition={reduceMotion ? { duration: 0 } : {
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
                      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={reduceMotion ? { duration: 0 } : { duration: 1, delay: 1.8, ease: "easeOut" }}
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
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
                      animate={{
                        opacity: 0.4,
                        scale: reduceMotion ? 1 : [1, 1.03, 1]
                      }}
                      exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.8, transition: { duration: 0.25, ease: "easeOut" } }}
                      transition={reduceMotion ? { duration: 0 } : {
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
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 1, delay: 1.4, ease: "easeOut" }}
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
          <div ref={menuSlotRef} className={navCollapsed ? undefined : 'h-[calc(var(--portfolio-nav-height)+1px)]'}>
            {!navCollapsed && (
              <nav
                id="portfolio-menu"
                aria-label="Portfolio menu"
                inert={menuDocked}
                className="z-40 box-content flex h-[var(--portfolio-nav-height)] items-center border-t border-border/40 bg-background px-4 shadow-sm sm:px-8 md:px-16"
                style={{ fontFamily: 'var(--font-lato)' }}
              >
                <div className="mx-auto flex w-full max-w-[1800px] items-center justify-center gap-6 sm:gap-8 md:gap-9 2xl:gap-12">
                  <PortfolioMenuLinks menuCurrent={menuCurrent} onActivate={activateMenuLink} onHover={setHoveredNavItem} />
                </div>
              </nav>
            )}
          </div>
        )}

        {/* Standalone pages share the document layout and persistent site header. */}
        {showResume && <Resume />}
        {showProcessPage && <ProcessPage />}
        {showWhatShapesMe && <WhatShapesMe />}
        {showExperiments && <ExperimentsPage onContact={() => setShowContactForm(true)} />}

        {/* Mount project routes immediately so the prior grid never lingers during navigation. */}
        {showHomeHero && (
          <motion.section
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.6 }}
            id="work"
            className="py-10 sm:py-12 md:py-16 px-8 md:px-16"
          >
            <div className="max-w-[1800px] mx-auto">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.3 }}
                className="mb-16"
              >
                <h2 className="portfolio-section-heading">
                  WORK
                </h2>
              </motion.div>

              {/* Filter Pills */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.4 }}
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

              <ProjectGrid projects={filteredProjects} />
            </div>
          </motion.section>
        )}
        {selectedProject && nextProject && (
          <ProjectDetail
            key={selectedProject.id}
            project={selectedProject}
            previousHref={previousProject ? workPath(previousProject) : undefined}
            nextHref={workPath(nextProject)}
          />
        )}

        {showHomeHero && <AboutSection onContact={() => setShowContactForm(true)} />}
      </main>

      {showHomeHero && (
        <footer id="contact" className="border-t border-border px-4 py-8 sm:px-8 md:px-16">
          <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-4">
            <p className="text-sm font-bold tracking-[0.08em] uppercase" style={{ fontFamily: 'var(--font-lato)' }}>
              Roxanne Mustafa
            </p>
            <SocialLinks onEmail={() => setShowContactForm(true)} />
          </div>
        </footer>
      )}

      {/* Contact Form Modal */}
      <ContactForm isOpen={showContactForm} onClose={() => setShowContactForm(false)} />
    </div>
  );
}