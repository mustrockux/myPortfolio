import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, type CSSProperties } from 'react';
import { ABOUT_BIO } from '../../seo/config';
import conferenceSmall from '../../assets/about/conference-700.webp';
import conferenceLarge from '../../assets/about/conference-1400.webp';
import audioEngineeringSmall from '../../assets/about/audio-engineering-700.webp';
import audioEngineeringLarge from '../../assets/about/audio-engineering-1400.webp';
import designWorkshopSmall from '../../assets/about/design-workshop-700.webp';
import designWorkshopLarge from '../../assets/about/design-workshop-1400.webp';
import kidsAtPivotalSmall from '../../assets/about/kids-at-pivotal-700.webp';
import kidsAtPivotalLarge from '../../assets/about/kids-at-pivotal-1400.webp';
import blackAtPivotalSmall from '../../assets/about/black-at-pivotal-700.webp';
import blackAtPivotalLarge from '../../assets/about/black-at-pivotal-1400.webp';
import lunaSmall from '../../assets/about/luna-700.webp';
import lunaLarge from '../../assets/about/luna-1400.webp';
import photographySmall from '../../assets/about/photography-site-700.webp';
import photographyLarge from '../../assets/about/photography-site-1400.webp';
import { MusicPlayer } from './MusicPlayer';
import { DetailSubheading, PortfolioDetailPage } from './PortfolioDetailPage';

type AboutPhotoSource = { small: string; large: string; width: number; height: number };

const photo = (small: string, large: string, width: number, height: number): AboutPhotoSource => ({ small, large, width, height });

const PHOTOS = {
  audioEngineering: photo(audioEngineeringSmall, audioEngineeringLarge, 1400, 788),
  designWorkshop: photo(designWorkshopSmall, designWorkshopLarge, 1400, 788),
  photography: photo(photographySmall, photographyLarge, 1400, 788),
  kidsAtPivotal: photo(kidsAtPivotalSmall, kidsAtPivotalLarge, 1400, 934),
  blackAtPivotal: photo(blackAtPivotalSmall, blackAtPivotalLarge, 1400, 786),
  conference: photo(conferenceSmall, conferenceLarge, 1400, 788),
  luna: photo(lunaSmall, lunaLarge, 1400, 1866),
};

function AboutPhoto({ source, alt, eager = false, style }: { source: AboutPhotoSource; alt: string; eager?: boolean; style?: CSSProperties }) {
  return (
    <img
      src={source.large}
      srcSet={`${source.small} 700w, ${source.large} 1400w`}
      sizes="(max-width: 704px) calc(100vw - 2rem), 42rem"
      width={source.width}
      height={source.height}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      className="h-auto w-full object-cover"
      style={{ aspectRatio: `${source.width} / ${source.height}`, ...style }}
    />
  );
}

