import React from 'react';
import KineticHeadlineGrid from './KineticHeadlineGrid';
import TimelineRunway from './TimelineRunway';
import MatrixSimulationStage from './MatrixSimulationStage';
import AmbitiousMissionStage from './AmbitiousMissionStage';

/**
 * HifiAboutSection
 * Master About Section container translating HIFI's multi-stage kinetic scroll,
 * timeline milestones, and matrix simulation into Amethyst's local AI operating system mission.
 */
export default function HifiAboutSection() {
  return (
    <div
      id="about-experience"
      className="relative w-full bg-black text-white overflow-hidden select-none"
    >
      {/* 1. Kinetic 3-Column Headline Grid with Vertical Line Scalers */}
      <KineticHeadlineGrid />

      {/* 2. Pinned Multi-Epoch Timeline Runway */}
      <TimelineRunway />

      {/* 3. HTML5 Canvas Unicode Matrix Simulation Stage */}
      <MatrixSimulationStage />

      {/* 4. Ambitious Mission Climax Stage with Atmospheric Horizon */}
      <AmbitiousMissionStage />
    </div>
  );
}
