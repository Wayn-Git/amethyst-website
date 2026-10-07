import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  X,
  ExternalLink,
} from 'lucide-react';
import SkyGradient from './SkyGradient';
import {
  OrganicCard,
  OrganicCardBody,
  OrganicCardBand,
  OrganicCardFooter,
  OrganicCardFooterLabel,
  OrganicCardFooterIcon,
} from './ui/OrganicCard';
import { OrganicButton } from './ui/OrganicButton';
import { TextReveal, WordReveal } from './ui/TextReveal';
import { PartnerLogo, PartnerVisual } from './InvestorVisuals';


// Leadership Team data with authentic photos
const leadershipTeam = [
  {
    id: 'bilal',
    name: 'Bilal Rukundi',
    role: 'FOUNDER & CORE ENGINEERING · STUDENT',
    image: '/team/bilal_rukundi.png',
    objectPosition: 'center 20%',
    buttonTheme: 'lime',
    shortBio:
      'Bilal started Amethyst and built the parts it runs on — the vault, the agent loop, the permission gate, and the interface you actually use.',
    bioParagraphs: [
      'Bilal is a student who started Amethyst because he wanted one place for his own notes, links and files that an agent could genuinely work with — and that stayed on his machine.',
      'He built the core of it: the markdown vault and its semantic and keyword search, the Director loop that reasons through a request and picks the tools for it, and the permission gate that keeps reads, writes and shell commands on separate explicit approvals.',
      'He also owns the surface people judge the project by — the views, the motion, and the install path, so that cloning the repository and running it takes minutes rather than an afternoon.',
    ],
    linkedin: "https://www.linkedin.com/in/bilal-rukundi/",
  },
  {
    id: 'kunal',
    name: 'Kunal Bagate',
    role: 'QUALITY & RELIABILITY',
    image: '/team/kunal_bagate.png',
    objectPosition: 'center 5%',
    buttonTheme: 'dark',
    shortBio:
      'Kunal reproduces the thing that broke, files it properly, and checks the fix instead of assuming it worked.',
    bioParagraphs: [
      'Kunal handles testing and bug fixing across Amethyst. When something behaves badly, he turns it into a repeatable case: the exact steps, the state it needs, and what should have happened instead.',
      'That habit is what makes a fix count. He verifies the change against the original repro, checks the paths next to it that share the same assumption, and keeps the regression suite honest so the same bug does not come back wearing a new face.',
      'It is the least glamorous layer of the project and one of the most load-bearing — a personal AI you cannot trust to behave the same way twice is not worth running.',
    ],
    linkedin: "https://www.linkedin.com/in/kunal-bagate/",
  },
  {
    id: 'mohanish',
    name: 'Mohanish Kumar',
    role: 'DOCUMENTATION',
    image: '/team/mohanish_kumar.png',
    objectPosition: 'center 12%',
    buttonTheme: 'dark',
    shortBio:
      'Mohanish writes the guides that turn “clone and run” into something a stranger can follow without asking anyone.',
    bioParagraphs: [
      "Mohanish owns Amethyst's documentation — the quickstart, the architecture notes, and the explanations that sit between them.",
      "He writes from the reader's side: if a step only works for someone who already knows what the author meant, it is not finished. That means real commands, real output, and honest notes about what a feature does and does not do yet.",
      "On an open-source project the documentation is the front door. Most people who clone the repository never open an issue — they either get running from the README or they quietly leave."
    ],
    linkedin: "https://www.linkedin.com/in/mohanish-kumar-4b9622372/",
  },
  {
    id: 'vedant',
    name: 'Vedant Palai',
    role: 'REPOSITORY & RELEASES',
    image: null,
    objectPosition: 'center top',
    buttonTheme: 'dark',
    shortBio:
      'Vedant keeps the repository healthy — pull requests reviewed and landed, issues triaged and reported, and a changelog that says what changed and why.',
    bioParagraphs: [
      'Vedant looks after the GitHub side of Amethyst: reviewing pull requests, triaging issues, and reporting problems clearly enough that they can be acted on rather than argued about.',
      'He is the reason contribution stays possible as the project grows. A contribution that is never answered is a contributor lost, so his work is mostly about keeping the queue legible — what is open, what is blocked, and what is actually fixed.',
      'It also keeps the project honest with itself. A changelog and a clean issue trail are the only history an open-source project has, and they are what a stranger reads before deciding to trust the code.',
    ],
    linkedin: "https://www.linkedin.com/in/vedant-palai-4307b5377/",
  },
];


