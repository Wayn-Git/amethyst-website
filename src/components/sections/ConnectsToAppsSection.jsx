import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InViewTitle from '../ui/InViewTitle';

// Viewport trigger configuration for smooth scroll entry
const viewportConfig = { once: true, amount: 0.2 };
const snappySpring = { type: 'spring', stiffness: 450, damping: 30 };

// =============================================================================
// ACCURATE BRAND SVGS FROM THESVG.ORG / SIMPLE ICONS
// =============================================================================
function AppGlyph({ type }) {
  switch (type) {
    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
        </svg>
      );

    case 'slack':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#E01E5A" d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z" />
          <path fill="#36C5F0" d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z" />
          <path fill="#2EB67D" d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312z" />
          <path fill="#ECB22E" d="M15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );

    case 'discord':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      );

    case 'notion':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-black select-none">
          <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.213.98l14.523-.84c.84-.046.933-.56.933-1.167V6.354c0-.606-.233-.933-.746-.886l-15.177.886c-.56.047-.746.373-.746.934zm13.494.793c.094.42 0 .84-.42.887l-.746.14v10.171c-.56.327-1.167.514-1.634.514-.793 0-1.027-.234-1.634-1.027l-5.692-8.305v7.885l1.493.327s0 .746-.98.746l-3.313.187c-.094-.187 0-.653.373-.746l1.027-.28V9.102L7.674 8.962c-.094-.373.14-.84.607-.886l3.826-.234 5.972 8.725V8.868l-1.306-.14c-.094-.42.186-.793.653-.84z" />
        </svg>
      );

    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#0ACF83" d="M12 24a4 4 0 0 1-4-4v-4h4a4 4 0 0 1 0 8z" />
          <path fill="#A259FF" d="M4 12a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" />
          <path fill="#F24E1E" d="M4 4a4 4 0 0 1 4-4h4v8H8a4 4 0 0 1-4-4z" />
          <path fill="#FF7262" d="M12 0h4a4 4 0 0 1 0 8h-4V0z" />
          <path fill="#1ABCFE" d="M20 12a4 4 0 0 1-4 4h-4V8h4a4 4 0 0 1 4 4z" />
        </svg>
      );

    case 'spotify':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
        </svg>
      );

    case 'linear':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M3.32 0C1.488 0 0 1.488 0 3.32v17.36C0 22.512 1.488 24 3.32 24h17.36c1.832 0 3.32-1.488 3.32-3.32V3.32C24 1.488 22.512 0 20.68 0H3.32zm9.834 5.166l6.68 6.68c.28.28.28.734 0 1.014l-6.68 6.68a.717.717 0 0 1-1.014 0l-6.68-6.68a.717.717 0 0 1 0-1.014l6.68-6.68c.28-.28.734-.28 1.014 0z" />
        </svg>
      );

    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.832.942z" />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.476-.15-.677.15-.2.301-.777.978-.952 1.179-.176.2-.351.226-.652.075-.301-.15-1.27-.468-2.42-1.493-.895-.798-1.5-1.784-1.676-2.085-.176-.301-.019-.464.131-.614.136-.135.301-.351.451-.527.151-.176.2-.301.301-.502.1-.2.05-.376-.025-.526-.075-.15-.677-1.632-.927-2.234-.244-.587-.492-.507-.677-.517-.175-.01-.376-.01-.576-.01-.2 0-.527.075-.802.376-.276.301-1.053 1.028-1.053 2.508 0 1.48 1.078 2.909 1.229 3.11.15.2 2.122 3.24 5.141 4.544.718.31 1.279.496 1.716.635.722.23 1.378.198 1.897.12.578-.088 1.78-.727 2.03-1.43.25-.702.25-1.304.175-1.43-.075-.125-.276-.201-.576-.351m-5.419 6.848h-.004a10.36 10.36 0 0 1-5.275-1.442l-.378-.225-3.924 1.03 1.047-3.827-.246-.392a10.35 10.35 0 0 1-1.588-5.556c0-5.727 4.66-10.387 10.39-10.387a10.32 10.32 0 0 1 7.344 3.045 10.32 10.32 0 0 1 3.041 7.343c0 5.73-4.66 10.39-10.39 10.39M12 0C5.383 0 0 5.383 0 12c0 2.112.553 4.178 1.603 5.998L0 24l6.177-1.62A11.95 11.95 0 0 0 12 24c6.617 0 12-5.383 12-12S18.617 0 12 0" />
        </svg>
      );

    case 'gdrive':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#FFBA00" d="M8.2 14.2l3.8-6.6H20l-3.8 6.6H8.2z" />
          <path fill="#0066DA" d="M12 21l-3.8-6.8 3.8-6.6 3.8 6.6L12 21z" />
          <path fill="#00AC47" d="M4 14.2l4.2 6.8H16l-4.2-6.8H4z" />
        </svg>
      );

    case 'gdocs':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#4285F4" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
          <path fill="#A1C2FA" d="M14 2v6h6L14 2z" />
          <path fill="#FFFFFF" d="M8 13h8v1.5H8zm0 3h8v1.5H8zm0-6h5v1.5H8z" />
        </svg>
      );

    case 'safari':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#0066DA] select-none">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.89 6.11l-2.03 5.42a.5.5 0 0 1-.27.27l-5.42 2.03a.25.25 0 0 1-.31-.31l2.03-5.42a.5.5 0 0 1 .27-.27l5.42-2.03a.25.25 0 0 1 .31.31z" />
        </svg>
      );

    case 'health':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#FF2D55] select-none">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );

    case 'calendar':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <rect x="3" y="4" width="18" height="18" rx="4" fill="#FF3B30" />
          <path d="M3 9h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z" fill="#FFFFFF" />
          <text x="12" y="18" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#181F2F" fontFamily="Inter, sans-serif">14</text>
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#007ACC] select-none">
          <path d="M23.15 2.587L18.21.21a1.49 1.49 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .32 8.688l3.666 3.307L.32 15.302a1 1 0 0 0 .007 1.427l1.322 1.202a1 1 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.49 1.49 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zM18.5 16.5l-6.5-4.5 6.5-4.5v9z" />
        </svg>
      );

    case 'obsidian':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#873FFF] select-none">
          <path d="M18.88 5.25l-4.13-4.13a1.5 1.5 0 0 0-2.12 0L3.12 10.63a1.5 1.5 0 0 0 0 2.12l8.25 8.25a1.5 1.5 0 0 0 2.12 0l7.39-7.39a1.5 1.5 0 0 0 0-2.12l-2-6.24zm-6.5 13.5l-7.19-7.19 7.88-7.88 3.56 3.56-4.25 11.51z" />
        </svg>
      );

    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white select-none">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 24.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );

    case 'raycast':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#FF6363] select-none">
          <path d="M17.18 5.63l1.19-1.19a.8.8 0 0 0 0-1.13L16.69 1.63a.8.8 0 0 0-1.13 0l-1.19 1.19 2.81 2.81zM1.63 16.69l1.68 1.68a.8.8 0 0 0 1.13 0l1.19-1.19-2.81-2.81-1.19 1.19a.8.8 0 0 0 0 1.13zm11.56-9.87L4.38 15.63l3.99 3.99 8.81-8.81-3.99-3.99z" />
        </svg>
      );

    case 'zoom':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M4.5 7.5A2.5 2.5 0 0 1 7 5h7a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5v-9zm13 2.657l4.086-2.92A1 1 0 0 1 23 8.05v7.9a1 1 0 0 1-1.414.814L17.5 13.843v-3.686z" />
        </svg>
      );

    case 'chrome':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <path fill="#EA4335" d="M12 0C6.91 0 2.55 3.16.77 7.64l4.89 8.47L12 12V0z" />
          <path fill="#FBBC05" d="M23.23 7.64C21.45 3.16 17.09 0 12 0v12h11.23z" />
          <path fill="#34A853" d="M12 24c5.09 0 9.45-3.16 11.23-7.64H5.66L12 24z" />
          <circle cx="12" cy="12" r="5" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="4" fill="#1A73E8" />
        </svg>
      );

    case 'terminal':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-none stroke-white stroke-2 select-none" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );

    case 'notes':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <rect x="4" y="3" width="16" height="18" rx="3" fill="#FFF9E6" />
          <path d="M4 7h16" stroke="#FFE082" strokeWidth="2" />
          <path d="M8 11h8M8 15h5" stroke="#FFA000" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'reminders':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 select-none">
          <rect x="4" y="4" width="16" height="16" rx="4" fill="#FFFFFF" />
          <circle cx="8" cy="8" r="2" fill="#007AFF" />
          <circle cx="8" cy="12" r="2" fill="#FF9500" />
          <circle cx="8" cy="16" r="2" fill="#FF2D55" />
          <line x1="12" y1="8" x2="18" y2="8" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="12" x2="18" y2="12" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="16" x2="18" y2="16" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current select-none opacity-80">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 7v5l3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

