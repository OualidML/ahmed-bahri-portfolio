"use client";

import React, { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroTerminal from "@/components/HeroTerminal";
import BentoAbout from "@/components/BentoAbout";
import ProjectGrid from "@/components/ProjectGrid";
import ProjectModal from "@/components/ProjectModal";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";
import { Tier1Project } from "@/lib/data";

const sectionAnimation = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" as const, margin: "-60px" },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Tier1Project | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#070B14] text-[#CBD5E1] flex flex-col font-sans selection:bg-sky-500/25 selection:text-sky-300">
        {/* Subtle Restrained Ambient Grid Overlay */}
        <div className="pointer-events-none fixed inset-0 -z-10 bg-subtle-grid bg-[size:32px_32px] opacity-40" />

        {/* 1. Sticky Navigation Header */}
        <Navbar />

        {/* Main Sequential Content Flow */}
        <main className="flex-1 flex flex-col">
          {/* 2. Hero Identity & Interactive Recruiter Terminal */}
          <motion.div {...sectionAnimation} viewport={{ once: true, amount: "some" }}>
            <HeroTerminal />
          </motion.div>

          {/* 3. Bento Architecture, Leadership & Mentorship */}
          <motion.div {...sectionAnimation}>
            <BentoAbout />
          </motion.div>

          {/* 4. Flagship Case Studies & Repositories */}
          <motion.div {...sectionAnimation}>
            <ProjectGrid onSelectProject={(project) => setSelectedProject(project)} />
          </motion.div>

          {/* 5. Verified Certifications & Credentials */}
          <motion.div {...sectionAnimation}>
            <Certifications />
          </motion.div>
        </main>

        {/* 6. Recruiter Comms & Footer */}
        <Footer />

        {/* 7. Interactive Case Study Inspector Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
