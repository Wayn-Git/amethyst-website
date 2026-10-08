import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  ChevronDown,
  Terminal,
  Search,
  Database,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Workflow,
  ArrowRight,
  Maximize2,
  Volume2,
  VolumeX,
  Layers,
} from 'lucide-react';
import OrganicButton from './ui/OrganicButton';
import { InViewTitle } from './ui/InViewTitle';

// =========================================================================
// SCENARIO DEFINITIONS FOR TIER 1: AGENT THOUGHT ENGINE
// =========================================================================
export const REASONING_SCENARIOS = [
  {
    id: 'market-audit',
    label: 'Market Audit',
    badge: 'Competitive Intelligence',
    description: 'Autonomous multi-source research with conflict resolution',
    steps: [
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Formulating research hypothesis',
        content: 'User requested competitive analysis of enterprise AI agents. Mapping 14 industry benchmarks & query vectors...',
        tool: 'PlanningEngine',
        input: { target: 'enterprise_ai_agents', depth: 3, strategy: 'breadth_first' },
        output: { vectors_initialized: 14, time_budget: '1500ms' },
      },
      {
        type: 'action',
        label: 'ACTION',
        title: 'Browsing industry sources in headless browser',
        content: 'Scraping SEC 10-K filings, technical documentation, and pricing pages in sandboxed Chromium instance.',
        tool: 'BrowserSandbox',
        input: { url_count: 14, isolate_cookies: true, user_agent: 'AmethystAgent/1.0' },
        output: { pages_indexed: 14, extracted_tables: 8, parse_latency: '142ms' },
      },
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Reconciling conflicting financial estimates',
        content: 'Conflicting revenue numbers identified between marketing blogs and audited filings. Cross-referencing GAAP reports...',
        tool: 'ConflictResolver',
        input: { discrepancies: 2, authority_source: 'sec_10k_filing' },
        output: { confidence: 0.994, corrected_entries: 2 },
      },
      {
        type: 'verified',
        label: 'VERIFIED',
        title: 'Compiling deterministic report',
        content: 'Compiled verified findings matrix into executive briefing with exact citation hashes and zero hallucinations.',
        tool: 'ReportCompiler',
        input: { output_format: 'markdown_table', citations_verified: true },
        output: { status: 'COMPLETE', sha256: 'e89a3f2b...', confidence_score: '99.4%' },
      },
    ],
  },
  {
    id: 'code-refactor',
    label: 'Code Refactor',
    badge: 'Autonomous Systems',
    description: 'AST analysis, patch generation, and Docker sandbox test execution',
    steps: [
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Profiling thread contention bottleneck',
        content: 'Parsing AST of distributed worker pipeline. Mutex lock contention identified at high task concurrency...',
        tool: 'ASTProfiler',
        input: { file: 'worker_pool.rs', target_symbol: 'TaskQueue::dispatch' },
        output: { lock_contention_pct: '34.2%', recommended_fix: 'lock_free_crossbeam' },
      },
      {
        type: 'action',
        label: 'ACTION',
        title: 'Generating patch & swapping queue architecture',
        content: 'Applying atomic ring-buffer queue rewrite. Preserving public trait definitions for all downstream consumers.',
        tool: 'CodePatchEngine',
        input: { diff_lines: 48, safety_check: 'rustc_borrow_checker' },
        output: { patch_valid: true, memory_diff: '-24MB' },
      },
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Running regression test matrix',
        content: 'Triggering isolated Docker sandbox container. Executing 32 stress tests and fuzz test harnesses...',
        tool: 'DockerSandbox',
        input: { container: 'amethyst-test-env:latest', concurrency: 16 },
        output: { tests_run: 32, passed: 32, duration: '820ms' },
      },
      {
        type: 'verified',
        label: 'VERIFIED',
        title: 'Clean build & regression-free commit',
        content: '32/32 tests passed with 3.8x throughput increase. Verified zero memory leaks under 10,000 simulated jobs.',
        tool: 'GitCommitTool',
        input: { branch: 'perf/lock-free-queue', signed_gpa_key: true },
        output: { commit_hash: '9f2c1b8', status: 'READY_TO_MERGE' },
      },
    ],
  },
  {
    id: 'memory-recall',
    label: 'Private Memory',
    badge: 'Episodic Enclave',
    description: 'Local vector search and zero-cloud context synthesis',
    steps: [
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Querying local episodic memory graph',
        content: 'Searching encrypted SQLite vector table for prior team agreements on deployment cadences and auth policies...',
        tool: 'VectorSearchLocal',
        input: { embedding_model: 'bge-micro-local', similarity_cutoff: 0.88 },
        output: { matched_episodes: 4, memory_vault_encrypted: true },
      },
      {
        type: 'action',
        label: 'ACTION',
        title: 'Decrypting Secure Enclave vault keys',
        content: 'Requesting hardware cryptographic token to decrypt local conversation transcripts without cloud roundtrips.',
        tool: 'HardwareEnclave',
        input: { cipher: 'AES-256-GCM', key_origin: 'Apple_Secure_Enclave' },
        output: { auth_token_verified: true, telemetry_blocked: '0_KB' },
      },
      {
        type: 'thinking',
        label: 'THINKING',
        title: 'Synthesizing context with current workspace',
        content: 'Connecting conversation history from 3 weeks ago with current PR diff to generate tailored next steps...',
        tool: 'ContextSynthesizer',
        input: { active_buffer_tokens: 3420, relevant_context_tokens: 1100 },
        output: { coherence_score: 0.98, deduplicated: true },
      },
      {
        type: 'verified',
        label: 'VERIFIED',
        title: 'Ready for action without cloud exposure',
        content: 'Workspace context loaded into private memory. 100% of memory lookups executed within silicon boundary.',
        tool: 'MemoryOrchestrator',
        input: { air_gapped: true },
        output: { status: 'PRIVATE_CONTEXT_ACTIVE' },
      },
    ],
  },
];