// Scientific & Technical Advisory Board (Matching IntegratedBio Image 2)
const advisoryBoard = [
  {
    id: 'salko',
    name: 'Salko Hajrić',
    role: 'FULL-STACK DEVELOPER',
    image: '/team/salko.png',
    objectPosition: 'center top',
    affiliation: 'DCCS IT Business Solutions',
    bio: 'Full-stack developer based in Tuzla, Bosnia and Herzegovina, with a background in web development and electrical engineering studies.',
    bioParagraphs: [
      'Salko is a full-stack developer at DCCS IT Business Solutions. His work spans the frontend and backend of web applications.',
      'His profile lists experience with JavaScript, Node.js, React, Next.js, NestJS, and SQL and NoSQL databases, alongside electrical engineering studies at the University of Tuzla.',
    ],
    linkedin: 'https://www.linkedin.com/in/salko-hajri%C4%87-3487101a6/',
  },
  {
    id: 'Mayur',
    name: 'Mayur Gund',
    role: 'CLOUD & SOFTWARE DEVELOPMENT',
    image: '/team/mayur_gund.png',
    objectPosition: 'center 12%',
    affiliation: '',
    bio: 'Technology practitioner based in Pune with interests in cloud computing, web development, and practical applications of artificial intelligence.',
    bioParagraphs: [
      'Mayur explores cloud technologies and software development, sharing perspectives on infrastructure resilience, cloud independence, and the evolving role of AI in development.',
      'His profile lists coursework and certifications in JavaScript, full-stack web development, generative AI, large language models, responsible AI, and AI/ML for geodata analysis.',
    ],
    linkedin: 'https://www.linkedin.com/in/mayurgund99/',
  },
  {
    id: 'vikramsinh',
    name: 'Vikramsinh Saste',
    role: 'HEAD OF AI/ML DEPARTMENT & AI EDUCATOR',
    image: '/team/vikramsinh.png',
    objectPosition: 'center top',
    affiliation: 'RIT Polytechnic, Lohagaon, Pune',
    bio: 'Electrical engineer turned AI educator, leading the AI/ML department at RIT Polytechnic and supporting practical, responsible AI learning.',
    bioParagraphs: [
      'Vikramsinh heads the AI/ML department at RIT Polytechnic in Lohagaon, Pune. His work connects engineering education with the practical application of artificial intelligence.',
      'Through workshops, mentorship, and public speaking, he supports students and educators in developing AI skills, with an emphasis on real-world problem solving and ethical development.',
      'He is also the founder of the Association of AI Educators, extending his focus on AI education and community building.',
    ],
    linkedin: 'https://www.linkedin.com/in/vikramsinhsaste/',
  },


  // {
  //   id: 'uri',
  //   name: 'Uri Alon, PhD',
  //   role: 'PROFESSOR AT THE WEIZMANN INSTITUTE OF SCIENCE',
  //   image: '/team/uri.jpg',
  //   affiliation: 'Weizmann Institute of Science',
  //   bio: 'Pioneer in systems biology and network motifs. Author of An Introduction to Systems Biology and recipient of the Michael Bruno Memorial Award.',
  //   bioParagraphs: [
  //     'Uri Alon discovered basic network motifs—the recurring regulatory circuits that govern information processing in complex living networks.',
  //     'He is a professor at the Weizmann Institute of Science, author of the landmark text An Introduction to Systems Biology, and a member of EMBO and the Israel Academy of Sciences.',
  //     'Uri advises Amethyst on topological agent networks, cyclic graph resilience, and modular self-stabilizing orchestration protocols.',
  //   ],
  //   linkedin: 'https://linkedin.com',
  // },
  // {
  //   id: 'tony',
  //   name: 'Yuhuai (Tony) Wu, PhD',
  //   role: 'CO-FOUNDER OF XAI',
  //   image: '/team/tony.jpg',
  //   affiliation: 'xAI Co-Founder',
  //   bio: 'Co-founder of xAI together with Elon Musk. Led pre- and post-training of Grok, AI expert reasoning, and co-created Minerva and AlphaGeometry.',
  //   bioParagraphs: [
  //     'Tony Wu co-founded xAI together with Elon Musk, leading pre- and post-training for Grok and directing frontier research in autonomous mathematical reasoning.',
  //     'During his research at Google Research and Stanford, he co-invented AlphaGeometry and Minerva, models capable of solving Olympiad-level mathematical and geometric problems.',
  //     'Tony advises Amethyst on localized inference kernel optimization, test-time compute scaling, and deterministic reasoning trees.',
  //   ],
  //   linkedin: 'https://linkedin.com',
  // },
];