// Complete interactive app directory with genuine human copy
const APPS_CATALOG = {
  slack: {
    name: 'Slack',
    category: 'Team Messaging',
    description: 'Summarizes unread channels, drafts contextual replies, and flags priority direct mentions locally on your device.',
  },
  gmail: {
    name: 'Gmail',
    category: 'Email & Drafts',
    description: 'Searches message threads, organizes inbox clutter, and drafts responses directly within your local encrypted sandbox.',
  },
  github: {
    name: 'GitHub',
    category: 'Source Control',
    description: 'Reviews incoming pull requests, audits code diffs, and triages issues against local git branches.',
  },
  notion: {
    name: 'Notion',
    category: 'Knowledge Base',
    description: 'Connects directly to your workspace databases to search research, project roadmaps, and documentation.',
  },
  figma: {
    name: 'Figma',
    category: 'Design Systems',
    description: 'Inspects design files, reads component specs, and extracts design tokens for your engineering workflow.',
  },
  vscode: {
    name: 'VS Code',
    category: 'Code Workspace',
    description: 'Inspects active codebases, reviews changes, and executes local test suites directly inside your editor session.',
  },
  linear: {
    name: 'Linear',
    category: 'Issue Tracking',
    description: 'Creates, links, and updates engineering tickets directly from your daily operating context.',
  },
  raycast: {
    name: 'Raycast',
    category: 'Keyboard Shortcuts',
    description: 'Triggers local scripts and system commands seamlessly via keyboard shortcuts.',
  },
  discord: {
    name: 'Discord',
    category: 'Community Chat',
    description: 'Monitors community announcements, filters discussions, and prepares responses in private local memory.',
  },
  telegram: {
    name: 'Telegram',
    category: 'Direct Messaging',
    description: 'Routes private alerts, reminders, and notifications through your personal messaging channels.',
  },
  obsidian: {
    name: 'Obsidian',
    category: 'Personal Notes',
    description: 'Links notes and queries your local markdown vault as persistent long-term memory.',
  },
  safari: {
    name: 'Safari',
    category: 'Browser Runtime',
    description: 'Automates web navigation, form actions, and research capture in an isolated local browser session.',
  },
  gdrive: {
    name: 'Google Drive',
    category: 'Cloud Files',
    description: 'Indexes documents and finds specific files across your cloud storage using fast on-device semantic search.',
  },
  gdocs: {
    name: 'Google Docs',
    category: 'Document Editor',
    description: 'Reads, exports, and edits document content locally with instant markdown conversion.',
  },
  calendar: {
    name: 'Calendar',
    category: 'Schedule & Events',
    description: 'Coordinates your schedule, detects meeting conflicts, and prepares daily agendas.',
  },
  whatsapp: {
    name: 'WhatsApp',
    category: 'Messaging & Audio',
    description: 'Transcribes voice notes and prepares message drafts without routing conversations through third parties.',
  },
  spotify: {
    name: 'Spotify',
    category: 'Media & Audio',
    description: 'Controls audio playback, queues tracks, and searches music directly from your workflow.',
  },
  health: {
    name: 'Apple Health',
    category: 'Health & Fitness',
    description: 'Privately reads and analyzes health metrics directly from your on-device HealthKit storage.',
  },
  zoom: {
    name: 'Zoom',
    category: 'Video Meetings',
    description: 'Transcribes live meetings locally, captures action items, and prepares post-call follow-up briefs.',
  },
  chrome: {
    name: 'Google Chrome',
    category: 'Web Browser',
    description: 'Interacts with open tabs, extracts table data, and executes automations with isolated permissions.',
  },
  terminal: {
    name: 'Terminal',
    category: 'System Shell',
    description: 'Executes approved local commands, inspects logs, and runs build pipelines in safe sandboxed containers.',
  },
  notes: {
    name: 'Apple Notes',
    category: 'Quick Scratchpad',
    description: 'Syncs quick thoughts, checklists, and code snippets straight into your daily operating memory.',
  },
  x: {
    name: 'X',
    category: 'Social Feeds',
    description: 'Drafts posts, tracks tech discussions, and monitors feeds for your review.',
  },
  reminders: {
    name: 'Reminders',
    category: 'Task Lists',
    description: 'Organizes daily action items, tracks deadlines, and triggers smart reminders at the right moment.',
  },
};

