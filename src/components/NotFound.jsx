import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Home, ArrowLeft, Terminal, AlertTriangle, ShieldAlert } from 'lucide-react';
import OrganicButton from './ui/OrganicButton';
import SkyGradient from './SkyGradient';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export default function NotFound({ onNavigateHome }) {
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCurrentPath(window.location.pathname || '/unknown');
    }
  }, []);

  const handleReturnHome = (e) => {
    if (e) e.preventDefault();
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/');
    }
    if (onNavigateHome) {
      onNavigateHome();
    } else {
      window.location.href = '/';
    }
  };

  return (
    <main className="min-h-screen w-full bg-obsidian text-white flex flex-col items-center justify-between p-4 sm:p-6 md:p-10 relative overflow-hidden font-body selection:bg-brand selection:text-white">
      {/* Background Live Shader with dark vignette */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <SkyGradient speed={30} />
      </div>
      <div className="absolute inset-0 bg-radial from-transparent via-obsidian/70 to-[#0E131F] pointer-events-none" />

      {/* Top Header Navigation */}
      <header className="relative z-10 w-full max-w-5xl flex items-center justify-between">
        <a
          href="/"
          onClick={handleReturnHome}
          className="flex items-center gap-2.5 px-3 py-1.5 rounded-control bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur-md transition-all active:scale-95 cursor-pointer"
        >
          <img src="/logo.svg" alt="Amethyst Logo" className="w-5 h-5 object-contain" />
          <span className="font-heading font-semibold text-xs tracking-tight text-white uppercase">
            Amethyst
          </span>
        </a>

        <div className="flex items-center gap-2 text-micro font-mono text-white/60 bg-white/5 border border-white/10 px-3 py-1 rounded-tag">
          <span className="w-2 h-2 rounded-indicator bg-red-400 animate-pulse" />
          <span>VAULT ERROR 404</span>
        </div>
      </header>

      {/* Center 404 Card Container */}
      <div className="relative z-10 w-full max-w-2xl my-auto py-10 flex flex-col items-center text-center">
        {/* Giant Sculptural 404 Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-4"
        >
          <span className="font-heading font-bold text-8xl sm:text-9xl md:text-display-xl leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white/85 to-brand/40 drop-shadow-[0_20px_50px_rgba(135,63,255,0.3)] select-none">
            404
          </span>
          <div className="absolute inset-x-0 bottom-4 flex justify-center">
            <span className="px-3 py-1 rounded-tag bg-brand/20 border border-brand/50 text-white font-mono text-xs uppercase tracking-widest backdrop-blur-md">
              Node Missing
            </span>
          </div>
        </motion.div>

        {/* Narrative Headline & Body */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <h1 className="font-heading font-medium text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-3">
            Coordinate Lost in Latent Space
          </h1>
          <p className="font-body text-white/70 text-xs sm:text-sm md:text-base max-w-md leading-relaxed mb-6">
            The route or artifact you requested does not map to any registered SQLite vector index or local operating system component.
          </p>
        </motion.div>

        {/* Diagnostic Terminal Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-card bg-obsidian/90 border border-white/10 p-4 font-mono text-xs text-left mb-8 shadow-2xl backdrop-blur-md overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-indicator bg-chrome-red/80" />
              <span className="w-2.5 h-2.5 rounded-indicator bg-chrome-yellow/80" />
              <span className="w-2.5 h-2.5 rounded-indicator bg-chrome-green/80" />
              <span className="text-white/40 text-micro ml-2">amethyst ~ path-resolver</span>
            </div>
            <span className="text-micro text-red-400">STATUS_NON_ZERO</span>
          </div>
          <div className="space-y-1.5 text-white/80">
            <p className="text-white/50">$ amethyst resolve --uri "{currentPath || '/unknown'}"</p>
            <p className="text-red-400">
              [ERR_NOT_FOUND] Target URI not bound to active stage runway.
            </p>
            <p className="text-emerald-400">
              [SAFE_RECOVERY] Return to primary root workspace: <span className="underline">/</span>
            </p>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center"
        >
          <button
            type="button"
            onClick={handleReturnHome}
            className="w-full sm:w-auto h-11 px-6 rounded-control bg-white hover:bg-neutral-100 text-obsidian font-heading font-medium text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Runway</span>
          </button>

          <OrganicButton
            href="https://github.com/Wayn-Git/Amethyst"
            label="Explore on GitHub"
            variantColor="amethyst"
            size="md"
            icon={<GitHubIcon className="w-4 h-4 text-white group-hover/organic:rotate-12 transition-transform duration-200" />}
          />
        </motion.div>
      </div>

      {/* Footer Details */}
      <footer className="relative z-10 w-full max-w-5xl flex items-center justify-between text-xs font-mono text-white/40 pt-4 border-t border-white/5">
        <span>Amethyst Personal AI OS</span>
        <span>Zero Cloud Telemetry</span>
      </footer>
    </main>
  );
}