// =========================================================================
// TIER 1: AGENT THOUGHT ENGINE
// =========================================================================
export function AgentThoughtEngine() {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [expandedStep, setExpandedStep] = useState(null);

  const scenario = REASONING_SCENARIOS[activeScenarioIdx];

  // Auto-step timer when isPlaying is true
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % scenario.steps.length);
    }, 3600);

    return () => clearInterval(timer);
  }, [isPlaying, scenario.steps.length]);

  const handleSelectScenario = (idx) => {
    setActiveScenarioIdx(idx);
    setCurrentStep(0);
    setExpandedStep(null);
  };

  const handleStepPrev = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => (prev > 0 ? prev - 1 : scenario.steps.length - 1));
  };

  const handleStepNext = () => {
    setIsPlaying(false);
    setCurrentStep((prev) => (prev + 1) % scenario.steps.length);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(true);
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      {/* Left Column: Editorial Narrative & Scenario Switcher */}
      <div className="lg:col-span-5 flex flex-col justify-center">
        {/* Micro Badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#873FFF] bg-[#873FFF]/10 px-3 py-1 rounded-full border border-[#873FFF]/20 font-semibold inline-flex items-center gap-1.5">
            <Brain className="w-3.5 h-3.5" />
            <span>Autonomous Execution</span>
          </span>
        </div>

        {/* Display Heading */}
        <InViewTitle
          text="It reasons before it acts."
          variant="word"
          as="h2"
          className="font-heading font-medium text-3xl sm:text-4xl md:text-[46px] text-[#181F2F] tracking-[-0.035em] leading-[1.08]"
        />

        {/* Narrative Paragraph */}
        <p className="font-body text-sm sm:text-base text-[#181F2F]/80 leading-relaxed mt-4 sm:mt-5 max-w-lg">
          Your agent plans each step, cross-checks sources when data conflicts, and only moves forward once it's confident. Think chain-of-thought, but with real tools, private memory, and verifiable outputs.
        </p>

        {/* Interactive Scenario Selector Pills */}
        <div className="mt-8 flex flex-col gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
            Interactive Scenarios
          </span>
          <div className="flex flex-wrap gap-2">
            {REASONING_SCENARIOS.map((sc, idx) => {
              const isSelected = activeScenarioIdx === idx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScenario(idx)}
                  className={`px-3 py-1.5 rounded-xl font-heading text-xs font-semibold tracking-tight transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#181F2F] text-white shadow-sm'
                      : 'bg-white hover:bg-neutral-100 text-[#181F2F] border border-black/[0.08]'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-[#D5F278]' : 'bg-neutral-300'}`} />
                  <span>{sc.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrubber / Playback Control Bar */}
        <div className="mt-6 pt-5 border-t border-black/[0.06] flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] flex items-center justify-center transition-colors cursor-pointer"
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />}
            </button>
            <button
              type="button"
              onClick={handleStepPrev}
              className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous Step"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleStepNext}
              className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next Step"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="w-8 h-8 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-[#181F2F] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Restart Scenario"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Step Progress Dots */}
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-neutral-400">
            <span>Step {currentStep + 1} of {scenario.steps.length}</span>
            <div className="flex items-center gap-1 ml-1">
              {scenario.steps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setCurrentStep(i);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentStep === i ? 'w-4 bg-[#873FFF]' : 'w-1.5 bg-neutral-200 hover:bg-neutral-400'
                  }`}
                  aria-label={`Jump to step ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Live Thought Process Interactive Card */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="lg:col-span-7"
      >
        <div className="bg-white rounded-[20px] p-5 sm:p-7 border border-black/[0.08] shadow-[0_16px_40px_-10px_rgba(0,0,0,0.06)] relative overflow-hidden">
          {/* Card Top Title Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] mb-5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-[#873FFF]/10 text-[#873FFF] flex items-center justify-center">
                <Workflow className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="font-heading font-semibold text-xs sm:text-sm text-[#181F2F] block">
                  Agent Thought Process
                </span>
                <span className="font-mono text-[9px] sm:text-[10px] text-neutral-400 block -mt-0.5">
                  {scenario.badge}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-200/60 font-mono text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Live Tool Trace</span>
            </div>
          </div>

          {/* Step Sequence List */}
          <div className="flex flex-col gap-3">
            {scenario.steps.map((step, idx) => {
              const isCurrent = currentStep === idx;
              const isPassed = currentStep > idx;
              const isExpanded = expandedStep === idx;

              // Color mappings
              let badgeColor = 'bg-amber-100 text-amber-800 border-amber-200';
              let cardBorder = 'border-amber-200/60 bg-amber-50/20';
              if (step.type === 'action') {
                badgeColor = 'bg-blue-100 text-blue-800 border-blue-200';
                cardBorder = 'border-blue-200/60 bg-blue-50/20';
              } else if (step.type === 'verified') {
                badgeColor = 'bg-emerald-100 text-emerald-800 border-emerald-200';
                cardBorder = 'border-emerald-200/60 bg-emerald-50/20';
              }

              return (
                <motion.div
                  key={`${scenario.id}-${idx}`}
                  layout
                  transition={{ duration: 0.25 }}
                  onClick={() => setExpandedStep(isExpanded ? null : idx)}
                  className={`rounded-xl p-3.5 border transition-all cursor-pointer ${cardBorder} ${
                    isCurrent
                      ? 'ring-2 ring-[#873FFF]/30 shadow-xs'
                      : isPassed
                      ? 'opacity-85'
                      : 'opacity-40 hover:opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-semibold border ${badgeColor}`}>
                        {step.label}
                      </span>
                      <span className="font-heading font-medium text-xs sm:text-[13px] text-[#181F2F]">
                        {step.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[9px] text-neutral-400">
                        {step.tool}
                      </span>
                      <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                  </div>

                  <p className="font-body text-xs sm:text-[13px] text-neutral-700 leading-relaxed mt-2 pl-0.5">
                    {step.content}
                  </p>

                  {/* Expandable JSON / Inspection Drawer */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 pt-3 border-t border-black/[0.06] font-mono text-[10px] text-neutral-800 bg-black/5 rounded-lg p-2.5 overflow-x-auto"
                      >
                        <div className="text-neutral-500 mb-1 flex items-center justify-between">
                          <span>&gt; Tool Invocation Payload</span>
                          <span className="text-[#873FFF]">{step.tool}()</span>
                        </div>
                        <div className="text-neutral-700">
                          <span className="text-blue-600 font-semibold">input:</span> {JSON.stringify(step.input)}
                        </div>
                        <div className="text-emerald-700 mt-1">
                          <span className="text-emerald-600 font-semibold">output:</span> {JSON.stringify(step.output)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Footer Card Hint */}
          <div className="mt-4 pt-3 border-t border-black/[0.05] flex items-center justify-between text-[10px] font-mono text-neutral-400">
            <span>Click any step to inspect tool execution payload</span>
            <span className="text-neutral-500">Autonomous loop: ACTIVE</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// =========================================================================
// TIER 2: CAPABILITY PILLARS GRID
// =========================================================================
export function AgentPillarsGrid() {
  const [showTooltip, setShowTooltip] = useState(true);
  const [activeSources, setActiveSources] = useState(['zoom', 'slack']);
  const [isDiffCorrected, setIsDiffCorrected] = useState(true);

  const toggleSource = (source) => {
    setActiveSources((prev) =>
      prev.includes(source) ? prev.filter((s) => s !== source) : [...prev, source]
    );
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#873FFF]/10 border border-[#873FFF]/20 text-[#873FFF] text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider mb-3">
          <Layers className="w-3.5 h-3.5" />
          <InViewTitle text="Core Agent Capabilities" variant="tracking" as="span" />
        </div>
        <InViewTitle
          text="On the same page. Ready for anything."
          variant="word"
          as="h2"
          className="font-heading font-medium text-3xl sm:text-5xl text-[#181F2F] tracking-[-0.035em] leading-[1.05]"
        />
        <p className="font-body text-sm sm:text-base text-[#181F2F]/75 leading-relaxed mt-4 max-w-xl mx-auto">
          From ambient inline explanations to multi-source meeting preparation and automatic fact-checking, Amethyst equips your agent with real tools and private memory.
        </p>
      </div>

      {/* 3-Column Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mx-auto">
        
        {/* Pillar 1: Tool Autonomy */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[20px] p-6 border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:translate-y-[-2px] transition-transform"
        >
          {/* Visual Interactive Sandbox */}
          <div className="bg-[#FAFBF9] rounded-xl p-4 border border-black/[0.04] mb-6 relative min-h-[170px] flex flex-col justify-between overflow-hidden">
            {/* Ambient subtle glow */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-200/40 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-2">
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3 text-blue-500" />
                <span>Q2 Wrap-up — Growth &amp; Retention</span>
              </span>
            </div>

            <p className="text-xs text-neutral-700 leading-relaxed font-body">
              We expect to reach a positive{' '}
              <button
                type="button"
                onClick={() => setShowTooltip(!showTooltip)}
                className="bg-purple-100 text-[#873FFF] px-1 py-0.5 rounded cursor-pointer font-medium hover:bg-purple-200 transition-colors"
              >
                run rate
              </button>{' '}
              by third quarter...
            </p>

            {/* Floating Popover Card */}
            <AnimatePresence>
              {showTooltip && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  className="bg-white rounded-xl p-3 shadow-lg border border-black/[0.08] mt-3 relative z-10"
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-semibold text-[#873FFF] mb-1">
                    <Search className="w-3 h-3" />
                    <span>Explain: run rate</span>
                  </div>
                  <p className="font-body text-[11px] text-neutral-600 leading-snug">
                    Run rate is a projection of future financial performance based on current results.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Copy */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] tracking-tight">
              Look it up without looking away
            </h3>
            <p className="font-body text-xs sm:text-sm text-neutral-600 leading-relaxed mt-2">
              Just highlight text, and Amethyst will summarize it, explain it, translate it, or unpack it—all without you leaving the page.
            </p>
          </div>
        </motion.div>

        {/* Pillar 2: Episodic Private Memory */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[20px] p-6 border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:translate-y-[-2px] transition-transform"
        >
          {/* Visual Interactive Sandbox */}
          <div className="bg-[#FAFBF9] rounded-xl p-4 border border-black/[0.04] mb-6 relative min-h-[170px] flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[10px] text-neutral-400 flex items-center gap-1">
                <Database className="w-3 h-3 text-[#873FFF]" />
                <span>Private Memory Graph</span>
              </span>
              <div className="flex items-center gap-1">
                {['zoom', 'slack', 'notion'].map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => toggleSource(src)}
                    className={`font-mono text-[8px] uppercase px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                      activeSources.includes(src)
                        ? 'bg-[#181F2F] text-white'
                        : 'bg-neutral-200 text-neutral-500'
                    }`}
                  >
                    {src}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat & Synthesis Bubble */}
            <div className="bg-white rounded-lg p-2.5 border border-black/[0.06] shadow-xs">
              <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#181F2F]">
                <div className="w-4 h-4 rounded-full bg-[#181F2F] text-white flex items-center justify-center text-[8px]">
                  A
                </div>
                <span>Prepping 1:1 with Cyrus</span>
              </div>
              <ul className="mt-1.5 space-y-1 font-body text-[10px] text-neutral-600 pl-4 list-disc">
                {activeSources.includes('zoom') && <li>Found Meeting: Cyrus &amp; Zola 1:1</li>}
                {activeSources.includes('slack') && <li>Extracted 3 action items from thread</li>}
                {activeSources.includes('notion') && <li>Linked Q3 Product Roadmap draft</li>}
              </ul>
            </div>
          </div>

          {/* Copy */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] tracking-tight">
              Go from noise to next steps
            </h3>
            <p className="font-body text-xs sm:text-sm text-neutral-600 leading-relaxed mt-2">
              Amethyst turns scattered inputs across meetings, threads, and feedback into clear next steps, so you're always prepared for what's next.
            </p>
          </div>
        </motion.div>

        {/* Pillar 3: Deterministic Verification */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-[20px] p-6 border border-black/[0.08] shadow-[0_12px_36px_-10px_rgba(0,0,0,0.06)] flex flex-col justify-between hover:translate-y-[-2px] transition-transform"
        >
          {/* Visual Interactive Sandbox */}
          <div className="bg-[#FAFBF9] rounded-xl p-4 border border-black/[0.04] mb-6 relative min-h-[170px] flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mb-2">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span>Knowledge Checker</span>
              </span>
              <button
                type="button"
                onClick={() => setIsDiffCorrected(!isDiffCorrected)}
                className="font-mono text-[9px] text-[#873FFF] hover:underline cursor-pointer"
              >
                {isDiffCorrected ? 'Reset Diff' : 'Auto Fix'}
              </button>
            </div>

            {/* Inline Diff Card */}
            <div className="bg-white rounded-lg p-3 border border-emerald-500/30 shadow-xs bg-gradient-to-b from-white to-emerald-50/20">
              <div className="text-[11px] font-body text-neutral-800 leading-snug">
                Retention came in at{' '}
                {isDiffCorrected ? (
                  <>
                    <span className="line-through text-red-500 opacity-60">128%</span>{' '}
                    <span className="text-emerald-600 font-semibold bg-emerald-100/70 px-1 rounded">125%</span>
                  </>
                ) : (
                  <span className="text-red-500 font-medium">128%</span>
                )}{' '}
                in Q2 cohort.
              </div>

              <div className="mt-2 pt-2 border-t border-black/[0.04] flex items-center justify-between text-[9px] font-mono text-neutral-400">
                <span className="flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>Verified with SEC filing</span>
                </span>
                <span>0 Hallucinations</span>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div>
            <h3 className="font-heading font-semibold text-lg text-[#181F2F] tracking-tight">
              Get your facts right as you type
            </h3>
            <p className="font-body text-xs sm:text-sm text-neutral-600 leading-relaxed mt-2">
              Amethyst checks facts, tightens the message, and makes sure your work feels accurate, polished, and ready to share.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

// =========================================================================
// TIER 3: AMETHYST OS WORKSPACE & DEMO VIDEO PLAYER
// =========================================================================
export function AgentWorkspaceStage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(38); // Simulated progress percentage

  // Toggle playback simulation
  const handlePlayToggle = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Editorial Headline */}
      <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
        <InViewTitle
          text="A full workspace. Not just a chat window."
          variant="line"
          lines={["A full workspace.", "Not just a chat window."]}
          as="h2"
          className="font-heading font-normal text-4xl sm:text-6xl md:text-7xl leading-[1.04] tracking-[-0.035em] text-[#181F2F]"
        />
        <InViewTitle
          text="Your agent gets its own browser, email, terminal, file system, and task board — the same tools you'd give a new hire on day one."
          variant="blur"
          as="p"
          className="font-body text-sm sm:text-base md:text-lg text-[#181F2F]/75 leading-relaxed mt-5 max-w-2xl mx-auto"
        />
      </div>

      {/* Grand macOS/Amethyst OS Frame */}
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-6xl mx-auto rounded-[20px] sm:rounded-[24px] overflow-hidden border border-black/[0.12] shadow-[0_24px_70px_-12px_rgba(0,0,0,0.18)] bg-[#0E131F] relative"
      >
        
        {/* macOS Desktop Top Title Bar */}
        <div className="h-10 bg-[#161C2A] px-4 flex items-center justify-between border-b border-white/[0.08] select-none">
          {/* Traffic Light Buttons */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]/50" />
            <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]/50" />
            <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]/50" />
          </div>

          {/* Centered Window Title */}
          <div className="font-mono text-[11px] text-white/70 tracking-wide flex items-center gap-2">
            <span>amethyst-workspace-daemon</span>
            <span className="text-white/30">—</span>
            <span className="text-emerald-400 font-semibold">Online</span>
          </div>

          {/* Right System Indicators */}
          <div className="flex items-center gap-3 text-[10px] font-mono text-white/50">
            <span>Local Vault: Strict</span>
            <span>4K HDR</span>
          </div>
        </div>

        {/* Desktop Wallpaper Environment */}
        <div className="relative w-full p-4 sm:p-8 md:p-12 min-h-[460px] sm:min-h-[560px] flex items-center justify-center overflow-hidden">
          {/* High-craft wallpaper background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#0F1424] via-[#1B2238] to-[#2D1B4E] opacity-95" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-black/60 pointer-events-none" />

          {/* Ambient Purple Bloom behind the Video Player */}
          <div className={`absolute w-[600px] h-[360px] bg-[#873FFF]/25 rounded-full blur-[100px] transition-opacity duration-700 pointer-events-none ${
            isPlaying ? 'opacity-90 scale-105' : 'opacity-40 scale-100'
          }`} />

          {/* Flanking Floating Mini Tool Window 1: Terminal (Top Left) */}
          <div className="hidden lg:block absolute top-8 left-8 w-56 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 p-3 shadow-2xl font-mono text-[10px] text-white/80 pointer-events-none">
            <div className="flex items-center gap-1.5 text-white/40 mb-2 border-b border-white/10 pb-1">
              <Terminal className="w-3 h-3" />
              <span>terminal — zsh</span>
            </div>
            <div className="text-emerald-400">$ amethyst start --daemon</div>
            <div className="text-white/50">&gt; Kernel initialized</div>
            <div className="text-white/50">&gt; 5 Free Model Providers Ready</div>
          </div>

          {/* Flanking Floating Mini Tool Window 2: Task Kanban (Top Right) */}
          <div className="hidden lg:block absolute top-8 right-8 w-56 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 p-3 shadow-2xl font-mono text-[10px] text-white/80 pointer-events-none">
            <div className="flex items-center justify-between text-white/40 mb-2 border-b border-white/10 pb-1">
              <span>Task Board</span>
              <span className="text-emerald-400">3 Done</span>
            </div>
            <div className="space-y-1.5">
              <div className="bg-white/10 p-1.5 rounded text-[9px] text-white/90">
                ✓ Parse SEC 10-K tables
              </div>
              <div className="bg-white/10 p-1.5 rounded text-[9px] text-white/90">
                ✓ Run AST borrow checker
              </div>
            </div>
          </div>

          {/* Centerpiece 16:9 Video Player Container */}
          <div className="relative z-10 w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-black/80 aspect-video flex flex-col justify-between group">
            
            {/* Elegant Skeleton Grey Workspace Canvas */}
            <div className="absolute inset-0 bg-[#0B0F19] p-4 sm:p-6 flex flex-col justify-between overflow-hidden select-none">
              {/* Skeleton Top Window Header */}
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/20 animate-pulse" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/15 animate-pulse" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/15 animate-pulse" />
                  <div className="h-3 w-28 bg-white/15 rounded-md ml-2 animate-pulse" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-16 bg-white/10 rounded-md animate-pulse" />
                  <div className="h-3 w-20 bg-white/15 rounded-full animate-pulse" />
                </div>
              </div>

              {/* Skeleton Multi-Column Workspace Layout */}
              <div className="flex-1 grid grid-cols-12 gap-3 min-h-0">
                {/* Left Mini Sidebar Skeleton */}
                <div className="col-span-3 hidden sm:flex flex-col gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="h-2.5 w-16 bg-white/20 rounded animate-pulse" />
                  <div className="h-2 w-full bg-white/10 rounded animate-pulse mt-1" />
                  <div className="h-2 w-4/5 bg-white/10 rounded animate-pulse" />
                  <div className="h-2 w-3/4 bg-white/10 rounded animate-pulse" />
                  <div className="h-px bg-white/[0.06] my-1" />
                  <div className="h-2 w-12 bg-white/15 rounded animate-pulse" />
                  <div className="h-2 w-5/6 bg-white/10 rounded animate-pulse" />
                  <div className="h-2 w-2/3 bg-white/10 rounded animate-pulse" />
                </div>

                {/* Center Editor / Execution Buffer Skeleton */}
                <div className="col-span-12 sm:col-span-6 flex flex-col gap-2 p-3 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-1.5">
                    <div className="h-2.5 w-24 bg-white/20 rounded animate-pulse" />
                    <div className="h-2 w-12 bg-[#873FFF]/40 rounded animate-pulse" />
                  </div>
                  <div className="space-y-1.5 mt-1">
                    <div className="h-2 w-11/12 bg-white/15 rounded animate-pulse" />
                    <div className="h-2 w-3/4 bg-white/10 rounded animate-pulse" />
                    <div className="h-2 w-5/6 bg-white/10 rounded animate-pulse" />
                    <div className="h-2 w-2/3 bg-white/10 rounded animate-pulse" />
                    <div className="h-2 w-4/5 bg-white/10 rounded animate-pulse" />
                  </div>
                  <div className="mt-auto p-2 rounded-lg bg-black/40 border border-white/[0.06] flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400/80 animate-ping" />
                    <div className="h-2 w-32 bg-white/20 rounded animate-pulse" />
                  </div>
                </div>

                {/* Right Inspector / Vault Panel Skeleton */}
                <div className="col-span-3 hidden sm:flex flex-col gap-2 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="h-2.5 w-20 bg-white/20 rounded animate-pulse" />
                  <div className="h-10 w-full rounded-lg bg-white/[0.04] border border-white/[0.06] p-1.5 flex flex-col justify-between">
                    <div className="h-1.5 w-12 bg-white/20 rounded" />
                    <div className="h-1.5 w-20 bg-emerald-400/40 rounded" />
                  </div>
                  <div className="h-10 w-full rounded-lg bg-white/[0.04] border border-white/[0.06] p-1.5 flex flex-col justify-between">
                    <div className="h-1.5 w-14 bg-white/20 rounded" />
                    <div className="h-1.5 w-16 bg-[#873FFF]/40 rounded" />
                  </div>
                </div>
              </div>

              {/* Shimmer Ambient Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

              {/* Center Play Button Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#D5F278] hover:bg-[#c6e667] text-[#181F2F] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_35px_rgba(213,242,120,0.45)] cursor-pointer pointer-events-auto"
                  aria-label={isPlaying ? 'Pause Demo Video' : 'Play Demo Video'}
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  )}
                </button>
                <span className="font-mono text-[11px] text-white/80 tracking-wide mt-3 drop-shadow bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
                  {isPlaying ? 'Active Sandbox Live' : 'Click to Preview Amethyst Workspace'}
                </span>
              </div>
            </div>

            {/* Top Video Header Tag */}
            <div className="relative z-10 p-3 sm:p-4 flex items-center justify-between text-white/70 font-mono text-[10px]">
              <span className="bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                Amethyst OS 1.0 Demo
              </span>
              <span className="bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 text-emerald-400">
                4K 60FPS
              </span>
            </div>

            {/* Bottom Glassmorphic Control Bar */}
            <div className="relative z-10 p-3 sm:p-4 bg-gradient-to-t from-black/95 via-black/80 to-transparent flex flex-col gap-2">
              {/* Progress Scrubber */}
              <div
                className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer relative overflow-hidden group/bar"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const newPercent = Math.min(100, Math.max(0, (clickX / rect.width) * 100));
                  setProgress(newPercent);
                }}
              >
                <div
                  className="h-full bg-gradient-to-r from-[#873FFF] to-[#D5F278] rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Controls Row */}
              <div className="flex items-center justify-between text-white/80 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePlayToggle}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMuted(!isMuted)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                  <span className="text-[10px] text-white/50">
                    01:24 / 03:45
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-white/50">Amethyst Autonomous Engine</span>
                  <button
                    type="button"
                    className="hover:text-white transition-colors cursor-pointer"
                    aria-label="Fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>

      </motion.div>

      {/* Bottom Launch Button */}
      <div className="mt-8 sm:mt-12">
        <OrganicButton
          href="https://github.com/Wayn-Git/Amethyst"
          label="Launch Workspace"
          variantColor="amethyst"
          size="md"
          icon={<ArrowRight className="organic-icon stroke-[2] transition-transform duration-200 group-hover/organic:translate-x-1" />}
        />
      </div>
    </div>
  );
}

// =========================================================================
// MASTER SECTION COMPONENT
// =========================================================================
export default function AgentWorkspaceSection() {
  return (
    <section
      id="how-it-works"
      className="relative w-full bg-[#F7F7F5] py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 border-t border-black/[0.06]"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-24 sm:gap-32">
        {/* Tier 1: The Brain — Reason Before Act */}
        <AgentThoughtEngine />

        {/* Tier 2: The Capability Pillars */}
        <AgentPillarsGrid />

        {/* Tier 3: The OS Workspace & Cinematic Demo Video */}
        <AgentWorkspaceStage />
      </div>
    </section>
  );
}
