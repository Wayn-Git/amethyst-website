import React from 'react';
import KineticHeadlineGrid from './KineticHeadlineGrid';
import TimelineRunway from './TimelineRunway';

/**
 * HifiAboutSection
 * Master About Section container translating HIFI's multi-stage kinetic scroll
 * and timeline milestones into Amethyst's local AI operating system mission.
 */
export default function HifiAboutSection() {
  return (
    <div
      id="about-experience"
      className="relative w-full bg-black text-white select-none"
    >
      {/* 1. Kinetic 3-Column Headline Grid with Vertical Line Scalers */}
      <KineticHeadlineGrid />

      {/* 2. Pinned Multi-Epoch Timeline Runway */}
      <TimelineRunway />
    </div>
  );
}