// 8 Core Technical & Design Inspirations (Matching Screenshot 2 / IntegratedBio 4x2 grid)
const inspirations = [
  {
    id: 'integrated-bio',
    name: 'Integrated Bio',
    badge: 'DESIGN & GEOMETRY',
    category: 'COMPUTATIONAL BIOLOGY · SQUIRCLE ARCHITECTURE',
    description:
      'Integrated Biosciences pioneered computational biology with generative AI. Their precision visual engineering, concentric geometry, and squircle aperture physics served as our direct design inspiration.',
    website: 'https://integratedbio.com',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    badge: 'REASONING KERNEL',
    category: 'FRONTIER INTELLIGENCE & REASONING',
    description:
      'Frontier model intelligence and reasoning capabilities interface directly with Amethyst’s local-first streaming kernel for multi-step agent execution.',
    website: 'https://openai.com',
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    badge: 'SAFETY FRAMEWORK',
    category: 'CONSTITUTIONAL AI & EXTENDED REASONING',
    description:
      'Constitutional AI principles and verifiable guardrail protocols empower Amethyst’s private memory engine with deterministic self-verification.',
    website: 'https://anthropic.com',
  },
  {
    id: 'apple',
    name: 'Apple Intelligence',
    badge: 'ARCHITECTURAL PATTERN',
    category: 'ON-DEVICE NEURAL SILICON & PRIVACY',
    description:
      'Silicon-level cryptographic isolation and on-device neural processing inspire Amethyst’s zero-leak architecture, running models with near-zero latency.',
    website: 'https://apple.com',
  },
  {
    id: 'deepmind',
    name: 'Google DeepMind',
    badge: 'NEURAL SYNTHESIS',
    category: 'AUTONOMOUS REASONING & STRUCTURED SEARCH',
    description:
      'AlphaFold and Gemini research into structured search spaces and latent space planning guide Amethyst’s autonomous multi-agent task planning.',
    website: 'https://deepmind.google',
  },
  {
    id: 'linux',
    name: 'Linux Kernel',
    badge: 'SYSTEMS ARCHITECTURE',
    category: 'POSIX STANDARDS & IPC FABRIC',
    description:
      'Decades of UNIX philosophy and deterministic process scheduling inspire Amethyst’s sub-millisecond IPC bus and sandboxed agent process isolation.',
    website: 'https://kernel.org',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    badge: 'MODEL ECOSYSTEM',
    category: 'OPEN WEIGHTS & EDGE QUANTIZATION',
    description:
      'Open-source machine learning weights, quantization toolchains, and community model standards power Amethyst’s plug-and-play local model execution.',
    website: 'https://huggingface.co',
  },
  {
    id: 'mit',
    name: 'MIT CSAIL',
    badge: 'FOUNDATIONAL RESEARCH',
    category: 'DISTRIBUTED SYSTEMS & VERIFICATION',
    description:
      'Foundational research in distributed memory consistency, program synthesis, and provable algorithmic bounds guide Amethyst’s private knowledge graphs.',
    website: 'https://csail.mit.edu',
  },
];

function LinkedInIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 1 0 0-3.28 1.64 1.64 0 0 0 0 3.28m1.4 9.74V9.77H5.06v8.73h2.8z" />
    </svg>
  );
}

