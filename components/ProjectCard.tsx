"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import ProjectCover from "./ProjectCover";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div whileHover="hover" initial="rest" animate="rest" className="group h-full">
      <Link href={`/projects/${project.slug}`} className="block h-full">
        <motion.div
          variants={{ rest: { y: 0 }, hover: { y: -6 } }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="card h-full flex flex-col overflow-hidden hover:border-border-strong hover:shadow-lg"
        >
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.02 } }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="aspect-[4/3] w-full"
          >
            <ProjectCover project={project} className="h-full w-full rounded-none border-0 border-b border-border" />
          </motion.div>

          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-semibold text-ink">{project.name}</h3>
              {project.headlineResult && (
                <span className="tag max-w-[60%] shrink-0 whitespace-normal text-center leading-snug">{project.headlineResult}</span>
              )}
            </div>
            <p className="mt-2 text-sm text-muted">{project.role}</p>
            <p className="mt-4 text-ink-secondary leading-relaxed flex-1">{project.summary}</p>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-ink">
              <span className="link-underline">View Case Study</span>
              <motion.span
                variants={{ rest: { x: 0 }, hover: { x: 4 } }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                →
              </motion.span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