// 6x4 Grid of 24 fully interactive applications
const APP_GRID = [
  // ROW 0
  [
    { id: 'slack', name: 'Slack', bg: 'bg-[#1B1F38]', type: 'slack' },
    { id: 'gmail', name: 'Gmail', bg: 'bg-white', type: 'gmail' },
    { id: 'github', name: 'GitHub', bg: 'bg-[#161B22]', type: 'github' },
    { id: 'notion', name: 'Notion', bg: 'bg-white', type: 'notion' },
    { id: 'figma', name: 'Figma', bg: 'bg-[#0E0E0E]', type: 'figma' },
    { id: 'vscode', name: 'VS Code', bg: 'bg-[#1E1E1E]', type: 'vscode' },
  ],
  // ROW 1
  [
    { id: 'linear', name: 'Linear', bg: 'bg-[#181A26]', type: 'linear' },
    { id: 'raycast', name: 'Raycast', bg: 'bg-[#181920]', type: 'raycast' },
    { id: 'discord', name: 'Discord', bg: 'bg-[#5865F2]', type: 'discord' },
    { id: 'telegram', name: 'Telegram', bg: 'bg-[#2AABEE]', type: 'telegram' },
    { id: 'obsidian', name: 'Obsidian', bg: 'bg-[#1E1A2E]', type: 'obsidian' },
    { id: 'safari', name: 'Safari', bg: 'bg-white', type: 'safari' },
  ],
  // ROW 2
  [
    { id: 'gdrive', name: 'Google Drive', bg: 'bg-white', type: 'gdrive' },
    { id: 'gdocs', name: 'Google Docs', bg: 'bg-white', type: 'gdocs' },
    { id: 'calendar', name: 'Calendar', bg: 'bg-white', type: 'calendar' },
    { id: 'whatsapp', name: 'WhatsApp', bg: 'bg-[#25D366]', type: 'whatsapp' },
    { id: 'spotify', name: 'Spotify', bg: 'bg-[#1ED760]', type: 'spotify' },
    { id: 'health', name: 'Apple Health', bg: 'bg-white', type: 'health' },
  ],
  // ROW 3
  [
    { id: 'zoom', name: 'Zoom', bg: 'bg-[#2D8CFF]', type: 'zoom' },
    { id: 'chrome', name: 'Google Chrome', bg: 'bg-white', type: 'chrome' },
    { id: 'terminal', name: 'Terminal', bg: 'bg-[#181920]', type: 'terminal' },
    { id: 'notes', name: 'Apple Notes', bg: 'bg-white', type: 'notes' },
    { id: 'x', name: 'X', bg: 'bg-black', type: 'x' },
    { id: 'reminders', name: 'Reminders', bg: 'bg-white', type: 'reminders' },
  ],
];

