import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import workshopPhoto from 'figma:asset/4e6eb94357a801293b443119ffad6e63bfa909a3.png';
import { ABOUT_LABEL, ABOUT_PATH, PROCESS_LABEL, PROCESS_PATH } from '../../seo/config';

const serif = { fontFamily: '"EB Garamond", Georgia, serif' };

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="home-about-title" className="px-4 py-12 sm:px-8 md:px-16 md:py-16">
      <div className="mx-auto max-w-[1800px]">
        <p className="mb-8 text-lg font-bold uppercase tracking-[0.1em]" style={{ fontFamily: 'var(--font-lato)' }}>
          {ABOUT_LABEL}
        </p>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-20">
          <img
            src={workshopPhoto}
            alt="Roxanne Mustafa discussing design at a workshop"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full max-w-md rounded-sm object-cover object-center lg:col-span-4"
          />
          <div className="lg:col-span-8">
            <h2 id="home-about-title" className="max-w-2xl text-4xl leading-tight text-brand-accent md:text-5xl" style={serif}>
              Design is the art of creating balance
            </h2>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-foreground" style={serif}>
              I'm motivated by a simple belief that technology should expand human capability, not erode it. The most transformative tools in my life are not the most advanced, but the ones that are founded in real need that are reliable, honest, and empowering.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to={PROCESS_PATH} className="portfolio-primary-action inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold" style={{ fontFamily: 'var(--font-lato)' }}>
                {PROCESS_LABEL}
                <ChevronRight size={16} aria-hidden="true" />
              </Link>
              <Link to={ABOUT_PATH} className="group inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-bold text-brand-accent-readable hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent-readable" style={{ fontFamily: 'var(--font-lato)' }}>
                More about me
                <ChevronRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
