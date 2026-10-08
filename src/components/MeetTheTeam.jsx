import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  X,
  ExternalLink,
} from 'lucide-react';
import {
  OrganicCard,
  OrganicCardBody,
  OrganicCardBand,
  OrganicCardFooter,
  OrganicCardFooterLabel,
  OrganicCardFooterIcon,
} from './ui/OrganicCard';
import { OrganicButton } from './ui/OrganicButton';
import { InViewTitle } from './ui/InViewTitle';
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

// 10 Core Project Inspirations & Foundations (Matching Screenshot Layout: 4 + 4 + 2 Grid)
const inspirations = [
  {
    id: 'integrated-bio',
    name: 'Integrated Bio',
    description:
      'Integrated Biosciences pioneered computational biology with generative AI. Their precision visual engineering, concentric geometry, and squircle aperture physics served as our direct design inspiration.',
    website: 'https://integratedbio.com',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    description:
      'Frontier model intelligence and reasoning capabilities interface directly with Amethyst’s local-first streaming kernel for multi-step agent execution.',
    website: 'https://openai.com',
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    description:
      'Constitutional AI principles and verifiable guardrail protocols empower Amethyst’s private memory engine with deterministic self-verification.',
    website: 'https://anthropic.com',
  },
  {
    id: 'apple',
    name: 'Apple Intelligence',
    description:
      'Silicon-level cryptographic isolation and on-device neural processing inspire Amethyst’s zero-leak architecture, running models with near-zero latency.',
    website: 'https://apple.com',
  },
  {
    id: 'deepmind',
    name: 'Google DeepMind',
    description:
      'AlphaFold and Gemini research into structured search spaces and latent space planning guide Amethyst’s autonomous multi-agent task planning.',
    website: 'https://deepmind.google',
  },
  {
    id: 'linux',
    name: 'Linux Kernel',
    description:
      'Decades of UNIX philosophy and deterministic process scheduling inspire Amethyst’s sub-millisecond IPC bus and sandboxed agent process isolation.',
    website: 'https://kernel.org',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    description:
      'Open-source machine learning weights, quantization toolchains, and community model standards power Amethyst’s plug-and-play local model execution.',
    website: 'https://huggingface.co',
  },
  {
    id: 'mit',
    name: 'MIT CSAIL',
    description:
      'Foundational research in distributed memory consistency, program synthesis, and provable algorithmic bounds guide Amethyst’s private knowledge graphs.',
    website: 'https://csail.mit.edu',
  },
  {
    id: 'pytorch',
    name: 'PyTorch Foundation',
    description:
      'Dynamic compute graphs, accelerated linear algebra kernels, and custom autograd operators drive Amethyst’s localized neural inference execution.',
    website: 'https://pytorch.org',
  },
  {
    id: 'ollama',
    name: 'Ollama Runtime',
    description:
      'Zero-configuration local model orchestration, llama.cpp quantization bindings, and on-device inference power Amethyst’s offline capabilities.',
    website: 'https://ollama.com',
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
      {/* =========================================================================
          1. HEADER & HERO CANVAS (Spacious IntegratedBio Layout & Motion TextReveal)
          ========================================================================= */}
      <section className="w-full pt-32 sm:pt-40 md:pt-44 pb-14 sm:pb-20">
        <div className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12">
          {/* Top Framing border line with animated scaleX entrance */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="w-full border-t border-black/[0.08]"
          />

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="pt-6 sm:pt-8 mb-8 sm:mb-12 flex items-center justify-between"
          >
            <div className="flex items-center gap-2.5">
              <motion.span
                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                className="w-2.5 h-2.5 rounded-[2px] bg-[#D5F278] shadow-[0_0_8px_rgba(213,242,120,0.8)] shrink-0"
              />
              <span className="font-mono text-xs uppercase tracking-wider text-[#181F2F]/70">
                AMETHYST TEAM & ADVISORY
              </span>
            </div>
            <span className="text-xs font-mono text-[#181F2F]/50 tracking-wider">SERIES A · 2026</span>
          </motion.div>

          {/* Display Typography: "About the Team" */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="pb-8 sm:pb-12"
          >
            <h1 className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-normal tracking-[-0.035em] leading-[1.02] text-[#181F2F]">
              <InViewTitle
                text="About the Team"
                variant="word"
                as="span"
                duration={1.6}
                initialInView={true}
                className="inline-block"
              />
            </h1>
          </motion.div>

          {/* Hairline Divider with ScaleX wipe */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="w-full border-t border-black/[0.08] my-8 sm:my-10"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 mb-8 sm:mb-10"
          >
            <motion.button
              whileHover={{ scale: 1.1, rotate: [0, -6, 6, 0] }}
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={handleScrollToWhatWeDo}
              aria-label="Scroll to What We Do"
              className="w-12 h-12 rounded-xl bg-[#1C262B] text-white flex items-center justify-center hover:bg-[#873FFF] transition-all duration-300 cursor-pointer shadow-md shrink-0 group"
            >
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              >
                <ArrowDown className="w-4 h-4 stroke-[2.2]" />
              </motion.div>
            </motion.button>

            <InViewTitle
              text="At Amethyst, we're engineering the personal AI operating system — uniting frontier neural models, deterministic kernels, and ambient human experience."
              variant="blur"
              as="p"
              className="font-body text-base sm:text-lg text-[#181F2F]/75 max-w-xl leading-relaxed text-left sm:text-right"
            />
          </motion.div>

          {/* Hero Stage Banner matching reference screenshot aspect ratio and 20px radius */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ scale: 1.006, transition: { duration: 0.4 } }}
            style={{
              clipPath: 'inset(0% 0% 0% 0% round 20px)',
              WebkitClipPath: 'inset(0% 0% 0% 0% round 20px)',
            }}
            className="w-full aspect-[16/9] sm:aspect-[2.1/1] md:aspect-[2.35/1] max-h-[520px] rounded-[20px] overflow-hidden border border-black/[0.08] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.18)] relative [isolation:isolate] [transform:translateZ(0)] bg-[#0E131F]"
          >
            <video
              src="/background/Night sky (1).mp4"
              poster="/hero-ribbon.jpg"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover object-center select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none" />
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
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.06] text-[#181F2F] text-xs font-mono uppercase tracking-wider shadow-2xs"
              >
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2.0, ease: 'easeInOut' }}
                  className="w-2.5 h-2.5 rounded-[2px] bg-[#A7E26E] shrink-0"
                />
                <InViewTitle text="WHAT WE DO" variant="tracking" as="span" />
              </motion.div>
            </div>

            {/* Right Column: Giant Mission Statement spanning full available width */}
            <div className="lg:col-span-9">
              <InViewTitle
                text="At Amethyst, we build software where your information stays on your machine and an agent can actually do something with it — searchable, inspectable, and never locked behind someone else's server."
                variant="line"
                lines={[
                  "At Amethyst, we build software where your information",
                  "stays on your machine and an agent can actually do something with it —",
                  "searchable, inspectable, and never locked behind someone else's server."
                ]}
                as="h2"
                className="font-heading text-2xl sm:text-4xl md:text-5xl lg:text-[46px] font-normal text-[#181F2F] leading-[1.18] tracking-tight w-full mb-12 sm:mb-16"
              />

              {/* Two-Column Editorial Copy & Connected Pill Button */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left' }}
                className="w-full border-t border-black/[0.08]"
              />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start pt-8">
                <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 font-body text-sm sm:text-base text-[#181F2F]/70 leading-relaxed">
                  <motion.p
                    initial={{ opacity: 0, y: 24, filter: 'blur(3px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  >
                    Amethyst is a personal knowledge base that runs on your own machine. Your notes, links, files and conversations live in one place you can read, edit and back up — and one agent works from that same place, using your tools and asking before it touches anything it shouldn't.
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0, y: 24, filter: 'blur(3px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  >
                    We build it in the open so anyone can see exactly where their information goes. No hosted account, no upload, no vendor deciding what your memory is worth. If it works for you, you keep it. If it doesn't, you walk away with your files.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="md:col-span-4 flex items-start md:justify-end"
                >
                  <OrganicButton
                    href="https://github.com/Wayn-Git/Amethyst"
                    label="WORK WITH US"
                    variantColor="integrated"
                    size="md"
                    icon={
                      <ArrowRight className="organic-icon stroke-[2.2] transition-transform duration-200 group-hover/organic:translate-x-1" />
                    }
                  />
                </motion.div>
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
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 lg:sticky lg:top-36"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.06] text-[#181F2F] text-xs font-mono uppercase tracking-wider shadow-2xs mb-6">
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2.0, ease: 'easeInOut' }}
                  className="w-2.5 h-2.5 rounded-[2px] bg-[#A7E26E] shrink-0"
                />
                <InViewTitle text="WHO BUILDS THIS" variant="tracking" as="span" />
              </div>

              <InViewTitle
                text="The four of us divide the system the way it's built: knowledge base and library, agent and tooling, interface and motion, backend and integrations. Each of us owns that layer from schema to screen."
                variant="word"
                as="h2"
                className="font-heading font-medium text-2xl sm:text-3xl lg:text-[2.2rem] text-[#181F2F] leading-[1.2] tracking-tight mb-6"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="font-body text-sm sm:text-[15px] text-[#181F2F]/65 leading-relaxed"
              >
                Built in the open, end to end. Every line runs on your machine, and the source is there for you to read.
              </motion.p>
            </motion.div>

            {/* Right Column: 4 Teammates with Cult UI OrganicCard */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {leadershipTeam.map((member, idx) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 36, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.85, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
                  className="h-full"
                >
                  <OrganicCard
                    backgroundColor="#FFFFFF"
                    onClick={() => setSelectedTeammate(member)}
                    className="h-full border border-black/[0.08] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_18px_38px_-8px_rgba(0,0,0,0.12)] transition-all duration-500 cursor-pointer"
                  >
                    <OrganicCardBody>
                      <div>
                        <div className="w-full aspect-[4/3] rounded-[18px] overflow-hidden relative border border-black/5 bg-[#E5E9E7] mb-5">
                          <div className="w-full h-full transition-transform duration-700 ease-out group-hover/organic-card:scale-108">
                            <PersonPortrait
                              image={member.image}
                              name={member.name}
                              objectPosition={member.objectPosition || 'center top'}
                            />
                          </div>

                          <motion.a
                            whileHover={{ scale: 1.15, rotate: 6 }}
                            whileTap={{ scale: 0.9 }}
                            href={member.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="absolute bottom-3.5 right-3.5 z-10 w-8 h-8 rounded-lg bg-[#181F2F]/85 text-white flex items-center justify-center hover:bg-[#873FFF] transition-colors shadow-sm"
                            title={`${member.name} LinkedIn`}
                          >
                            <LinkedInIcon className="w-4 h-4" />
                          </motion.a>
                        </div>

                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#181F2F]/55 mb-1.5 transition-colors group-hover/organic-card:text-[#873FFF]">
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
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[1524px] mx-auto px-4 sm:px-8 lg:px-12 mb-10 flex items-center justify-between"
        >
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-black/[0.06] text-[#181F2F] text-xs font-mono uppercase tracking-wider shadow-2xs">
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2.0, ease: 'easeInOut' }}
              className="w-2.5 h-2.5 rounded-[2px] bg-[#A7E26E] shrink-0"
            />
            <span>supporters and leading</span>
          </div>
          <span className="font-mono text-xs text-[#181F2F]/40 tracking-wider">3 FELLOWS</span>
        </motion.div>

        {/* 100% Edge-to-Edge Full-Bleed Table matching Screenshot 3 */}
        <div className="w-full border-t border-b border-black/[0.08] divide-y divide-black/[0.08] relative">
          {advisoryBoard.map((advisor, idx) => {
            const isHovered = hoveredAdvisorId === advisor.id;
            return (
              <motion.div
                key={advisor.id}
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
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
                    <motion.div
                      animate={{ scale: isHovered ? 1.06 : 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-[14px] overflow-hidden bg-neutral-200 shrink-0 border border-black/10 shadow-xs"
                    >
                      <PersonPortrait
                        image={advisor.image}
                        name={advisor.name}
                        objectPosition={advisor.objectPosition || 'center top'}
                      />
                    </motion.div>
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
                        scale: isHovered ? 1.08 : 1,
                        x: isHovered ? 6 : 0,
                        rotate: isHovered ? -5 : 0,
                      }}
                      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                      className="w-11 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-colors duration-200 bg-[#D5F278] text-[#181F2F]"
                    >
                      <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          5. OUR INSPIRATIONS (FULL-BLEED ENTIRE PAGE WIDTH & SLIGHT OVERLAP ON FOOTER)
          Full Width Edge-to-Edge Dark Section (#1C2627) with White Featured Card & 10 Inspiration Grid
          ========================================================================= */}
      <motion.section
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="w-full bg-[#1C2627] text-white rounded-t-[32px] sm:rounded-t-[48px] rounded-b-[28px] sm:rounded-b-[44px] -mb-20 sm:-mb-24 md:-mb-28 relative z-20 shadow-[0_30px_80px_rgba(0,0,0,0.6)] border-t border-white/10 px-6 sm:px-12 lg:px-20 pt-12 sm:pt-16 pb-12 sm:pb-16 mt-16 sm:mt-24"
      >
        <div className="w-full max-w-[1600px] mx-auto">
          {/* Eyebrow Tag: [ ■ OUR INSPIRATIONS ] */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/10 text-white text-xs font-mono uppercase tracking-wider backdrop-blur-md mb-8"
          >
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              className="w-2.5 h-2.5 rounded-[2px] bg-[#D5F278] shrink-0"
            />
            <span>OUR INSPIRATIONS</span>
          </motion.div>

          {/* ScaleX Hairline Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="w-full border-t border-white/10 mb-8 sm:mb-10"
          />

          {/* WHITE FEATURED CARD with exact 3-column layout matching Reference Screenshot */}
          <div className="relative min-h-[220px] sm:min-h-[200px] overflow-hidden rounded-[24px] sm:rounded-[28px] w-full">
            <AnimatePresence mode="wait" custom={inspirationDirection}>
              <motion.div
                key={activeInspiration.id}
                custom={inspirationDirection}
                variants={{
                  enter: (dir) => ({
                    x: dir > 0 ? 40 : -40,
                    opacity: 0,
                    scale: 0.99,
                  }),
                  center: {
                    x: 0,
                    opacity: 1,
                    scale: 1,
                  },
                  exit: (dir) => ({
                    x: dir > 0 ? -40 : 40,
                    opacity: 0,
                    scale: 0.99,
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 32,
                }}
                className="bg-white text-[#181F2F] rounded-[24px] sm:rounded-[28px] p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-12 shadow-2xl w-full"
              >
                {/* Col 1: Clean Display Title */}
                <div className="w-full lg:w-[320px] shrink-0">
                  <motion.h3
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="font-heading font-medium text-2xl sm:text-3xl lg:text-[34px] tracking-tight text-[#181F2F] leading-tight"
                  >
                    {activeInspiration.name}
                  </motion.h3>
                </div>

                {/* Col 2: Description + Inline VISIT WEBSITE CTA */}
                <div className="flex-1 flex flex-col justify-between self-stretch pr-2 lg:pr-8">
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.08 }}
                    className="font-body text-[#181F2F]/80 text-xs sm:text-[13px] leading-relaxed max-w-xl"
                  >
                    {activeInspiration.description}
                  </motion.p>

                  <div className="mt-6 sm:mt-8 flex items-center">
                    <motion.a
                      whileHover={{ x: 3 }}
                      href={activeInspiration.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 group cursor-pointer"
                    >
                      <span className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#181F2F]/80 group-hover:text-black transition-colors font-semibold">
                        VISIT WEBSITE
                      </span>
                      <span className="w-6 h-6 rounded-[6px] bg-[#D5F278] text-[#181F2F] flex items-center justify-center transition-transform group-hover:translate-x-0.5 shadow-2xs">
                        <ArrowRight className="w-3.5 h-3.5 stroke-[2.4]" />
                      </span>
                    </motion.a>
                  </div>
                </div>

                {/* Col 3: Dark Graphic Box (#384E50) with Centered Visual */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45 }}
                  className="w-full lg:w-[340px] h-[175px] sm:h-[185px] bg-[#384E50] rounded-[18px] flex items-center justify-center p-6 shrink-0 relative overflow-hidden shadow-inner"
                >
                  <PartnerVisual partnerId={activeInspiration.id} />
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 10 INSPIRATIONS GRID: 3 rows (4 + 4 + 2) with Motion Stagger & Corner Hover Physics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-12 w-full">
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
                  initial={{ opacity: 0, scale: 0.92, y: 22 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.6, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative p-5 sm:p-7 rounded-2xl cursor-pointer transition-colors duration-300 flex flex-col items-center justify-center text-center select-none min-h-[140px] sm:min-h-[155px] group/item ${
                    isActive
                      ? 'bg-[#2A3536] shadow-xl'
                      : 'hover:bg-white/[0.04]'
                  }`}
                >
                  {/* 4 Corner Tick Brackets (┌ ┐ └ ┘) turning Lime on Active/Hover */}
                  <motion.span
                    animate={{
                      width: isActive || isHovered ? 14 : 9,
                      height: isActive || isHovered ? 14 : 9,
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
                      width: isActive || isHovered ? 14 : 9,
                      height: isActive || isHovered ? 14 : 9,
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
                      width: isActive || isHovered ? 14 : 9,
                      height: isActive || isHovered ? 14 : 9,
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
                      width: isActive || isHovered ? 14 : 9,
                      height: isActive || isHovered ? 14 : 9,
                      borderColor: isActive
                        ? '#D5F278'
                        : isHovered
                        ? '#FFFFFF'
                        : 'rgba(255,255,255,0.22)',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute bottom-3 right-3 border-b border-r"
                  />

                  {/* Logo Centered with Interactive Scaling */}
                  <div className="relative z-10 w-full flex items-center justify-center">
                    <PartnerLogo
                      partnerId={item.id}
                      className={`transition-all duration-300 ${
                        isActive
                          ? 'text-white scale-108'
                          : 'text-white/60 group-hover/item:text-white group-hover/item:scale-105'
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* =========================================================================
          6. FOOTER (FULL-BLEED ENTIRE PAGE WIDTH & OVERLAPPED BY INSPIRATIONS ABOVE)
          Full Width Edge-to-Edge Dark Footer + Night Sky Video Background + Motion Animations
          ========================================================================= */}
      <footer className="w-full bg-[#0E131F] text-white overflow-hidden relative shadow-2xl min-h-[850px] sm:min-h-[950px] lg:min-h-[1050px] pt-44 sm:pt-52 md:pt-60 px-6 sm:px-12 lg:px-20 pb-12 sm:pb-16 isolate relative z-10 mb-0 flex flex-col justify-between">
        {/* Night Sky Video Background spanning 100% of the entire page width */}
        <video
          src="/background/Night sky (1).mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none opacity-80"
        />

        {/* Cinematic Atmospheric Vignettes & Deep Purple Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E131F] via-[#0E131F]/50 to-[#0E131F]/80 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(135,63,255,0.18),transparent)] pointer-events-none" />
        <div className="absolute inset-0 bg-black/25 pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1600px] mx-auto flex flex-col justify-between flex-1">
          {/* Top Grid: Mission Statement & Dual Button (Left) | Links & Up Button (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start pt-2 sm:pt-6">
            {/* Left Column: Headline and Buttons */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <InViewTitle
                text="We are building the personal AI operating system for human agency."
                variant="word"
                as="h2"
                duration={1.6}
                className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-[54px] font-normal tracking-tight max-w-2xl leading-[1.08] text-white"
              />

              {/* Dual Button CTA with Motion.dev physics */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 sm:mt-10 flex items-center gap-3"
              >
                <motion.a
                  href="https://github.com/Wayn-Git/Amethyst"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#18202F] hover:bg-black text-white text-[11px] sm:text-xs font-mono uppercase tracking-widest font-semibold transition-colors shadow-lg border border-white/10 hover:border-white/20"
                >
                  WORK WITH US
                </motion.a>
                <motion.a
                  href="https://github.com/Wayn-Git/Amethyst"
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.1, rotate: -10, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-11 h-11 rounded-[14px] bg-[#D5F278] hover:bg-[#c6e65d] text-[#181F2F] flex items-center justify-center shadow-lg transition-colors"
                >
                  <ArrowRight className="w-4 h-4 stroke-[2.4]" />
                </motion.a>
              </motion.div>
            </div>

            {/* Right Column: NAVIGATE, CONNECT & Scroll-to-Top Button */}
            <div className="lg:col-span-5 flex flex-wrap sm:flex-nowrap justify-between items-start gap-8">
              {/* NAVIGATE Links */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="font-mono text-[10px] sm:text-[11px] uppercase text-white/50 tracking-widest block mb-4">
                  NAVIGATE
                </span>
                <ul className="space-y-3 font-body text-xs sm:text-sm text-white/80">
                  <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors cursor-pointer"
                    >
                      Company
                    </button>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                    <a href="#what-we-do-section" className="hover:text-white hover:underline transition-colors">
                      Newsroom
                    </a>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                    <a
                      href="https://github.com/Wayn-Git/Amethyst"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white hover:underline transition-colors"
                    >
                      Work with us
                    </a>
                  </motion.li>
                </ul>
              </motion.div>

              {/* CONNECT Links */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="font-mono text-[10px] sm:text-[11px] uppercase text-white/50 tracking-widest block mb-4">
                  CONNECT
                </span>
                <ul className="space-y-3 font-body text-xs sm:text-sm text-white/80">
                  <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white hover:underline transition-colors"
                    >
                      LinkedIn
                    </a>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white hover:underline transition-colors"
                    >
                      X
                    </a>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                    <a
                      href="https://github.com/Wayn-Git/Amethyst"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white hover:underline transition-colors"
                    >
                      GitHub
                    </a>
                  </motion.li>
                </ul>
              </motion.div>

              {/* Circular Scroll-to-Top Button */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <motion.button
                  whileHover={{ scale: 1.15, y: -4, borderColor: 'rgba(213,242,120,0.6)', backgroundColor: 'rgba(255,255,255,0.2)' }}
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  aria-label="Scroll to top"
                  className="w-11 h-11 rounded-full border border-white/20 bg-white/10 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
                >
                  <ArrowUp className="w-4 h-4 stroke-[2.2]" />
                </motion.button>
              </motion.div>
            </div>
          </div>

          {/* Monumental Display Wordmark: "Amethyst" letter cascade unmasking */}
          <div className="pt-32 sm:pt-44 md:pt-52 select-none overflow-hidden w-full">
            <motion.h1
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.05,
                    delayChildren: 0.1,
                  },
                },
              }}
              className="font-heading font-medium text-[16vw] sm:text-[18vw] tracking-[-0.035em] text-white leading-none text-left select-none overflow-hidden drop-shadow-sm flex"
            >
              {'Amethyst'.split('').map((char, index) => (
                <motion.span
                  key={index}
                  variants={{
                    hidden: { y: '100%', opacity: 0, filter: 'blur(8px)' },
                    visible: {
                      y: '0%',
                      opacity: 1,
                      filter: 'blur(0px)',
                      transition: {
                        duration: 1.0,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                  whileHover={{
                    y: -12,
                    color: '#D5F278',
                    transition: { duration: 0.25 },
                  }}
                  className="inline-block transition-colors duration-300"
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>

            {/* Copyright & Legal Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="pt-10 sm:pt-14 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] sm:text-xs font-mono text-white/50 tracking-wider border-t border-white/10 mt-6"
            >
              <span>© 2026 AMETHYST AI. ALL RIGHTS RESERVED.</span>
              <div className="flex items-center gap-6 text-white/40">
                <span className="hover:text-white/80 transition-colors cursor-pointer">PRIVACY POLICY</span>
                <span>·</span>
                <span className="hover:text-white/80 transition-colors cursor-pointer">TERMS OF SERVICE</span>
                <span>·</span>
                <span className="hover:text-white/80 transition-colors cursor-pointer">SECURITY DISCLOSURE</span>
              </div>
            </motion.div>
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

              {/* Portrait Container with Motion reveal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/10 bg-[#E5E9E7] shadow-inner mt-6"
              >
                <PersonPortrait
                  image={selectedTeammate.image}
                  name={selectedTeammate.name}
                  objectPosition={selectedTeammate.objectPosition || 'center top'}
                />
              </motion.div>

              {/* Teammate Bio Content with Staggered Entrance */}
              <div className="py-6 flex-1">
                <motion.h3
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 }}
                  className="font-heading font-semibold text-2xl sm:text-3xl tracking-tight text-white"
                >
                  {selectedTeammate.name}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                  className="font-mono text-xs uppercase tracking-wider text-[#D5F278] mt-1.5 mb-6"
                >
                  {selectedTeammate.role}
                </motion.p>

                <div className="space-y-4 font-body text-sm sm:text-[15px] text-white/80 leading-relaxed">
                  {selectedTeammate.bioParagraphs?.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.25 + i * 0.08 }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>
              </div>

              {/* Bottom Bar with Cult UI OrganicButton */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.35 }}
                className="pt-6 border-t border-white/10 flex items-center justify-between gap-4"
              >
                <OrganicButton
                  href={selectedTeammate.linkedin}
                  label="CONNECT ON LINKEDIN"
                  variantColor="lime"
                  size="sm"
                  icon={
                    <ExternalLink className="organic-icon stroke-[2.2] transition-transform duration-200 group-hover/organic:translate-x-0.5 group-hover/organic:-translate-y-0.5" />
                  }
                />

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => setSelectedTeammate(null)}
                  className="text-xs font-mono text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  Close
                </motion.button>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