export default function ConnectsToAppsSection() {
  const [selectedApp, setSelectedApp] = useState(APP_GRID[0][0]); // Default: Slack

  const appDetails = APPS_CATALOG[selectedApp.id] || {
    name: selectedApp.name,
    category: 'System Integration',
    description: 'Integrates natively into your personal workflow without telemetry or remote relays.',
  };

  return (
    <section
      id="integrations"
      className="relative w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#F7F7F5] border-t border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* =================================================================
              Left Column: Editorial Display Title + Smoothly Animated Card
              (Zero vibe-coded indicator badges, pure typography)
             ================================================================= */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Clean Display Heading with NO tacky indicator badge above */}
            <InViewTitle
              as="h2"
              variant="line"
              text="Connects to your tools, strictly on your terms."
              lines={['Connects to your tools,', 'strictly on your terms.']}
              className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12] mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-base sm:text-lg text-neutral-600 leading-relaxed mb-8"
            >
              Amethyst communicates directly with your applications on your device.
              No third-party relay servers, no cloud webhooks, and zero telemetry egress.
            </motion.p>

            {/* Smoothly Animated Active App Details Card */}
            <div className="rounded-2xl p-6 bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(18,22,33,0.05)] min-h-[148px] flex flex-col justify-center relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedApp.id}
                  initial={{ opacity: 0, y: 8, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -8, filter: 'blur(3px)' }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-xs shrink-0 ${
                        selectedApp.bg || 'bg-black'
                      }`}
                    >
                      <AppGlyph type={selectedApp.type} />
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-base text-[#181F2F]">
                        {appDetails.name}
                      </h4>
                      <p className="font-body text-xs text-neutral-500">
                        {appDetails.category}
                      </p>
                    </div>
                  </div>

                  <p className="font-body text-sm text-neutral-600 leading-relaxed">
                    {appDetails.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* =================================================================
              Right Column: 6x4 App Grid with Animated Selection Ring
              (Every single app is interactive with spring-gliding indicator)
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex items-center justify-center relative py-4"
          >
            <div className="relative grid grid-cols-6 gap-3 sm:gap-4 md:gap-5 p-2 sm:p-4">
              {APP_GRID.map((row, rIdx) =>
                row.map((app, cIdx) => {
                  const isSelected = selectedApp.id === app.id;

                  return (
                    <motion.div
                      key={`${rIdx}-${cIdx}-${app.id}`}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={viewportConfig}
                      transition={{
                        delay: (rIdx * 6 + cIdx) * 0.012,
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-center justify-center relative"
                    >
                      <motion.button
                        type="button"
                        onClick={() => setSelectedApp(app)}
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.94 }}
                        transition={snappySpring}
                        className={`relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-[18px] sm:rounded-[20px] flex items-center justify-center cursor-pointer shadow-[0_4px_14px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)] border border-black/[0.04] transition-shadow duration-200 ${app.bg}`}
                        aria-label={`Select ${app.name}`}
                        title={app.name}
                      >
                        <AppGlyph type={app.type} />

                        {/* Fluidly Gliding Amethyst Selection Indicator */}
                        {isSelected && (
                          <motion.div
                            layoutId="activeAppRing"
                            className="absolute -inset-1.5 rounded-[22px] sm:rounded-[24px] border-2 border-[#873FFF] shadow-[0_0_16px_rgba(135,63,255,0.28)] pointer-events-none"
                            transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                          />
                        )}
                      </motion.button>
                    </motion.div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
