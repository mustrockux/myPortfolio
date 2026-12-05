import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../../data/projects';
import { ABOUT_BIO, ABOUT_PAGE_LABEL, workPath } from '../../seo/config';
import conferenceImage from 'figma:asset/d231690d168aace877e3590ec36899953d768ba4.png';
import audioEngineeringImage from 'figma:asset/0179ede01c91262d3f5550b376a8f81b794d6ec9.png';
import designWorkshopImage from 'figma:asset/ef0510e639a02617380b3548f142a950929c046c.png';
import kidsAtPivotalImage from 'figma:asset/e64221f38f3d884005335a99c1bcedc3ecd4607b.png';
import blackAtPivotalImage from 'figma:asset/1a3283812975bd23af5f207fbbf7403ffc4ccf6b.png';
import lunaImage from 'figma:asset/02cd229a66b5954de261d79b9af7f820e8815149.png';
import photographyImage from 'figma:asset/b71724627bb5524a0a7b7c276879db6974227be3.png';
import { MusicPlayer } from './MusicPlayer';
import { DetailSectionHeading, DetailSubheading, PortfolioDetailPage } from './PortfolioDetailPage';

interface WhatShapesMeProps {
  onClose: () => void;
  caseStudies: Project[];
}

export function WhatShapesMe({ onClose, caseStudies }: WhatShapesMeProps) {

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
    <PortfolioDetailPage id="about" label={ABOUT_PAGE_LABEL} title={ABOUT_PAGE_LABEL} onClose={onClose}>
      <div className="max-w-3xl">
        <section className="mb-12" aria-labelledby="about-background">
          <DetailSectionHeading id="about-background">Background</DetailSectionHeading>
          <div className="mb-4"><DetailSubheading>redesigning a life</DetailSubheading></div>
          <div className="space-y-6">
            {ABOUT_BIO.map((paragraph) => (
              <p
                key={paragraph}
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
              >
                {paragraph}
              </p>
            ))}
          </div>

        </section>

        <section className="mb-12" aria-labelledby="about-selected-work">
          <DetailSectionHeading id="about-selected-work">Selected work</DetailSectionHeading>
          <ul className="space-y-4">
            {caseStudies.map((project) => (
              <li key={project.id}>
                <Link
                  to={workPath(project)}
                  className="text-foreground hover:text-brand-accent-readable transition-colors duration-300"
                  style={{
                    fontFamily: '"EB Garamond", Georgia, serif',
                    fontSize: '20px',
                    lineHeight: '1.6'
                  }}
                >
                  {project.title}
                  <span className="text-muted-foreground">
                    {' '}
                    · {project.client}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-interests">
          <DetailSectionHeading id="about-interests">What shapes me</DetailSectionHeading>
          {/* Section 1: Music, Production, and Creative Craft */}
          <section className="mb-12">
            <div className="mb-5"><DetailSubheading>Music, Production, and Creative Craft</DetailSubheading></div>

            {/* Audio Engineering Image */}
            <div ref={imageRef1} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y1 }}
                className="w-full h-full"
              >
                <img
                  src={audioEngineeringImage}
                  alt="Audio engineering"
                  className="w-full h-full object-cover"
                  style={{
                    aspectRatio: '16/9',
                    imageRendering: 'crisp-edges',
                  }}
                />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
              >
                I began my professional life as an audio engineer, working with clients across major labels, agencies, TV and cable networks. I recorded and mixed major and independent artists across different styles and genres. I was also a musician performing as a guitarist throughout New York City and producing emerging artists and rock bands.
              </p>
              <p
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
              >
                This work taught me how to collaborate across creative and technical disciplines, how to operate within tight constraints, and what it means to deliver under pressure. These skills would later become foundational to my design practice.
              </p>
            </div>
          </section>

          {/* Section 2: A Shift towards Systems and Design */}
          <section className="mb-12">
            <div className="mb-5"><DetailSubheading>A Shift towards Systems and Design</DetailSubheading></div>

            {/* Design Workshop Image */}
            <div ref={imageRef2} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y2 }}
                className="w-full h-full"
              >
                <img
                  src={designWorkshopImage}
                  alt="Design workshop and collaboration"
                  className="w-full h-full object-cover"
                  style={{
                    aspectRatio: '16/9',
                    imageRendering: 'crisp-edges',
                  }}
                />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
              >
                Over time, I became increasingly interested in the systems behind the work: tools, workflows, and decisions that shape outcomes. That curiosity led me to transition into web and product design. What felt like a major pivot quickly revealed itself as a continuation of production and creative work. Deep listening, iteration, and balancing precision with intuition carried naturally from music and engineering into digital design and cross functional collaboration.
              </p>
              <p
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
              >
                Since then, I've taught user experience, consulted for Fortune 100 companies, and worked across startups and agencies of varying sizes. At Chronosphere, I worked with designers, engineers, product managers, and sales teams to make complex observability tools easier to use. That work meant weighing what engineers needed against what the technology and the business could support.
              </p>
            </div>
          </section>

          {/* Section 3: Perspective Through Travel and Experience */}
          <section className="mb-12">
            <div className="mb-5"><DetailSubheading>Perspective Through Travel and Experience</DetailSubheading></div>

            {/* Photography Website Image */}
            <div ref={imageRef3} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y3 }}
                className="w-full h-full"
              >
                <img
                  src={photographyImage}
                  alt="Nature photography workshop website"
                  className="w-full h-full object-cover"
                  style={{
                    aspectRatio: '16/9',
                    imageRendering: 'crisp-edges',
                  }}
                />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
              >
                Travel has been a consistent influence on how I understand people and context. I've visited 32 countries and continue to seek out new environments, cultures, and perspectives. Immersion, curiosity, and adaptability shape how I approach design recognizing that most problems don't have a single correct answer.
              </p>
              <p
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
              >
                Recently, I helped my partner take his passion for travel, photography, and nature and redesign his life to a new career path. We built a new nature photography start up. Together, we hope to continue designing workshops in places like Utah, Tanzania, Alaska, Churchill and Ecuador. These experiences blend craft, nature, and human connection as well as a love for photography, animals, and the outdoors.
              </p>
            </div>
          </section>

          {/* Section 4: Design as a Way of Thinking */}
          <section className="mb-12">
            <div className="mb-5"><DetailSubheading>Design as a Way of Thinking</DetailSubheading></div>

            {/* Kids at Pivotal Image */}
            <div ref={imageRef4} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y4 }}
                className="w-full h-full"
              >
                <img
                  src={kidsAtPivotalImage}
                  alt="Bringing my kids to work at Pivotal"
                  className="w-full h-full object-cover"
                  style={{
                    aspectRatio: '3/2',
                    imageRendering: 'crisp-edges',
                  }}
                />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
              >
                I'm also a mother of two creative and strong-willed teenage boys. For them, I try to model design not just as a profession, but as a way of thinking to solve problems, navigate complexity, and build a future world with intention.
              </p>
            </div>
          </section>

          {/* Section 5: Community, Responsibility, and Place */}
          <section className="mb-12">
            <div className="mb-5"><DetailSubheading>Community, Responsibility, and Place</DetailSubheading></div>

            {/* Black at Pivotal Image */}
            <div ref={imageRef5} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y5 }}
                className="w-full h-full"
              >
                <img
                  src={blackAtPivotalImage}
                  alt="Black at Pivotal community"
                  className="w-full h-full object-cover"
                  style={{
                    aspectRatio: '16/9',
                    imageRendering: 'crisp-edges',
                  }}
                />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
              >
                I'm deeply engaged in community organizing and social justice. Being born and raised in New York City, and now raising my own family here, has just reinforced the belief that systems, digital or otherwise, are never neutral. Design plays a role in shaping access, equity, and opportunity, and this work continually grounds how I think about responsibility and impact.
              </p>
              <p
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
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
                <img
                  src={conferenceImage}
                  alt="Write Speak Code Conference"
                  className="w-full h-full object-cover"
                  style={{
                    aspectRatio: '16/9',
                    filter: 'grayscale(0.3)',
                    imageRendering: 'crisp-edges',
                  }}
                />
              </motion.div>
            </div>
          </section>

          {/* Section 6: And Life, Too */}
          <section className="mb-16">
            <div className="mb-5"><DetailSubheading>And Life, Too</DetailSubheading></div>

            {/* Luna Image */}
            <div ref={imageRef7} className="relative overflow-hidden mb-8 max-w-2xl">
              <motion.div
                style={{ y: y7 }}
                className="w-full h-full"
              >
                <img
                  src={lunaImage}
                  alt="Luna, our husky mix"
                  className="w-full h-full object-cover"
                  style={{
                    aspectRatio: '3/4',
                    imageRendering: 'crisp-edges',
                  }}
                />
              </motion.div>
            </div>

            <div className="space-y-8">
              <p
                className="text-foreground"
                style={{
                  fontFamily: '"EB Garamond", Georgia, serif',
                  fontSize: '20px',
                  lineHeight: '1.8'
                }}
              >
                Finally, there's Luna, our freight-train-of-fun husky-mix, who brings daily chaos, humor, and perspective, and reminds me that balance is rarely static.
              </p>
            </div>
          </section>

        </section>

        {/* Closing */}
        <p
          className="text-foreground pt-8"
          style={{
            fontFamily: '"EB Garamond", Georgia, serif',
            fontSize: '20px',
            lineHeight: '1.8',
            fontStyle: 'italic'
          }}
        >
          Thanks for taking the time to learn more about me.
        </p>
      </div>
      <MusicPlayer />
    </PortfolioDetailPage>
  );
}
