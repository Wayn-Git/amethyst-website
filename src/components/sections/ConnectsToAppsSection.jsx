import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Check, ArrowRight } from 'lucide-react';
import InViewTitle from '../ui/InViewTitle';

// Viewport trigger configuration for smooth scroll entry
const viewportConfig = { once: true, amount: 0.2 };

// Snappy spring configuration from Emil Kowalski design engineering principles
const snappySpring = { type: 'spring', stiffness: 400, damping: 28 };

// Define the 36 apps in a 6x6 matrix
// Rows 1-4 and Cols 1-4 are the sharp inner 16 apps
// Rows 0, 5 and Cols 0, 5 form the blurred ambient depth-of-field outer ring
const APP_GRID = [
  // ROW 0 (All outer blurred)
  [
    { id: 'maps', name: 'Apple Maps', bg: 'bg-[#62B5E5]', type: 'maps' },
    { id: 'photos', name: 'Photos', bg: 'bg-white', type: 'photos' },
    { id: 'weather', name: 'Weather', bg: 'bg-[#2A75C7]', type: 'weather' },
    { id: 'notes', name: 'Notes', bg: 'bg-white', type: 'notes' },
    { id: 'reminders', name: 'Reminders', bg: 'bg-white', type: 'reminders' },
    { id: 'discord', name: 'Discord', bg: 'bg-[#5865F2]', type: 'discord' },
  ],
  // ROW 1
  [
    { id: 'spotify', name: 'Spotify', bg: 'bg-[#1ED760]', type: 'spotify' }, // col 0: blur
    { id: 'facebook', name: 'Facebook', bg: 'bg-[#1877F2]', type: 'facebook', sharp: true, role: 'Social & Groups', tool: 'facebook_graph_api' },
    { id: 'instagram', name: 'Instagram', bg: 'bg-[#E1306C]', type: 'instagram', sharp: true, role: 'Media & DMs', tool: 'instagram_direct_sync' },
    { id: 'gmail', name: 'Gmail', bg: 'bg-white', type: 'gmail', sharp: true, role: 'Email & Drafts', tool: 'local_imap_sandbox' },
    { id: 'gdrive', name: 'Google Drive', bg: 'bg-white', type: 'gdrive', sharp: true, role: 'Cloud Files', tool: 'gdrive_vault_sync' },
    { id: 'telegram', name: 'Telegram', bg: 'bg-[#2AABEE]', type: 'telegram' }, // col 5: blur
  ],
  // ROW 2
  [
    { id: 'figma', name: 'Figma', bg: 'bg-[#0E0E0E]', type: 'figma' }, // col 0: blur
    { id: 'opentable', name: 'OpenTable', bg: 'bg-[#DA3743]', type: 'opentable', sharp: true, role: 'Reservations', tool: 'opentable_booking_agent' },
    { id: 'shopify', name: 'Shopify', bg: 'bg-[#181F2F]', type: 'shopify', sharp: true, role: 'E-commerce Orders', tool: 'shopify_order_bridge' },
    { id: 'health', name: 'Apple Health', bg: 'bg-white', type: 'health', sharp: true, role: 'Biometrics & Activity', tool: 'healthkit_local_read' },
    { id: 'gdocs', name: 'Google Docs', bg: 'bg-white', type: 'gdocs', sharp: true, role: 'Documents & Notes', tool: 'docs_markdown_exporter' },
    { id: 'notion', name: 'Notion', bg: 'bg-white', type: 'notion' }, // col 5: blur
  ],
  // ROW 3
  [
    { id: 'twitter', name: 'X / Twitter', bg: 'bg-black', type: 'x' }, // col 0: blur
    { id: 'tumblr', name: 'Typefully / Tumblr', bg: 'bg-[#00A8FF]', type: 'tumblr', sharp: true, role: 'Publishing Queue', tool: 'microblog_dispatch' },
    { id: 'peloton', name: 'Peloton', bg: 'bg-[#121214]', type: 'peloton', sharp: true, role: 'Fitness Workouts', tool: 'peloton_session_sync' },
    { id: 'linear', name: 'Linear', bg: 'bg-[#181A26]', type: 'linear', sharp: true, role: 'Issue Tracker', tool: 'linear_graphql_client' },
    { id: 'safari', name: 'Safari / Web', bg: 'bg-white', type: 'safari', sharp: true, role: 'Browser Runtime', tool: 'headless_playwright_vm' },
    { id: 'github', name: 'GitHub', bg: 'bg-[#161B22]', type: 'github' }, // col 5: blur
  ],
  // ROW 4
  [
    { id: 'apple-music', name: 'Music', bg: 'bg-[#FA233B]', type: 'music' }, // col 0: blur
    { id: 'calendar', name: 'Calendar', bg: 'bg-white', type: 'calendar', sharp: true, role: 'Schedule & Events', tool: 'calendar_event_organizer' },
    { id: 'substack', name: 'Substack', bg: 'bg-[#FF6719]', type: 'substack', sharp: true, role: 'Newsletters', tool: 'substack_digest_reader' },
    { id: 'robinhood', name: 'Robinhood', bg: 'bg-[#00C805]', type: 'robinhood', sharp: true, role: 'Portfolio Watch', tool: 'market_quote_ticker' },
    { id: 'slack', name: 'Slack / Claude', bg: 'bg-[#1B1F38]', type: 'slack', sharp: true, role: 'Team Messaging', tool: 'slack_webhook_bridge' },
    { id: 'whatsapp', name: 'WhatsApp', bg: 'bg-[#25D366]', type: 'whatsapp' }, // col 5: blur
  ],
  // ROW 5 (All outer blurred)
  [
    { id: 'zoom', name: 'Zoom', bg: 'bg-[#2D8CFF]', type: 'zoom' },
    { id: 'uber', name: 'Uber', bg: 'bg-black', type: 'uber' },
    { id: 'spotify2', name: 'Spotify', bg: 'bg-[#1DB954]', type: 'spotify' },
    { id: 'dropbox', name: 'Dropbox', bg: 'bg-[#0061FF]', type: 'dropbox' },
    { id: 'airbnb', name: 'Airbnb', bg: 'bg-[#FF385C]', type: 'airbnb' },
    { id: 'settings', name: 'Settings', bg: 'bg-[#8E8E93]', type: 'settings' },
  ],
];

