import { useState } from 'react';
import {
  Award,
  BatteryCharging,
  CheckCircle2,
  FileText,
  FlaskConical,
  Layers,
  Mic,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import mosaicBoardImg from '../assets/mosaic/board.png';
import mosaicLandingImg from '../assets/mosaic/landing_page.png';

/* ============================================================================
   01 — BOARDROOM AI (Royal Indigo -> Violet -> Electric Blue)
   ============================================================================ */
const ADVISORS = [
  {
    role: 'CTO',
    color: '#60A5FA',
    focus: 'Technical Architecture & Feasibility',
    insight: 'Evaluates system architecture, build complexity, and infrastructure bottlenecks.',
  },
  {
    role: 'CFO',
    color: '#34D399',
    focus: 'Unit Economics & Viability',
    insight: 'Stress-tests pricing assumptions, cost structure, and capital efficiency.',
  },
  {
    role: 'CMO',
    color: '#F472B6',
    focus: 'Positioning & Market Pull',
    insight: 'Challenges differentiation, ICP clarity, and go-to-market narrative.',
  },
  {
    role: 'CPO',
    color: '#A78BFA',
    focus: 'User Value & Product Scope',
    insight: 'Examines core workflow friction, retention loops, and MVP scope.',
  },
  {
    role: 'LEGAL',
    color: '#FBBF24',
    focus: 'Compliance & IP Boundaries',
    insight: 'Flags regulatory exposure, data privacy obligations, and licensing risks.',
  },
  {
    role: 'RISK',
    color: '#FB7185',
    focus: 'Blind Spots & Failure Modes',
    insight: 'Surfaces single points of failure and hidden execution dependencies.',
  },
];

export function BoardroomPreview() {
  const [selected, setSelected] = useState(0);
  const active = ADVISORS[selected];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="relative overflow-hidden rounded-2xl border border-indigo-400/25 bg-gradient-to-br from-[#1B1742] via-[#121633] to-[#0B172A] p-5 transition-transform duration-500 group-hover:scale-[1.006] sm:p-6 lg:col-span-7">
        <div
          className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full opacity-35 blur-3xl"
          style={{ background: 'radial-gradient(circle, #818CF8, #C084FC 55%, transparent)' }}
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-300/30 bg-indigo-400/15 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-indigo-200">
            <Users className="h-3.5 w-3.5" />
            EXECUTIVE COUNCIL STAGE
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] text-sky-300">
            GOOGLE ADK · GEMINI · PYDANTIC
          </span>
        </div>

        <div className="relative z-10 mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {ADVISORS.map((adv, idx) => {
            const isSel = selected === idx;
            return (
              <button
                key={adv.role}
                type="button"
                onClick={() => setSelected(idx)}
                className={`rounded-xl border px-2.5 py-3 text-center font-mono text-xs font-bold transition-all duration-200 ${
                  isSel
                    ? 'scale-105 bg-white text-[#080808] shadow-[0_0_24px_rgba(129,140,248,0.45)]'
                    : 'border-white/15 bg-black/35 text-white/80 hover:border-white/40 hover:bg-black/55'
                }`}
                style={isSel ? { borderColor: adv.color } : undefined}
              >
                <span
                  className="mx-auto mb-1.5 block h-1.5 w-5 rounded-full"
                  style={{ backgroundColor: adv.color }}
                />
                {adv.role}
              </button>
            );
          })}
        </div>

        <div className="relative z-10 mt-5 rounded-2xl border border-white/15 bg-black/45 p-4 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] tracking-[0.18em]" style={{ color: active.color }}>
              {active.role} BRANCH -&gt; CEO DISCUSSION -&gt; SYNTHESIS
            </span>
            <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[9px] text-indigo-200">
              FUND / PILOT / PASS
            </span>
          </div>
          <div className="mt-2 font-display text-base font-bold text-white sm:text-lg">
            {active.focus}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-indigo-100/80 sm:text-sm">
            {active.insight}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        <div className="relative overflow-hidden rounded-2xl border border-purple-400/25 bg-gradient-to-br from-[#231438] via-[#17122B] to-[#0E0E18] p-5">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-purple-200">
            <FileText className="h-3.5 w-3.5 text-purple-300" />
            BOARD REPORT &amp; MEDIATION
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-purple-100/85 sm:text-sm">
            `PlannerAgent` routes required seats concurrently on isolated ADK branches, resolves
            conflicts via `BoardroomDiscussionCoordinator`, and exports ReportLab PDF reports.
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-sky-400/25 bg-gradient-to-br from-[#0E213A] to-[#0B1222] p-5">
          <div className="font-mono text-[10px] tracking-[0.18em] text-sky-300">
            CAPSTONE &amp; DEMO REPLAY
          </div>
          <div className="mt-2 text-sm font-semibold text-white">
            Kaggle AI Agents Capstone · Streamlit Scene UI
          </div>
          <div className="mt-2 font-mono text-[10px] text-sky-200/75">
            PYTHON 3.11 · GOOGLE ADK · GEMINI · STREAMLIT · REPORTLAB
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   02 — PREFLIGHT: Merchant Trust Passport (Cyan -> Emerald -> Cobalt)
   ============================================================================ */
type Verdict = 'CLEAR' | 'REVIEW' | 'BLOCK';

const VERDICT_DETAILS: Record<
  Verdict,
  { accent: string; gradient: string; sig: string; freshness: string; outcome: string }
> = {
  CLEAR: {
    accent: '#2DD4BF',
    gradient: 'from-[#072A2E] via-[#0B1D2E] to-[#091322]',
    sig: 'Ed25519 Signature Verified',
    freshness: '90d Baseline + 30d Recent Window OK',
    outcome: 'Merchant cleared for autonomous purchase; auditId trace recorded.',
  },
  REVIEW: {
    accent: '#FBBF24',
    gradient: 'from-[#2D1F08] via-[#1C1618] to-[#11121B]',
    sig: 'Ed25519 Signature Verified',
    freshness: 'LOW_EVIDENCE (< 50 txns)',
    outcome: 'Human approval required before agent execution proceeds.',
  },
  BLOCK: {
    accent: '#FB7185',
    gradient: 'from-[#330F1B] via-[#1E101C] to-[#100D17]',
    sig: 'RECENT_LOW_FULFILLMENT / INVALID_CREDENTIAL',
    freshness: '30d Fulfillment < 80% or Tampered Proof',
    outcome: 'Pre-flight check halted transaction; risk flags & reasons logged.',
  },
};

export function PreflightPreview() {
  const [verdict, setVerdict] = useState<Verdict>('CLEAR');
  const details = VERDICT_DETAILS[verdict];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div
        className={`relative overflow-hidden rounded-2xl border border-cyan-400/25 bg-gradient-to-br ${details.gradient} p-5 transition-all duration-300 sm:p-6 lg:col-span-7`}
      >
        <div
          className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full opacity-30 blur-3xl transition-colors duration-300"
          style={{ backgroundColor: details.accent }}
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span
            className="font-mono text-[10px] tracking-[0.18em]"
            style={{ color: details.accent }}
          >
            MERCHANT TRUST PASSPORT // POLICY PIPELINE
          </span>
          <div className="flex gap-1.5">
            {(['CLEAR', 'REVIEW', 'BLOCK'] as Verdict[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVerdict(v)}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold transition ${
                  verdict === v
                    ? 'bg-black/50 text-white'
                    : 'border-white/15 bg-black/25 text-white/65 hover:text-white'
                }`}
                style={
                  verdict === v
                    ? { borderColor: VERDICT_DETAILS[v].accent, color: VERDICT_DETAILS[v].accent }
                    : undefined
                }
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/15 bg-black/40 p-3.5">
            <div className="font-mono text-[9px] text-cyan-300/80">01 · DISCOVER</div>
            <div className="mt-1.5 text-xs font-semibold text-white">
              Intent Parse &amp; Merchant Discovery
            </div>
          </div>

          <div className="rounded-xl border border-white/15 bg-black/40 p-3.5">
            <div className="font-mono text-[9px] text-cyan-300/80">02 · VERIFY</div>
            <div className="mt-1.5 text-xs font-semibold text-white">{details.sig}</div>
          </div>

          <div
            className="rounded-xl border bg-black/55 p-3.5"
            style={{ borderColor: `${details.accent}88` }}
          >
            <div
              className="flex items-center justify-between font-mono text-[9px]"
              style={{ color: details.accent }}
            >
              <span>03 · DECIDE</span>
              {verdict === 'CLEAR' ? (
                <ShieldCheck className="h-4 w-4" />
              ) : (
                <ShieldAlert className="h-4 w-4" />
              )}
            </div>
            <div className="mt-1 font-display text-xl font-black" style={{ color: details.accent }}>
              {verdict}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        <div className="rounded-2xl border border-teal-400/20 bg-gradient-to-br from-[#0A1E24] to-[#0A1018] p-5">
          <div className="font-mono text-[10px] tracking-[0.18em] text-teal-300">
            EVIDENCE &amp; RISK SIGNAL
          </div>
          <div className="mt-2 text-sm font-semibold text-white">{details.freshness}</div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{details.outcome}</p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-blue-400/20 bg-gradient-to-br from-[#0B172B] to-[#0A0F1A] p-5">
          <div className="font-mono text-[10px] tracking-[0.18em] text-blue-300">
            MODULAR BACKEND
          </div>
          <p className="mt-2 text-xs text-slate-300">
            Express REST API (`/api/agent/execute`, `/api/preflight/check`, `/api/credentials/tamper`)
            with Ed25519 verification &amp; 5 standalone test suites.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   03 — COGNILAB: 6-Stage Sequential Multi-Agent Research Lab
   ============================================================================ */
const LAB_STAGES = [
  { code: '01', name: 'Research', sub: 'Problem Scope', color: '#C084FC' },
  { code: '02', name: 'Hypothesis', sub: 'Deterministic Gate', color: '#60A5FA' },
  { code: '03', name: 'Resources', sub: 'Hugging Face Hub', color: '#F472B6' },
  { code: '04', name: 'Experiment', sub: 'scikit-learn', color: '#34D399' },
  { code: '05', name: 'Critic & Report', sub: 'Analysis + Final', color: '#22D3EE' },
];

export function CogniLabPreview() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="relative overflow-hidden rounded-2xl border border-fuchsia-400/25 bg-gradient-to-br from-[#24103B] via-[#1B1233] to-[#0C172C] p-5 sm:p-6 lg:col-span-7">
        <div
          className="pointer-events-none absolute -top-16 left-1/3 h-48 w-48 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #D946EF, #7C3AED 60%, transparent)' }}
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/30 bg-fuchsia-400/15 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-fuchsia-200">
            <FlaskConical className="h-3.5 w-3.5" />
            SEQUENTIAL RESEARCH PIPELINE
          </span>
          <span className="font-mono text-[10px] text-cyan-300">AZURE AI FOUNDRY · FASTAPI</span>
        </div>

        <div className="relative z-10 mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {LAB_STAGES.map((stage) => (
            <div
              key={stage.code}
              className="rounded-xl border border-white/15 bg-black/40 p-3 backdrop-blur-sm"
            >
              <div className="font-mono text-[9px]" style={{ color: stage.color }}>
                STAGE {stage.code}
              </div>
              <div className="mt-1 text-xs font-bold text-white">{stage.name}</div>
              <div className="mt-0.5 font-mono text-[9px] text-slate-300">{stage.sub}</div>
            </div>
          ))}
        </div>

        <p className="relative z-10 mt-4 text-xs leading-relaxed text-purple-100/85 sm:text-sm">
          FastAPI (`/api/research`) + React/TypeScript dossier UI orchestrating `pipeline.py`
          with deterministic hypothesis validation, Hugging Face Hub discovery, and scikit-learn runs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
        <div className="rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-[#0F2622] to-[#0B1218] p-5">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            VERIFIED IMPLEMENTATION
          </div>
          <p className="mt-2 text-xs leading-relaxed text-emerald-50/85">
            `validator.py` enforces 5 top-level keys &amp; 10 experiment fields before `agent_3`
            executes baseline vs. treatment models via HTTP or `in_process` fallback.
          </p>
        </div>

        <div className="rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#0F1B33] to-[#0B0E18] p-5">
          <div className="font-mono text-[10px] tracking-[0.18em] text-sky-300">
            RESEARCH DOSSIER UI
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Dedicated React/TypeScript dossier components for Hypothesis, Resources, Execution
            Metrics, Analysis Critique, Limitations, and Final Report.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   04 — AUREN: EV Battery Health & Degradation Intelligence (In Development)
   ============================================================================ */
export function AurenPreview() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="relative overflow-hidden rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-[#062436] via-[#0B1C3A] to-[#131230] p-5 sm:p-6 lg:col-span-7">
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #22D3EE, #3B82F6 60%, transparent)' }}
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/15 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-cyan-200">
            <BatteryCharging className="h-3.5 w-3.5" />
            EV BATTERY HEALTH RESEARCH
          </span>
          <span className="rounded-full border border-amber-300/35 bg-amber-400/15 px-2.5 py-0.5 font-mono text-[10px] text-amber-200">
            IN DEVELOPMENT
          </span>
        </div>

        <div className="relative z-10 mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            {
              stage: '01 · TELEMETRY',
              title: 'Cycle & Thermal Signals',
              desc: 'Exploring voltage, current, temperature & capacity fade curves.',
            },
            {
              stage: '02 · MODELING',
              title: 'Degradation Patterns',
              desc: 'Evaluating ML approaches for State of Health (SoH) analysis.',
            },
            {
              stage: '03 · INSIGHTS',
              title: 'Lifecycle Clarity',
              desc: 'Surfacing interpretable battery health indicators.',
            },
          ].map((item) => (
            <div key={item.stage} className="rounded-xl border border-white/15 bg-black/40 p-3.5">
              <div className="font-mono text-[9px] text-cyan-300">{item.stage}</div>
              <div className="mt-1 text-xs font-bold text-white">{item.title}</div>
              <p className="mt-1 text-[11px] leading-relaxed text-sky-100/75">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-blue-400/25 bg-gradient-to-br from-[#0B1730] to-[#0B0E18] p-5 lg:col-span-5">
        <div>
          <div className="font-mono text-[10px] tracking-[0.18em] text-sky-300">
            CASE STUDY PENDING REPO UPLOAD
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
            Auren is actively in development and has not yet been uploaded to GitHub. Its full
            case study and repository link will be published once the codebase is pushed.
          </p>
        </div>
        <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] text-cyan-200/80">
          PYTHON · MACHINE LEARNING · DATA ANALYSIS · EV TELEMETRY
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   05 — CALL-IT-DONE: Dual-Interface Meeting Companion (Amber -> Coral -> Rose)
   ============================================================================ */
export function CallItDonePreview() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="relative overflow-hidden rounded-2xl border border-orange-400/25 bg-gradient-to-br from-[#35170B] via-[#27111A] to-[#130D1B] p-5 sm:p-6 lg:col-span-7">
        <div
          className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #FB923C, #EC4899 65%, transparent)' }}
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-300/30 bg-orange-400/15 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-orange-200">
            <Mic className="h-3.5 w-3.5" />
            CHROME EXTENSION + EXPRESS PORTAL
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-0.5 font-mono text-[10px] font-semibold text-amber-200">
            <Award className="h-3 w-3" />
            HACKINDIA 2025 · TOP 5
          </span>
        </div>

        <div className="relative z-10 mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/15 bg-black/40 p-4">
            <div className="font-mono text-[10px] text-orange-300">CHROME EXTENSION (MV3)</div>
            <p className="mt-1.5 text-xs leading-relaxed text-orange-50/85">
              Records live audio via `MediaRecorder`, transcribes via Azure Whisper, caches in
              `chrome.storage.local`, and pushes to Google Sheets / Notion helpers.
            </p>
          </div>
          <div className="rounded-xl border border-white/15 bg-black/40 p-4">
            <div className="font-mono text-[10px] text-rose-300">NODE / EXPRESS PORTAL</div>
            <p className="mt-1.5 text-xs leading-relaxed text-rose-50/85">
              Extracts audio from uploaded videos (`ffmpeg`), generates GPT-4o summaries &amp;
              topics, syncs to Notion, and generates 10-question MCQs (`/generate_quiz`).
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-rose-400/20 bg-gradient-to-br from-[#23101B] to-[#100D14] p-5 lg:col-span-5">
        <div>
          <div className="font-mono text-[10px] tracking-[0.18em] text-rose-300">
            TEAM SHE CODES · HACKINDIA 2025
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            Built as a 3-member hackathon team (Tvisha, Poorvika, Pawni-26), uniting live audio
            capture with automated Whisper transcription, GPT-4o notes, and Notion sync.
          </p>
        </div>
        <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] text-orange-200/80">
          MV3 EXTENSION · EXPRESS 5 · AZURE WHISPER · GPT-4O · NOTION
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   06 — MOSAIC: Real Screenshots of AI Visual Thinking Workspace
   ============================================================================ */
export function MosaicPreview() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="relative overflow-hidden rounded-2xl border border-violet-400/25 bg-gradient-to-br from-[#23153E] via-[#131C3A] to-[#0E1726] p-4 sm:p-5 lg:col-span-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-violet-400/15 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-violet-200">
            <Layers className="h-3.5 w-3.5" />
            REAL WORKSPACE SCREENSHOTS
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            OPENAI BUILD WEEK 2026 · SOLO
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-white/15 bg-black/40">
            <img
              src={mosaicBoardImg}
              alt="Mosaic interactive React Flow thinking board"
              loading="lazy"
              className="h-44 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="overflow-hidden rounded-xl border border-white/15 bg-black/40">
            <img
              src={mosaicLandingImg}
              alt="Mosaic journal landing page"
              loading="lazy"
              className="h-44 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#101C32] to-[#0D101B] p-5 lg:col-span-4">
        <div>
          <div className="font-mono text-[10px] tracking-[0.18em] text-sky-300">
            VISUAL THINKING ENGINE
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            Next.js 15 + React Flow workspace powered by GPT-5.6 JSON output—turning decision prompts
            into 6–10 connected paper tiles, append-only follow-up branches, and per-tile notebooks.
          </p>
        </div>
        <div className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] text-violet-200/80">
          NEXT.JS 15 · REACT FLOW · TYPESCRIPT · OPENAI RESPONSES API
        </div>
      </div>
    </div>
  );
}