export function WhatShapesMe() {

  // Refs for parallax images
  const imageRef1 = useRef<HTMLDivElement>(null);
  const imageRef2 = useRef<HTMLDivElement>(null);
  const imageRef3 = useRef<HTMLDivElement>(null);
  const imageRef4 = useRef<HTMLDivElement>(null);
  const imageRef5 = useRef<HTMLDivElement>(null);
  const imageRef6 = useRef<HTMLDivElement>(null);
  const imageRef7 = useRef<HTMLDivElement>(null);

  // Parallax effects for images
  const { scrollYProgress: scrollProgress1 } = useScroll({
    target: imageRef1,
    offset: ["start end", "end start"]
  });
  const y1 = useTransform(scrollProgress1, [0, 1], [20, -20]);

  const { scrollYProgress: scrollProgress2 } = useScroll({
    target: imageRef2,
    offset: ["start end", "end start"]
  });
  const y2 = useTransform(scrollProgress2, [0, 1], [20, -20]);

  const { scrollYProgress: scrollProgress3 } = useScroll({
    target: imageRef3,
    offset: ["start end", "end start"]
  });
  const y3 = useTransform(scrollProgress3, [0, 1], [20, -20]);

  const { scrollYProgress: scrollProgress4 } = useScroll({
    target: imageRef4,
    offset: ["start end", "end start"]
  });
  const y4 = useTransform(scrollProgress4, [0, 1], [20, -20]);

  const { scrollYProgress: scrollProgress5 } = useScroll({
    target: imageRef5,
    offset: ["start end", "end start"]
  });
  const y5 = useTransform(scrollProgress5, [0, 1], [20, -20]);

  const { scrollYProgress: scrollProgress6 } = useScroll({
    target: imageRef6,
    offset: ["start end", "end start"]
  });
  const y6 = useTransform(scrollProgress6, [0, 1], [20, -20]);

  const { scrollYProgress: scrollProgress7 } = useScroll({
    target: imageRef7,
    offset: ["start end", "end start"]
  });
  const y7 = useTransform(scrollProgress7, [0, 1], [20, -20]);

  return (
    <PortfolioDetailPage id="about" breadcrumb={{ to: '/#about', parent: 'About', current: 'About Me' }} title="How I redesigned my life" displayTitle divider={false}>
      <div className="max-w-3xl">
        <div className="mb-12 space-y-6">
          {ABOUT_BIO.map((paragraph) => (
            <p key={paragraph} className="portfolio-body-copy text-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        <div>
          {/* Section 1: Music, Production, and Creative Craft */}
          <section className="mb-12">
            <div className="mb-5"><DetailSubheading as="h2">Music, Production, and Creative Craft</DetailSubheading></div>

            {/* Audio Engineering Image */}
            <div ref={imageRef1} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y1 }}
                className="w-full h-full"
              >
                <AboutPhoto source={PHOTOS.audioEngineering} alt="Audio engineering" eager />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="portfolio-body-copy text-foreground"
              >
                I began my professional life as an audio engineer, working with clients across major labels, agencies, TV and cable networks. I recorded and mixed major and independent artists across different styles and genres. I was also a musician performing as a guitarist throughout New York City and producing emerging artists and rock bands.
              </p>
              <p
                className="portfolio-body-copy text-foreground"
              >
                This work taught me how to collaborate across creative and technical disciplines, how to operate within tight constraints, and what it means to deliver under pressure. These skills would later become foundational to my design practice.
              </p>
            </div>
          </section>

          {/* Section 2: A Shift towards Systems and Design */}
          <section className="mb-12">
            <div className="mb-5"><DetailSubheading as="h2">A Shift towards Systems and Design</DetailSubheading></div>

            {/* Design Workshop Image */}
            <div ref={imageRef2} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y2 }}
                className="w-full h-full"
              >
                <AboutPhoto source={PHOTOS.designWorkshop} alt="Design workshop and collaboration" />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="portfolio-body-copy text-foreground"
              >
                Over time, I became increasingly interested in the systems behind the work: tools, workflows, and decisions that shape outcomes. That curiosity led me to transition into web and product design. What felt like a major pivot quickly revealed itself as a continuation of production and creative work. Deep listening, iteration, and balancing precision with intuition carried naturally from music and engineering into digital design and cross functional collaboration.
              </p>
              <p
                className="portfolio-body-copy text-foreground"
              >
                Since then, I've taught user experience, consulted for Fortune 100 companies, and worked across startups and agencies of varying sizes. At Chronosphere, I worked with designers, engineers, product managers, and sales teams to make complex observability tools easier to use. That work meant weighing what engineers needed against what the technology and the business could support.
              </p>
            </div>
          </section>

          {/* Section 3: Perspective Through Travel and Experience */}
          <section className="mb-12">
            <div className="mb-5"><DetailSubheading as="h2">Perspective Through Travel and Experience</DetailSubheading></div>

            {/* Photography Website Image */}
            <div ref={imageRef3} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y3 }}
                className="w-full h-full"
              >
                <AboutPhoto source={PHOTOS.photography} alt="Nature photography workshop website" />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="portfolio-body-copy text-foreground"
              >
                Travel has been a consistent influence on how I understand people and context. I've visited 32 countries and continue to seek out new environments, cultures, and perspectives. Immersion, curiosity, and adaptability shape how I approach design recognizing that most problems don't have a single correct answer.
              </p>
              <p
                className="portfolio-body-copy text-foreground"
              >
                Recently, I helped my partner take his passion for travel, photography, and nature and redesign his life to a new career path. We built a new nature photography start up. Together, we hope to continue designing workshops in places like Utah, Tanzania, Alaska, Churchill and Ecuador. These experiences blend craft, nature, and human connection as well as a love for photography, animals, and the outdoors.
              </p>
            </div>
          </section>

          {/* Section 4: Design as a Way of Thinking */}
          <section className="mb-12">
            <div className="mb-5"><DetailSubheading as="h2">Design as a Way of Thinking</DetailSubheading></div>

            {/* Kids at Pivotal Image */}
            <div ref={imageRef4} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y4 }}
                className="w-full h-full"
              >
                <AboutPhoto source={PHOTOS.kidsAtPivotal} alt="Bringing my kids to work at Pivotal" />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="portfolio-body-copy text-foreground"
              >
                I'm also a mother of two creative and strong-willed teenage boys. For them, I try to model design not just as a profession, but as a way of thinking to solve problems, navigate complexity, and build a future world with intention.
              </p>
            </div>
          </section>

          {/* Section 5: Community, Responsibility, and Place */}
          <section className="mb-12">
            <div className="mb-5"><DetailSubheading as="h2">Community, Responsibility, and Place</DetailSubheading></div>

            {/* Black at Pivotal Image */}
            <div ref={imageRef5} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y5 }}
                className="w-full h-full"
              >
                <AboutPhoto source={PHOTOS.blackAtPivotal} alt="Black at Pivotal community" />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="portfolio-body-copy text-foreground"
              >
                I'm deeply engaged in community organizing and social justice. Being born and raised in New York City, and now raising my own family here, has just reinforced the belief that systems, digital or otherwise, are never neutral. Design plays a role in shaping access, equity, and opportunity, and this work continually grounds how I think about responsibility and impact.
              </p>
              <p
                className="portfolio-body-copy text-foreground"
              >
                I've been privileged to be on the board of non profits I believe in that center tech, equity and justice, and to speak at conferences and contribute to initiatives that center historically excluded communities in tech, including Write Speak Code.
              </p>
            </div>

            {/* Conference Image */}
            <div ref={imageRef6} className="relative overflow-hidden mt-8 max-w-2xl">
              <motion.div
                style={{ y: y6 }}
                className="w-full h-full"
              >
                <AboutPhoto source={PHOTOS.conference} alt="Write Speak Code Conference" style={{ filter: 'grayscale(0.3)' }} />
              </motion.div>
            </div>
          </section>

          {/* Section 6: And Life, Too */}
          <section className="mb-16">
            <div className="mb-5"><DetailSubheading as="h2">And Life, Too</DetailSubheading></div>

            {/* Luna Image */}
            <div ref={imageRef7} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y7 }}
                className="w-full h-full"
              >
                <AboutPhoto source={PHOTOS.luna} alt="Luna, our husky mix" />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="portfolio-body-copy text-foreground"
              >
                Finally, there's Luna, our freight-train-of-fun husky-mix, who brings daily chaos, humor, and perspective, and reminds me that balance is rarely static.
              </p>
            </div>
          </section>

        </div>

        {/* Closing */}
        <p
          className="portfolio-body-copy text-foreground pt-8" style={{ fontStyle: 'italic' }}
        >
          Thanks for taking the time to learn more about me.
        </p>
      </div>
      <MusicPlayer />
    </PortfolioDetailPage>
  );
}
