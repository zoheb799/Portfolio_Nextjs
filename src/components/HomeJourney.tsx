"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Contact from "@/sections/Contact";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const CinematicExperience = dynamic(
  () => import("@/components/scene/CinematicExperience"),
  { ssr: false }
);

export default function HomeJourney({ projectsSection }: { projectsSection: ReactNode }) {
  const { progress, globeReady } = useScrollProgress();

  return (
    <main className="relative scroll-smooth bg-[#07090d]">
      <Navbar />
      <CinematicExperience progress={progress} globeReady={globeReady} />

      <div id="cinematic-journey" className="relative z-10">
        <section id="home" className="cinematic-section hero-section" aria-label="Introduction">
          <div className="cinematic-copy hero-copy">
            <p className="eyebrow">Full Stack Developer / AI Enthusiast</p>
            <h1><span>Zoheb</span> Uddin</h1>
            <p className="lede">I build intelligent, performant digital products across React, Node.js, Python and modern 3D experiences.</p>
            <div className="hero-actions">
              <a className="primary-action" href="#projects">View Projects</a>
              <a className="secondary-action" href="#contact">Contact Me</a>
            </div>
            <div className="hero-stack" aria-label="Technology highlights">
              <span>React</span><span>Next.js</span><span>Node.js</span><span>Python</span><span>AWS</span>
            </div>
            <div className="hero-social" aria-label="Social links">
              <a href="https://github.com/zoheb799" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/khaja-zoheb-uddin-b529701ba/" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="mailto:zohebuddin25@gmail.com">Email</a>
            </div>
          </div>
          <div className="hero-laptop-space" aria-hidden="true" />
        </section>

        <section id="about" className="cinematic-section content-section"><About /></section>
        <section id="experience" className="cinematic-section content-section"><Experience /></section>
        <section id="projects" className="cinematic-section content-section">{projectsSection}</section>
        <section id="contact" className="cinematic-section content-section"><Contact /></section>
      </div>
    </main>
  );
}