// High-fidelity App Icon Vector Renderers from thesvg.org standard vectors
function AppGlyph({ type }) {
  switch (type) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white select-none">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      );

    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-white fill-none stroke-[2] select-none">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="17.5" cy="6.5" r="1.2" fill="white" stroke="none" />
        </svg>
      );

    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 select-none">
          <path fill="#4285F4" d="M2 6.5v11c0 .8.7 1.5 1.5 1.5H6V11L2 7.8V6.5z" />
          <path fill="#34A853" d="M18 19h2.5c.8 0 1.5-.7 1.5-1.5v-11l-4 3.2V19z" />
          <path fill="#EA4335" d="M18 6.5L12 11.2 6 6.5V5c0-1.1 1.3-1.8 2.2-1.1L12 6.8l3.8-2.9c.9-.7 2.2 0 2.2 1.1v1.5z" />
          <path fill="#FBBC05" d="M6 11V6.5L12 11.2 6 11z" />
        </svg>
      );

    case 'gdrive':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 select-none">
          <path fill="#FFBA00" d="M8.2 14.2l3.8-6.6H20l-3.8 6.6H8.2z" />
          <path fill="#0066DA" d="M12 21l-3.8-6.8 3.8-6.6 3.8 6.6L12 21z" />
          <path fill="#00AC47" d="M4 14.2l4.2 6.8H16l-4.2-6.8H4z" />
        </svg>
      );

    case 'opentable':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 select-none">
          <circle cx="12" cy="12" r="7.5" fill="none" stroke="white" strokeWidth="3" />
          <circle cx="12" cy="12" r="2.8" fill="white" />
        </svg>
      );

    case 'shopify':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white select-none">
          <path d="M19.2 6.8c-.1-.3-.4-.5-.7-.5l-3.8-.4c-.3-1.5-1.2-2.8-2.5-3.6-1.5-.9-3.2-.8-4.5.3-.9.8-1.5 2-1.6 3.3l-3 .3c-.4 0-.8.3-.9.7L.5 19.4c-.1.5.3 1 1 1.1h18c.5 0 1-.4 1-.9L19.2 6.8zM9.5 5.5c.1-.8.5-1.6 1.1-2.1.8-.7 1.9-.8 2.8-.2.7.5 1.2 1.3 1.4 2.2l-5.3.1zm1.2 12.1l-1.9-1.2.6-1.1c.3.2.7.4 1.1.5.5.1 1 0 1.2-.3.2-.2.2-.5.1-.7-.1-.3-.5-.6-1.1-.9-.8-.4-1.3-.8-1.6-1.2-.3-.5-.3-1.1-.1-1.6.3-.7 1-1.2 1.8-1.4.6-.1 1.2 0 1.8.2l-.5 1.1c-.4-.2-.8-.3-1.2-.2-.4.1-.7.3-.8.6-.1.2 0 .5.1.7.1.3.5.5 1 .8.8.4 1.4.8 1.7 1.3.3.6.3 1.3 0 1.8-.4.9-1.3 1.4-2.2 1.6z" />
        </svg>
      );

    case 'health':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#FF2D55] select-none">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );

    case 'gdocs':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 select-none">
          <path fill="#4285F4" d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6z" />
          <path fill="#A1C2FA" d="M14 2v6h6z" />
          <path fill="#FFFFFF" d="M8 12h8v1.5H8zm0 3h8v1.5H8zm0-6h4v1.5H8z" />
        </svg>
      );

    case 'tumblr':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white select-none">
          <path d="M14.5 19.5c-2.8 0-4.2-1.5-4.2-4.1V10h-2V7.7c2-.6 2.8-2.3 3-4.2h2.2v3.7h3v2.8h-3v5.2c0 1.2.6 1.8 1.8 1.8h1.2v2.5h-2z" />
        </svg>
      );

    case 'peloton':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white select-none">
          <path d="M14.5 5.5h-5.2c-2.4 0-4.3 1.9-4.3 4.3 0 2.4 1.9 4.3 4.3 4.3h1.8v5.4h3.4V5.5zm-3.4 5.8h-1.8c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5h1.8v3z" />
        </svg>
      );

    case 'linear':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-white fill-none stroke-[2.2] select-none stroke-linecap-round">
          <path d="M4 18L18 4M8 20L20 8M3 13L13 3" />
        </svg>
      );

    case 'safari':
      return (
        <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-[#181F2F] fill-none stroke-[1.8] select-none">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 3 4 6 4 9s-1.5 6-4 9c-2.5-3-4-6-4-9s1.5-6 4-9z" />
        </svg>
      );

    case 'calendar':
      return (
        <div className="w-full h-full flex flex-col items-center justify-between py-1 select-none">
          <span className="text-[7.5px] font-mono font-bold text-rose-500 uppercase tracking-wider">
            OCT
          </span>
          <span className="font-heading font-bold text-lg text-[#1D8CF8] leading-none -mt-0.5">
            31
          </span>
          <span className="text-[6.5px] font-mono text-neutral-400 uppercase">SAT</span>
        </div>
      );

    case 'substack':
      return (
        <div className="flex flex-col gap-1 items-center justify-center w-6 select-none">
          <div className="w-5 h-1 bg-white rounded-xs" />
          <div className="w-5 h-1 bg-white rounded-xs" />
          <div className="w-5 h-2.5 bg-white rounded-xs" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
        </div>
      );

    case 'robinhood':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#121214] select-none">
          <path d="M12.5 4.5l-6 10.5h4.5l-3 4.5 8-8.5h-4.5l3.5-6.5z" />
        </svg>
      );

    case 'slack':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-[#38BDF8] fill-none stroke-[2] select-none stroke-linecap-round">
          <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14" />
        </svg>
      );

    default:
      return (
        <div className="w-4 h-4 rounded-full bg-black/20" />
      );
  }
}

