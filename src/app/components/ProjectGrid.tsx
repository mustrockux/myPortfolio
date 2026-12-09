import { usePortfolioReducedMotion } from '../hooks/usePortfolioReducedMotion';
import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import type { Project } from "../../data/projects";
import { workPath } from "../../seo/config";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ChronosphereThumbnail } from "./ChronosphereThumbnail";
import { DistributedTracingVisual } from "./DistributedTracingVisual";
import { TraceControlPlaneVisual } from "./TraceControlPlaneVisual";
import { WorkPreview } from "./WorkPreview";
import { WorkTag } from "./WorkTag";
import { DeveloperOnboardingVisual } from "./DeveloperOnboardingVisual";
import { DifferentialDiagnosisVisual } from "./DifferentialDiagnosisVisual";
import { AlertDecipheringVisual } from "./AlertDecipheringVisual";
import { CommentsAndCollaborationVisual } from "./CommentsAndCollaborationVisual";
import { useRef } from "react";

interface ProjectGridProps {
  projects: Project[];
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduceMotion = usePortfolioReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["0 1", "1 0"]
  });

  // Subtle parallax effect - images move slower than scroll
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]);

  const isChronosphereProject = (client: string) => client === "Chronosphere";

  const isDarkMode = (client: string) => client === "VMware";

  const getZoomLevel = (title: string) => {
    if (title.includes("Distributed Tracing")) return 1.3; // Zoom in on distributed tracing
    return 1;
  };

  const getBrightness = (title: string) => {
    if (title.includes("Differential Diagnosis")) return 0.95; // Reduce exposure on DDx
    return 1.15;
  };

  const getObjectPosition = (title: string) => {
    if (title.includes("Differential Diagnosis")) return "top -160px center"; // Move DDx image up to remove Chronosphere text
    if (title.includes("Developer Onboarding")) return "top -30px center"; // Move Developer Onboarding image up by 30px
    if (title.includes("Comments &")) return "center"; // Center alignment to match Trace Control Plane
    if (title.includes("Trace Control Plane")) return "center"; // Center the control plane image vertically
    return "top";
  };

  return (
    <motion.div
      ref={cardRef}
      id={`project-${project.id}`}
      initial={reduceMotion ? false : { opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 1, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <Link
        to={workPath(project)}
        className="cursor-pointer flex h-full flex-col text-inherit no-underline"
      >
      {/* Project Info - Minimal */}
      <div className="mb-1 flex flex-1 flex-col">
        <h3 className="portfolio-display-heading portfolio-display-heading--ink">
          {project.title}
        </h3>
        
        <p className="portfolio-h4 mt-1 mb-2">
          {project.client ?? 'Project preview'}{project.year && ` · ${project.year}`}
        </p>

        {/* Tags */}
        <div className={`flex flex-wrap gap-1.5 ${
          project.title.includes("Comments &") || project.title.includes("Trace Control Plane")
            ? "mb-8" 
            : "mb-4"
        }`}>
          {project.tags.map((tag, tagIndex) => (
            <WorkTag key={tagIndex} label={tag} />
          ))}
        </div>

        {/* Divider Line */}
        <div className="mt-auto h-[1px] bg-border mb-4"></div>
      </div>

      {/* Image Container - Photography Focused with Parallax */}
      <motion.div 
        className="relative aspect-[16/9] overflow-hidden bg-transparent flex items-center justify-center"
        whileHover={reduceMotion ? undefined : { scale: 0.98 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          style={{ y: reduceMotion || project.workPreview ? 0 : y, opacity: reduceMotion || project.workPreview ? 1 : opacity, position: 'relative' }}
          className="w-full h-full"
        >
          {project.workPreview ? (
            <div className="w-full h-full rounded-lg overflow-hidden">
              <WorkPreview kind={project.workPreview} />
            </div>
          ) : project.title.includes("Distributed Tracing") ? (
            <div className="w-full h-full flex items-center justify-center bg-transparent rounded-lg overflow-hidden">
              <DistributedTracingVisual />
            </div>
          ) : project.title.includes("Developer Onboarding") ? (
            <div className="w-full h-full flex items-center justify-center bg-transparent rounded-lg overflow-hidden">
              <DeveloperOnboardingVisual />
            </div>
          ) : project.title.includes("Trace Control Plane") ? (
            <div className="w-full h-full flex items-center justify-center bg-transparent rounded-lg overflow-hidden">
              <TraceControlPlaneVisual />
            </div>
          ) : project.title.includes("Differential Diagnosis") ? (
            <div className="w-full h-full flex items-center justify-center bg-transparent rounded-lg overflow-hidden">
              <DifferentialDiagnosisVisual />
            </div>
          ) : project.title.includes("Alert Deciphering") ? (
            <div className="w-full h-full flex items-center justify-center bg-transparent rounded-lg overflow-hidden">
              <AlertDecipheringVisual />
            </div>
          ) : project.title.includes("Comments") ? (
            <div className="w-full h-full flex items-center justify-center bg-transparent rounded-lg overflow-hidden">
              <CommentsAndCollaborationVisual />
            </div>
          ) : isChronosphereProject(project.client ?? '') ? (
            <ChronosphereThumbnail
              src={project.coverImage}
              alt={project.title}
              zoom={getZoomLevel(project.title)}
              brightness={getBrightness(project.title)}
              objectPosition={getObjectPosition(project.title)}
            />
          ) : (
            <motion.div
              className="w-full h-full flex items-center justify-center"
              whileHover={reduceMotion ? undefined : { scale: 1.02, y: -4 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.4, ease: "easeOut" }}
            >
              <ImageWithFallback
                src={project.coverImage}
                alt={project.title}
                className="w-full h-full object-cover"
                style={{
                  filter: isDarkMode(project.client ?? '')
                    ? 'brightness(1.1) contrast(1.15) saturate(1.05)' 
                    : `brightness(${getBrightness(project.title)}) contrast(1.1) saturate(1.05)`,
                  imageRendering: 'crisp-edges',
                }}
              />
            </motion.div>
          )}
        </motion.div>
      </motion.div>
      </Link>
    </motion.div>
  );
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  // Filtering moves cards without a scroll event, so remount them to re-measure their scroll-linked parallax.
  const layoutKey = projects.map((project) => project.id).join('-');
  return (
    <div className="relative grid grid-cols-1 gap-x-16 gap-y-16 lg:grid-cols-2 lg:gap-y-20 xl:grid-cols-3 xl:gap-x-12">
      {projects.map((project, index) => (
        <ProjectCard
          key={`${layoutKey}:${project.id}`}
          project={project}
          index={index}
        />
      ))}
    </div>
  );
}