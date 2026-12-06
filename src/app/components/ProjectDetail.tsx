import { usePortfolioReducedMotion } from '../hooks/usePortfolioReducedMotion';
import { motion } from "motion/react";
import type { Project } from "../../data/projects";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { DistributedTracingVisual } from "./DistributedTracingVisual";
import { TraceControlPlaneVisual } from "./TraceControlPlaneVisual";
import { WorkPreview } from "./WorkPreview";
import { WorkTag } from "./WorkTag";
import { PortfolioBackLink, PortfolioNextLink } from "./PortfolioBackLink";
import { DifferentialDiagnosisVisual } from "./DifferentialDiagnosisVisual";
import { AlertDecipheringVisual } from "./AlertDecipheringVisual";
import { DeveloperOnboardingVisual } from "./DeveloperOnboardingVisual";
import { CommentsAndCollaborationVisual } from "./CommentsAndCollaborationVisual";

interface ProjectDetailProps {
  project: Project;
  nextHref: string;
}

function ProjectNavigation({ nextHref, position }: { nextHref: string; position: 'top' | 'bottom' }) {
  const isTop = position === 'top';
  return (
    <nav
      aria-label={isTop ? 'Project navigation' : 'Project navigation footer'}
      className={`flex flex-wrap items-center justify-between gap-x-2 gap-y-3 sm:gap-x-4 ${isTop ? 'mb-16' : 'mt-32'}`}
    >
      <PortfolioBackLink to="/#work" label="Back to Work" animateEntrance={false} />
      <PortfolioNextLink to={nextHref} label="Next Project" animateEntrance={false} className="ml-auto" />
    </nav>
  );
}

export function ProjectDetail({ project, nextHref }: ProjectDetailProps) {
  const reduceMotion = usePortfolioReducedMotion();
  return (
    <div className="fixed inset-0 bg-background z-[100] overflow-y-auto">
      {/* Content */}
      <div className="portfolio-page-start max-w-[1800px] mx-auto px-6 pb-24 sm:px-8 md:px-16 md:pb-32">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }}
        >
          <ProjectNavigation nextHref={nextHref} position="top" />

          <p className="portfolio-section-heading">Work</p>

          <h1 className="portfolio-display-heading mt-2 mb-3">{project.title}</h1>

          {/* Project Meta */}
          <div className="mb-8">
            <p className="portfolio-h4 mb-6">{project.client ?? 'Project preview'}{project.year && ` · ${project.year}`}</p>
            
            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-8">
              {project.tags.map((tag, tagIndex) => (
                <WorkTag key={tagIndex} label={tag} />
              ))}
            </div>

            <p 
              className="portfolio-body-copy text-foreground"
            >
              {project.description}
            </p>
          </div>

          {/* Project Images */}
          <div className="space-y-24">
            {project.workPreview ? (
              <div className="max-w-5xl overflow-hidden rounded-lg">
                <WorkPreview kind={project.workPreview} />
              </div>
            ) : project.title.includes("Distributed Tracing") ? (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <DistributedTracingVisual />
                </div>
              </motion.div>
            ) : project.title.includes("Trace Control Plane") ? (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <TraceControlPlaneVisual />
                </div>
              </motion.div>
            ) : project.title.includes("Differential Diagnosis") ? (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <DifferentialDiagnosisVisual />
                </div>
              </motion.div>
            ) : project.title.includes("Alert Deciphering") ? (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <AlertDecipheringVisual />
                </div>
              </motion.div>
            ) : project.title.includes("Developer Onboarding") ? (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <DeveloperOnboardingVisual />
                </div>
              </motion.div>
            ) : project.title.includes("Comments & Collaboration") ? (
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <CommentsAndCollaborationVisual />
                </div>
              </motion.div>
            ) : (
              project.images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={reduceMotion ? false : { opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.3 + index * 0.15 }}
                  className="w-full"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <ImageWithFallback
                      src={image}
                      alt={`${project.title} - Image ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Case Study Coming Soon */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: 0.6 }}
            className="mt-32 mb-32 max-w-3xl mx-auto text-center"
          >
            <p 
              className="portfolio-body-copy text-muted-foreground"
            >
              Full case study in progress — reach out if you'd like to discuss this project in depth.
            </p>
          </motion.div>

          <ProjectNavigation nextHref={nextHref} position="bottom" />
        </motion.div>
      </div>
    </div>
  );
}