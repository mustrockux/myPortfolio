import { ChevronRight } from 'lucide-react';
import { PortfolioPrimaryLink } from './PortfolioActions';
import workshopPhotoSmall from '../../assets/about-workshop-480.webp';
import workshopPhoto from '../../assets/about-workshop-960.webp';
import { ABOUT_LABEL, ABOUT_PATH } from '../../seo/config';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="home-about-title" className="px-4 py-12 sm:px-8 md:px-16 md:py-16">
      <div className="mx-auto max-w-[1800px]">
        <p className="portfolio-section-heading mb-8">
          {ABOUT_LABEL}
        </p>
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-x-20 lg:gap-y-8">
          <h2 id="home-about-title" className="portfolio-display-heading max-w-xl lg:col-span-5 lg:col-start-1 lg:row-start-1">
            Design is the art of creating balance
          </h2>
          <div className="max-w-2xl lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <p className="portfolio-body-copy text-foreground">
              I'm motivated by a simple belief that technology should expand human capability, not erode it. The most transformative tools in my life are not the most advanced, but the ones that are founded in real need that are reliable, honest, and empowering.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PortfolioPrimaryLink to={ABOUT_PATH}>
                About Me
                <ChevronRight size={16} aria-hidden="true" className="portfolio-action-chevron" />
              </PortfolioPrimaryLink>
            </div>
          </div>
          <img
            src={workshopPhoto}
            srcSet={`${workshopPhotoSmall} 480w, ${workshopPhoto} 960w`}
            sizes="(max-width: 1023px) calc(100vw - 2rem), 36rem"
            width={960}
            height={960}
            alt="Roxanne Mustafa discussing design at a workshop"
            loading="lazy"
            decoding="async"
            className="aspect-square w-full max-w-xl rounded-sm object-cover object-[center_22%] lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