// Portrait component with photo image and fallback
function PersonPortrait({
  image,
  name,
  className = 'w-full h-full',
  objectPosition = 'center top',
}) {
  const [imageError, setImageError] = useState(false);

  if (image && !imageError) {
    return (
      <img
        src={image}
        alt={name}
        onError={() => setImageError(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover select-none ${className}`}
      />
    );
  }

  return (
    <div className={`w-full h-full flex items-center justify-center bg-[#E5E9E7] text-[#181F2F] ${className}`}>
      <span className="font-heading font-semibold text-lg uppercase tracking-wider">
        {name?.slice(0, 2)}
      </span>
    </div>
  );
}

export default function MeetTheTeam({ onBackHome }) {
  const [selectedTeammate, setSelectedTeammate] = useState(null);
  const [activeInspirationIndex, setActiveInspirationIndex] = useState(0);
  const [inspirationDirection, setInspirationDirection] = useState(1);
  const [hoveredInspirationId, setHoveredInspirationId] = useState(null);
  const [hoveredAdvisorId, setHoveredAdvisorId] = useState('jim');

  const activeInspiration = inspirations[activeInspirationIndex] || inspirations[0];

  const handleSelectInspiration = (index) => {
    if (index === activeInspirationIndex) return;
    setInspirationDirection(index > activeInspirationIndex ? 1 : -1);
    setActiveInspirationIndex(index);
  };

  const handleScrollToWhatWeDo = () => {
    document.getElementById('what-we-do-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-[#F7F7F5] min-h-screen text-[#181F2F] font-body selection:bg-[#873FFF] selection:text-white pb-0">
      {/* =========================================================================
          1. HEADER & HERO CANVAS (Spacious IntegratedBio Layout & Color Curtain TextReveal)
          ========================================================================= */}
      <section className="w-full pt-32 sm:pt-40 md:pt-44 pb-14 sm:pb-20">
        <div className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Top Framing border lines with square notch styling */}
          <div className="w-full border-t border-black/[0.08] pt-6 sm:pt-8 mb-8 sm:mb-12 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#D5F278] shrink-0" />
              <span className="font-mono text-xs uppercase tracking-wider text-[#181F2F]/60">
                AMETHYST TEAM & ADVISORY
              </span>
            </div>
            <span className="text-xs font-mono text-[#181F2F]/40 tracking-wider">SERIES A · 2026</span>
          </div>

          {/* Display Typography: "About Amethyst OS" with Solid Color Curtain Block WordReveal */}
          <div className="pb-8 sm:pb-12">
            <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-normal tracking-[-0.035em] leading-[1.02]">
              <WordReveal overlayColor="#181F2F" delay={0.15} duration={0.85}>
                <span className="text-[#181F2F]">About</span>
              </WordReveal>
              <WordReveal overlayColor="#C9CBBE" delay={0.3} duration={0.85}>
                <span className="text-[#181F2F]">Amethyst</span>
              </WordReveal>
              <WordReveal overlayColor="#C9CBBE" delay={0.45} duration={0.85}>
                <span className="text-[#873FFF] font-light">OS</span>
              </WordReveal>
            </h1>
          </div>

          {/* Hairline Divider & Subhead matching Screenshot 5 */}
          <div className="w-full border-t border-black/[0.08] my-8 sm:my-10" />

          <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 mb-8 sm:mb-10">
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={handleScrollToWhatWeDo}
              aria-label="Scroll to What We Do"
              className="w-11 h-11 rounded-xl bg-[#1C262B] text-white flex items-center justify-center hover:bg-[#873FFF] transition-all duration-300 cursor-pointer shadow-sm shrink-0"
            >
              <ArrowDown className="w-4 h-4" />
            </motion.button>

            <TextReveal
              text="At Amethyst, we're engineering the personal AI operating system — uniting frontier neural models, deterministic kernels, and ambient human experience."
              as="p"
              overlayColor="#181F2F"
              accentOverlayColor="#C9CBBE"
              accentIndices={[4, 5, 6, 7]}
              delay={0.25}
              stagger={0.06}
              duration={0.8}
              className="font-body text-base sm:text-lg text-[#181F2F]/75 max-w-xl leading-relaxed text-left sm:text-right"
            />
          </div>

          {/* Hero Stage Banner matching Hero page 20px radius and expanded monumental scale */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              clipPath: 'inset(0% 0% 0% 0% round 20px)',
              WebkitClipPath: 'inset(0% 0% 0% 0% round 20px)',
            }}
            className="w-full h-[600px] sm:h-[720px] md:h-[840px] lg:h-[920px] xl:h-[980px] rounded-[20px] overflow-hidden border border-black/[0.08] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.12)] relative [isolation:isolate] [transform:translateZ(0)] bg-[#0E131F]"
          >
            <video
              src="/background/Night sky (1).mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover object-center select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none" />

            <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 z-10 hidden sm:flex items-center gap-2.5 px-4 py-2 rounded-xl bg-black/45 backdrop-blur-md border border-white/20 text-white text-xs font-mono">
              <span className="w-2 h-2 rounded-[2px] bg-[#D5F278] shadow-[0_0_8px_#D5F278] animate-pulse" />
              <span>Knowledge Base - On Your Machine</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          2. WHAT WE DO / MISSION STATEMENT (EXACT MATCH TO REFERENCE IMAGE 4)
          Solid Color Blocks Sequential Unmasking Animation & 100% Horizontal Space Utilization
          ========================================================================= */}
      <section id="what-we-do-section" className="w-full py-20 sm:py-28 lg:py-36 border-t border-black/[0.08]">
        <div className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Pill Eyebrow Badge matching Image 4 */}
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.06] text-[#181F2F] text-xs font-mono uppercase tracking-wider shadow-2xs">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#A7E26E] shrink-0" />
                <span>WHAT WE DO</span>
              </div>
            </div>

            {/* Right Column: Giant Mission Statement spanning full available width */}
            <div className="lg:col-span-9">
              <TextReveal
                text="At Amethyst, we build software where your information stays on your machine and an agent can actually do something with it — searchable, inspectable, and never locked behind someone else's server."
                as="h2"
                overlayColor="#181F2F"
                accentOverlayColor="#C9CBBE"
                accentIndices={[25, 26, 27, 28, 29, 30]}
                delay={0.15}
                stagger={0.06}
                duration={0.8}
                className="font-heading text-2xl sm:text-4xl md:text-5xl lg:text-[46px] font-normal text-[#181F2F] leading-[1.14] tracking-tight w-full mb-12 sm:mb-16"
              />

              {/* Two-Column Editorial Copy & Connected Pill Button */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start pt-8 border-t border-black/[0.08]">
                <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 font-body text-sm sm:text-base text-[#181F2F]/70 leading-relaxed">
                  <p>
                    Amethyst is a personal knowledge base that runs on your own machine. Your notes, links, files and conversations live in one place you can read, edit and back up — and one agent works from that same place, using your tools and asking before it touches anything it shouldn't.
                  </p>
                  <p>
                    We build it in the open so anyone can see exactly where their information goes. No hosted account, no upload, no vendor deciding what your memory is worth. If it works for you, you keep it. If it doesn't, you walk away with your files.
                  </p>
                </div>

                <div className="md:col-span-4 flex items-start md:justify-end">
                  <OrganicButton
                    href="https://github.com/Wayn-Git/Amethyst"
                    label="WORK WITH US"
                    variantColor="integrated"
                    size="md"
                    icon={
                      <ArrowRight className="organic-icon stroke-[2.2] transition-transform duration-200 group-hover/organic:translate-x-1" />
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. LEADERSHIP TEAM GRID (Framed Hairline Arch + Cult UI OrganicCard)
          ========================================================================= */}
      <section id="leadership-section" className="w-full py-20 sm:py-28 lg:py-36 border-t border-black/[0.08]">
        <div className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Mission copy with Slow TextReveal */}
            <div className="lg:col-span-4 lg:sticky lg:top-36">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.06] text-[#181F2F] text-xs font-mono uppercase tracking-wider shadow-2xs mb-6">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#A7E26E] shrink-0" />
                <span>Who builds this</span>
              </div>

              <TextReveal
                text="The four of us divide the system the way it's built: knowledge base and library, agent and tooling, interface and motion, backend and integrations. Each of us owns that layer from schema to screen."
                as="h2"
                overlayColor="#181F2F"
                accentOverlayColor="#C9CBBE"
                accentIndices={[13, 14, 15]}
                delay={0.15}
                stagger={0.06}
                duration={0.8}
                className="font-heading font-medium text-2xl sm:text-3xl lg:text-[2.2rem] text-[#181F2F] leading-[1.2] tracking-tight mb-6"
              />

              <p className="font-body text-sm sm:text-[15px] text-[#181F2F]/65 leading-relaxed">
                Built in the open, end to end. Every line runs on your machine, and the source is there for you to read.
              </p>
            </div>

            {/* Right Column: 4 Teammates with Cult UI OrganicCard */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {leadershipTeam.map((member, idx) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.9, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <OrganicCard
                    backgroundColor="#FFFFFF"
                    onClick={() => setSelectedTeammate(member)}
                    className="h-full border border-black/[0.08] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.1)] transition-all duration-500"
                  >
                    <OrganicCardBody>
                      <div>
                        <div className="w-full aspect-[4/3] rounded-[18px] overflow-hidden relative border border-black/5 bg-[#E5E9E7] mb-5">
                          <div className="w-full h-full transition-transform duration-700 ease-out group-hover/organic-card:scale-105">
                            <PersonPortrait
                              image={member.image}
                              name={member.name}
                              objectPosition={member.objectPosition || 'center top'}
                            />
                          </div>

                          <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="absolute bottom-3.5 right-3.5 z-10 w-8 h-8 rounded-lg bg-[#181F2F]/85 text-white flex items-center justify-center hover:bg-[#873FFF] transition-colors shadow-sm"
                            title={`${member.name} LinkedIn`}
                          >
                            <LinkedInIcon className="w-4 h-4" />
                          </a>
                        </div>

                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#181F2F]/55 mb-1.5">
                          {member.role}
                        </p>
                        <h3 className="font-heading font-semibold text-xl sm:text-[22px] tracking-tight text-[#181F2F] group-hover/organic-card:text-[#873FFF] transition-colors duration-300">
                          {member.name}
                        </h3>
                        <p className="font-body text-xs sm:text-[14px] text-[#181F2F]/65 leading-relaxed mt-2.5 line-clamp-3">
                          {member.shortBio}
                        </p>
                      </div>
                    </OrganicCardBody>

                    <OrganicCardBand />

                    <OrganicCardFooter>
                      <OrganicCardFooterLabel>View Profile</OrganicCardFooterLabel>
                      <OrganicCardFooterIcon buttonTheme={member.buttonTheme} />
                    </OrganicCardFooter>
                  </OrganicCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* =========================================================================
          4. SCIENTIFIC ADVISORY BOARD (EXACT MATCH TO REFERENCE IMAGE 3)
          100% Full-Bleed Edge-to-Edge Rows + Continuous Sliding Hover Highlight + Shifting Arrow Button
          ========================================================================= */}
      <section className="w-full py-20 sm:py-28 lg:py-36 border-t border-black/[0.08]">
        {/* Section Title Container */}
        <div className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12 mb-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.06] text-[#181F2F] text-xs font-mono uppercase tracking-wider shadow-2xs">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#A7E26E] shrink-0" />
            <span>supporters and leading</span>
          </div>
          <span className="font-mono text-xs text-[#181F2F]/40 tracking-wider">3 FELLOWS</span>
        </div>

        {/* 100% Edge-to-Edge Full-Bleed Table matching Screenshot 3 */}
        <div className="w-full border-t border-b border-black/[0.08] divide-y divide-black/[0.08] relative">
          {advisoryBoard.map((advisor) => {
            const isHovered = hoveredAdvisorId === advisor.id;
            return (
              <div
                key={advisor.id}
                onMouseEnter={() => setHoveredAdvisorId(advisor.id)}
                onClick={() => setSelectedTeammate(advisor)}
                className="w-full relative cursor-pointer select-none group/advisor transition-colors duration-150"
              >
                {/* Continuous Sliding Background Highlight spanning 100% full viewport width */}
                {isHovered && (
                  <motion.div
                    layoutId="sab-hover-highlight"
                    className="absolute inset-0 bg-[#222F30] z-0"
                    transition={{ type: 'spring', stiffness: 450, damping: 40 }}
                  />
                )}

                {/* Inner Content Grid aligned to 1524px container */}
                <div className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-7 flex items-center justify-between gap-6 relative z-10">
                  {/* Left: Avatar Thumbnail + Name */}
                  <div className="flex items-center gap-5 sm:gap-6 shrink-0 md:w-1/3">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] overflow-hidden bg-neutral-200 shrink-0 border border-black/10 shadow-xs">
                      <PersonPortrait
                        image={advisor.image}
                        name={advisor.name}
                        objectPosition={advisor.objectPosition || 'center top'}
                      />
                    </div>
                    <div>
                      <span
                        className={`font-heading font-semibold text-lg sm:text-[21px] tracking-tight block transition-colors duration-200 ${isHovered ? 'text-white' : 'text-[#181F2F]'
                          }`}
                      >
                        {advisor.name}
                      </span>
                      <span
                        className={`text-xs font-mono transition-colors duration-200 block md:hidden mt-0.5 ${isHovered ? 'text-[#D5F278]' : 'text-neutral-500'
                          }`}
                      >
                        {advisor.affiliation}
                      </span>
                    </div>
                  </div>

                  {/* Center: Monospace Role Tracking */}
                  <div className="flex-1 text-left hidden md:block px-6">
                    <span
                      className={`font-mono text-xs uppercase tracking-wider transition-colors duration-200 ${isHovered ? 'text-neutral-300' : 'text-neutral-500'
                        }`}
                    >
                      {advisor.role}
                    </span>
                  </div>

                  {/* Right: Squircle Arrow CTA Button with Persistent Hover Shift */}
                  <div>
                    <motion.div
                      animate={{
                        scale: isHovered ? 1.05 : 1,
                        x: isHovered ? 4 : 0,
                      }}
                      transition={{ duration: 0.2 }}
                      className="w-11 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-colors duration-200 bg-[#D5F278] text-[#181F2F]"
                    >
                      <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                    </motion.div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          5. OUR INSPIRATIONS (EXACT MATCH TO REFERENCE IMAGE 2)
          100% Full-Bleed Dark Spruce (#222F30) Section + White Featured Card + 4-Column Grid
          ========================================================================= */}
      <section className="w-full bg-[#1C2627] text-white rounded-t-[32px] sm:rounded-t-[48px] md:rounded-t-[56px] rounded-b-[32px] sm:rounded-b-[48px] md:rounded-b-[56px] py-18 sm:py-24 lg:py-28 relative overflow-hidden my-12 sm:my-18 shadow-2xl">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/10 text-white text-xs font-mono uppercase tracking-wider backdrop-blur-md mb-8">
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[#D5F278] shrink-0" />
            <span>OUR INSPIRATIONS</span>
          </div>

          <div className="w-full border-t border-white/10 mb-8 sm:mb-12" />

          {/* TOP INTERACTIVE FEATURED CARD with Deep Spring Physics & Depth Parallax */}
          <div className="relative min-h-[320px] sm:min-h-[280px] overflow-hidden rounded-[24px] sm:rounded-[36px]">
            <AnimatePresence mode="wait" custom={inspirationDirection}>
              <motion.div
                key={activeInspiration.id}
                custom={inspirationDirection}
                variants={{
                  enter: (dir) => ({
                    x: dir > 0 ? 50 : -50,
                    opacity: 0,
                    scale: 0.98,
                    filter: 'blur(4px)',
                  }),
                  center: {
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    filter: 'blur(0px)',
                  },
                  exit: (dir) => ({
                    x: dir > 0 ? -50 : 50,
                    opacity: 0,
                    scale: 0.98,
                    filter: 'blur(4px)',
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 30,
                }}
                className="bg-white text-[#181F2F] rounded-[24px] sm:rounded-[36px] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row items-stretch justify-between gap-10 shadow-2xl"
              >
                {/* Left / Center Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#873FFF] font-semibold">
                        {activeInspiration.badge}
                      </span>
                      <span className="text-black/20">·</span>
                      <span className="font-mono text-xs uppercase tracking-wider text-[#181F2F]/45">
                        {activeInspiration.category}
                      </span>
                    </div>

                    <h3 className="font-heading font-medium text-3xl sm:text-4xl lg:text-[44px] tracking-tight text-[#181F2F] leading-tight">
                      {activeInspiration.name}
                    </h3>

                    <p className="font-body text-[#181F2F]/75 text-base sm:text-lg max-w-xl leading-relaxed mt-4">
                      {activeInspiration.description}
                    </p>
                  </div>

                  {/* Visit Website CTA with Cult UI OrganicButton */}
                  <div className="mt-8 flex items-center">
                    <OrganicButton
                      href={activeInspiration.website}
                      label="VISIT WEBSITE"
                      variantColor="lime"
                      size="sm"
                      icon={
                        <ArrowRight className="organic-icon stroke-[2.2] transition-transform duration-200 group-hover/organic:translate-x-1" />
                      }
                    />
                  </div>
                </div>

                {/* Right Abstract Benchmark Graphic Block (Bespoke per inspiration, matching Image 2) */}
                <div className="w-full lg:w-84 h-48 sm:h-56 bg-[#182324] rounded-[22px] p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden border border-white/10 shadow-inner shrink-0 self-center">
                  <PartnerVisual partnerId={activeInspiration.id} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* BOTTOM WIDE GRID OF 4 INSPIRATIONS WITH AUTHENTIC SVG LOGOS & ANIMATED CORNER BRACKETS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-10 sm:mt-12">
            {inspirations.map((item, index) => {
              const isActive = index === activeInspirationIndex;
              const isHovered = hoveredInspirationId === item.id;
              return (
                <motion.div
                  key={item.id}
                  onClick={() => handleSelectInspiration(index)}
                  onMouseEnter={() => {
                    setHoveredInspirationId(item.id);
                    handleSelectInspiration(index);
                  }}
                  onMouseLeave={() => setHoveredInspirationId(null)}
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative p-6 sm:p-8 rounded-2xl cursor-pointer transition-all duration-300 flex flex-col items-center justify-center text-center select-none min-h-[135px] sm:min-h-[150px] group/item ${isActive
                    ? 'bg-white/[0.09] shadow-xl'
                    : 'hover:bg-white/[0.04]'
                    }`}
                >
                  {/* Animated Layout Active Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="inspiration-active-tile"
                      className="absolute inset-0 rounded-2xl ring-1 ring-white/20 bg-white/[0.05]"
                      transition={{ type: 'spring', stiffness: 420, damping: 35 }}
                    />
                  )}

                  {/* Technical Corner Brackets that expand on hover/active */}
                  <motion.span
                    animate={{
                      width: isActive || isHovered ? 16 : 9,
                      height: isActive || isHovered ? 16 : 9,
                      borderColor: isActive
                        ? '#D5F278'
                        : isHovered
                          ? '#FFFFFF'
                          : 'rgba(255,255,255,0.22)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute top-3 left-3 border-t border-l"
                  />
                  <motion.span
                    animate={{
                      width: isActive || isHovered ? 16 : 9,
                      height: isActive || isHovered ? 16 : 9,
                      borderColor: isActive
                        ? '#D5F278'
                        : isHovered
                          ? '#FFFFFF'
                          : 'rgba(255,255,255,0.22)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute top-3 right-3 border-t border-r"
                  />
                  <motion.span
                    animate={{
                      width: isActive || isHovered ? 16 : 9,
                      height: isActive || isHovered ? 16 : 9,
                      borderColor: isActive
                        ? '#D5F278'
                        : isHovered
                          ? '#FFFFFF'
                          : 'rgba(255,255,255,0.22)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute bottom-3 left-3 border-b border-l"
                  />
                  <motion.span
                    animate={{
                      width: isActive || isHovered ? 16 : 9,
                      height: isActive || isHovered ? 16 : 9,
                      borderColor: isActive
                        ? '#D5F278'
                        : isHovered
                          ? '#FFFFFF'
                          : 'rgba(255,255,255,0.22)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute bottom-3 right-3 border-b border-r"
                  />

                  {/* Authentic Vector SVG Inspiration Logo */}
                  <div className="relative z-10 w-full flex items-center justify-center">
                    <PartnerLogo
                      partnerId={item.id}
                      className={`transition-all duration-300 ${isActive
                        ? 'text-white scale-105'
                        : 'text-white/60 group-hover/item:text-white group-hover/item:scale-105'
                        }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. HERO FOOTER (EXACT MATCH TO REFERENCE IMAGE 1)
          Exact Ribbon Artwork Background + Rounded Top Inset + Header Capsule + Colossal Typography
          ========================================================================= */}
      <footer
        style={{
          clipPath: 'inset(0% 0% 0% 0% round 36px 36px 0px 0px)',
          WebkitClipPath: 'inset(0% 0% 0% 0% round 36px 36px 0px 0px)',
        }}
        className="relative w-full bg-[#0E131F] text-white pt-16 sm:pt-24 pb-12 overflow-hidden border-t border-black/25 rounded-t-[36px] sm:rounded-t-[48px] md:rounded-t-[60px] [transform:translateZ(0)] isolate"
      >
        {/* Exact Night Sky Video Background */}
        <video
          src="/background/Night sky (1).mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E131F]/90 via-[#0E131F]/45 to-black/30 pointer-events-none" />

        <div className="relative z-10 max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col justify-between">
          {/* Top Row: Floating Navigation Capsule Bar matching Screenshot 1 */}
          <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-12 sm:pb-16 border-b border-white/10">
            {/* Left Brand Capsule */}
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md">
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#D5F278] shadow-[0_0_8px_#D5F278]" />
              <span className="font-heading font-semibold text-xs tracking-wider uppercase text-white">
                AMETHYST OS
              </span>
            </div>

            {/* Right Quick Nav Capsule */}
            <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-xs font-mono">
              <button
                type="button"
                onClick={onBackHome}
                className="px-3.5 py-1.5 rounded-full hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                COMPANY
              </button>
              <a
                href="#leadership-section"
                className="px-3.5 py-1.5 rounded-full hover:bg-white/15 text-white/80 hover:text-white transition-colors"
              >
                LEADERSHIP
              </a>
              <a
                href="https://github.com/Wayn-Git/Amethyst"
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 rounded-full bg-[#18202F] text-white hover:bg-black transition-colors"
              >
                WORK WITH US
              </a>
            </div>
          </div>

          {/* Middle Row: Mission Statement, OrganicButton CTA & Nav Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pt-12 sm:pt-16">
            <div className="lg:col-span-7 flex flex-col items-start">
              <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight max-w-2xl leading-[1.08] text-white">
                We are building the personal AI operating system for human agency.
              </h2>

              <div className="mt-8 sm:mt-10 flex items-center">
                <OrganicButton
                  href="https://github.com/Wayn-Git/Amethyst"
                  label="WORK WITH US"
                  variantColor="integrated"
                  size="md"
                  icon={
                    <ArrowRight className="organic-icon stroke-[2.2] transition-transform duration-200 group-hover/organic:translate-x-1" />
                  }
                />
              </div>
            </div>

            {/* Right Column: Navigation Links & Squircle Scroll-to-Top Button */}
            <div className="lg:col-span-5 flex flex-wrap sm:flex-nowrap justify-between items-start gap-10">
              {/* Navigate Links */}
              <div>
                <span className="font-mono text-xs uppercase text-white/40 tracking-wider block mb-4">
                  NAVIGATE
                </span>
                <ul className="space-y-3 font-body text-sm text-white/80">
                  <li>
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="hover:text-white hover:underline transition-colors cursor-pointer"
                    >
                      Overview / Home
                    </button>
                  </li>
                  <li>
                    <span className="text-white font-medium cursor-default">Meet The Team</span>
                  </li>
                  <li>
                    <a href="#leadership-section" className="hover:text-white hover:underline transition-colors">
                      Leadership
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/Wayn-Git/Amethyst"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white hover:underline transition-colors"
                    >
                      Open Source
                    </a>
                  </li>
                </ul>
              </div>

              {/* Connect Links */}
              <div>
                <span className="font-mono text-xs uppercase text-white/40 tracking-wider block mb-4">
                  CONNECT
                </span>
                <ul className="space-y-3 font-body text-sm text-white/80">
                  <li>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white hover:underline transition-colors"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white hover:underline transition-colors"
                    >
                      X / Twitter
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/Wayn-Git/Amethyst"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white hover:underline transition-colors"
                    >
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>

              {/* Scroll to Top Squircle Button */}
              <div>
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  aria-label="Scroll to top"
                  className="w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
                >
                  <ArrowUp className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Bottom Monumental Display Typography: "Amethyst" (Exact match to Image 1) */}
          <div className="pt-24 sm:pt-36 select-none overflow-hidden">
            <h1 className="font-heading font-normal text-[15vw] sm:text-[16vw] tracking-[-0.04em] text-white leading-none text-left select-none overflow-hidden drop-shadow-sm">
              Amethyst
            </h1>

            {/* Copyright & License bar */}
            <div className="pt-8 pb-2 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-white/50">
              <span>© 2026 AMETHYST AI. ALL RIGHTS RESERVED.</span>
              <span>PERSONAL AI OPERATING SYSTEM · MIT LICENSE</span>
            </div>
          </div>
        </div>
      </footer>

      {/* =========================================================================
          7. SIDE PANEL DRAWER (Bio Details with Squircle Close & Cult UI OrganicButton)
          ========================================================================= */}
      <AnimatePresence>
        {selectedTeammate && (
          <>
            {/* Dim Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedTeammate(null)}
              className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm cursor-pointer"
            />

            {/* Side Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 240 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-[480px] sm:max-w-[540px] bg-[#18202F] text-white p-7 sm:p-9 flex flex-col justify-between overflow-y-auto shadow-2xl border-l border-white/10 rounded-l-[32px]"
            >
              {/* Top Row: Squircle Close Button */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#D5F278] shrink-0" />
                  <span className="font-mono text-xs uppercase tracking-wider text-white/60">
                    PROFILE DETAILS
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={() => setSelectedTeammate(null)}
                  aria-label="Close profile drawer"
                  className="w-9 h-9 rounded-xl bg-[#D5F278] text-[#181F2F] hover:bg-[#c4e65d] transition-all flex items-center justify-center cursor-pointer shadow-md"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Portrait Container */}
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/10 bg-[#E5E9E7] shadow-inner mt-6">
                <PersonPortrait
                  image={selectedTeammate.image}
                  name={selectedTeammate.name}
                  objectPosition={selectedTeammate.objectPosition || 'center top'}
                />
              </div>

              {/* Teammate Bio Content */}
              <div className="py-6 flex-1">
                <h3 className="font-heading font-semibold text-2xl sm:text-3xl tracking-tight text-white">
                  {selectedTeammate.name}
                </h3>
                <p className="font-mono text-xs uppercase tracking-wider text-[#D5F278] mt-1.5 mb-6">
                  {selectedTeammate.role}
                </p>

                <div className="space-y-4 font-body text-sm sm:text-[15px] text-white/80 leading-relaxed">
                  {selectedTeammate.bioParagraphs?.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Bottom Bar with Cult UI OrganicButton */}
              <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-4">
                <OrganicButton
                  href={selectedTeammate.linkedin}
                  label="CONNECT ON LINKEDIN"
                  variantColor="lime"
                  size="sm"
                  icon={
                    <ExternalLink className="organic-icon stroke-[2.2] transition-transform duration-200 group-hover/organic:translate-x-0.5 group-hover/organic:-translate-y-0.5" />
                  }
                />

                <button
                  type="button"
                  onClick={() => setSelectedTeammate(null)}
                  className="text-xs font-mono text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
