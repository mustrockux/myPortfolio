import { ChevronRight } from 'lucide-react';
import { PortfolioActionButton, PortfolioPrimaryLink } from './PortfolioActions';
import workshopPhotoSmall from '../../assets/about-workshop-480.webp';
import workshopPhoto from '../../assets/about-workshop-960.webp';
import { ABOUT_LABEL, ABOUT_PATH } from '../../seo/config';

export function AboutSection({ onContact }: { onContact: () => void }) {
  return (
    <section id="about" aria-labelledby="home-about-title" className="px-4 py-12 sm:px-8 md:px-16 md:py-16">
      <div className="mx-auto max-w-[1800px]">
        <p className="portfolio-section-heading mb-8">
          {ABOUT_LABEL}
        </p>
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-x-20 lg:gap-y-8">
          <h2 id="home-about-title" className="portfolio-display-heading lg:col-span-4 lg:col-start-1 lg:row-start-1">
            Design is the art of creating balance
          </h2>
          <div className="max-w-2xl space-y-6 lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
            <p className="portfolio-body-copy text-foreground">
              Balance between users and platforms, vision and constraints, humans and machines. I design experiences that keep people grounded and in control, no matter the complexity.
            </p>
            <p className="portfolio-body-copy text-foreground">
              The most transformative tools in my life aren't necessarily the most advanced ones. They're the ones built on real human need: reliable, honest, and empowering. I believe these are the tools that will expand human capability, not erode it.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <PortfolioPrimaryLink to={ABOUT_PATH}>
                Learn more
                <ChevronRight size={16} aria-hidden="true" className="portfolio-action-chevron" />
              </PortfolioPrimaryLink>
              <PortfolioActionButton variant="secondary" type="button" aria-haspopup="dialog" onClick={onContact}>
                Contact me
                <ChevronRight size={16} aria-hidden="true" className="portfolio-action-chevron" />
              </PortfolioActionButton>
            </div>
          </div>
          <img
            src={workshopPhoto}
            srcSet={`${workshopPhotoSmall} 480w, ${workshopPhoto} 960w`}
            sizes="(max-width: 1023px) calc(100vw - 2rem), 28rem"
            width={960}
            height={800}
            alt="Roxanne Mustafa discussing design at a workshop"
            loading="lazy"
            decoding="async"
            className="aspect-[6/5] w-full max-w-md rounded-sm object-cover object-[center_58%] lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:w-[min(28rem,calc(100%+3rem))] lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
