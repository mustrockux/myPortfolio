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

export function ProjectDetail({ project, nextHref }: ProjectDetailProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 bg-background z-[100] overflow-y-auto"
    >
      {/* Content */}
      <div className="portfolio-page-start max-w-[1800px] mx-auto px-8 pb-24 md:px-16 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Top Navigation - Duplicate */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-16 pb-8 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <PortfolioBackLink to="/#work" label="Back to Work" />
            <PortfolioNextLink to={nextHref} label="Next Project" className="self-end sm:ml-auto sm:self-auto" />
          </motion.div>

          {/* WORK H2 Header */}
          <h2 className="portfolio-section-heading mb-6">
            WORK
          </h2>

          {/* Project Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="portfolio-display-heading portfolio-display-heading--ink mb-3"
          >
            {project.title}
          </motion.h1>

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
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <DistributedTracingVisual />
                </div>
              </motion.div>
            ) : project.title.includes("Trace Control Plane") ? (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <TraceControlPlaneVisual />
                </div>
              </motion.div>
            ) : project.title.includes("Differential Diagnosis") ? (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <DifferentialDiagnosisVisual />
                </div>
              </motion.div>
            ) : project.title.includes("Alert Deciphering") ? (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <AlertDecipheringVisual />
                </div>
              </motion.div>
            ) : project.title.includes("Developer Onboarding") ? (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="w-full"
              >
                <div className="relative w-full overflow-hidden bg-white rounded-lg p-8 aspect-[16/10]">
                  <DeveloperOnboardingVisual />
                </div>
              </motion.div>
            ) : project.title.includes("Comments & Collaboration") ? (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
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
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 + index * 0.15 }}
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
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-32 mb-32 max-w-3xl mx-auto text-center"
          >
            <p 
              className="portfolio-body-copy text-muted-foreground"
            >
              Full case study in progress — reach out if you'd like to discuss this project in depth.
            </p>
          </motion.div>

          {/* Bottom Navigation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-32 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <PortfolioBackLink to="/#work" label="Back to Work" />
            <PortfolioNextLink to={nextHref} label="Next Project" className="self-end sm:ml-auto sm:self-auto" />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}