export default function ConnectsToAppsSection() {
  const [selectedApp, setSelectedApp] = useState(APP_GRID[1][3]); // Default to Gmail

  return (
    <section
      id="integrations"
      className="w-full bg-[#F7F7F5] text-[#181F2F] py-24 sm:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-black/[0.06] select-none"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* =================================================================
              Left Column: Clean Display Headline & Copy Aligned with Muse light mode
             ================================================================= */}
          <div className="lg:col-span-5 space-y-6">
            {/* Display H2 Headline */}
            <InViewTitle
              as="h2"
              variant="line"
              text="Connects to your apps and builds its own tools"
              lines={['Connects to your apps', 'and builds its own tools']}
              className="font-heading font-medium text-3xl sm:text-4xl md:text-5xl text-[#181F2F] tracking-tight leading-[1.12]"
            />

            {/* Body Copy matching screenshot */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-base text-neutral-600 leading-relaxed max-w-md"
            >
              Connect the apps you use daily, like email, calendar, and Instagram. You decide what your agent can see and what it can do. If a task needs a tool that doesn’t exist, your agent builds it for you.
            </motion.p>

            {/* Subtle Active Tool Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportConfig}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.08] shadow-xs text-xs font-mono"
            >
              <Terminal className="w-3.5 h-3.5 text-[#873FFF]" />
              <span className="text-neutral-500">Active Connector:</span>
              <span className="font-semibold text-[#181F2F]">{selectedApp?.name}</span>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
                <Check className="w-3 h-3 stroke-[2.5]" />
                Ready
              </span>
            </motion.div>
          </div>

          {/* =================================================================
              Right Column: 6x6 App Grid Floating on Light Background
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportConfig}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex items-center justify-center relative py-4"
          >
            {/* The 6x6 Matrix Container without dark enclosure */}
            <div className="relative grid grid-cols-6 gap-3 sm:gap-4 md:gap-5 p-2 sm:p-4">
              {APP_GRID.map((row, rIdx) =>
                row.map((app, cIdx) => {
                  const isSharp = app.sharp === true;
                  const isSelected = selectedApp?.id === app.id;

                  return (
                    <motion.div
                      key={`${rIdx}-${cIdx}-${app.id}`}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={viewportConfig}
                      transition={{
                        delay: (rIdx * 6 + cIdx) * 0.015,
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-center justify-center relative"
                    >
                      {isSharp ? (
                        /* Sharp Interactive Squircle */
                        <motion.button
                          type="button"
                          onClick={() => setSelectedApp(app)}
                          whileHover={{ scale: 1.08, y: -2 }}
                          whileTap={{ scale: 0.94 }}
                          transition={snappySpring}
                          className={`relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-[18px] sm:rounded-[20px] flex items-center justify-center cursor-pointer shadow-[0_4px_14px_rgba(0,0,0,0.06),0_1px_3px_rgba(0,0,0,0.04)] border border-black/[0.04] ${app.bg} ${
                            isSelected
                              ? 'ring-2 ring-[#873FFF] ring-offset-2 ring-offset-[#F7F7F5]'
                              : ''
                          }`}
                          aria-label={`Select ${app.name}`}
                          title={`${app.name} (${app.role})`}
                        >
                          <AppGlyph type={app.type} />
                        </motion.button>
                      ) : (
                        /* Outer Ambient Depth-of-Field Blurred Squircle */
                        <div
                          className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-[18px] sm:rounded-[20px] flex items-center justify-center shadow-xs border border-black/[0.02] ${app.bg} pointer-events-none select-none`}
                          style={{
                            filter: 'blur(8px)',
                            opacity: 0.45,
                            transform: 'translateZ(0)',
                          }}
                          aria-hidden="true"
                        >
                          <AppGlyph type={app.type} />
                        </div>
                      )}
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
