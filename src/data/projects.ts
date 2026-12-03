import mosaicBoardImg from '../assets/mosaic/board.png';
import mosaicDashboardImg from '../assets/mosaic/dashboard.png';
import mosaicLandingImg from '../assets/mosaic/landing_page.png';
import mosaicNotebookImg from '../assets/mosaic/notebook.png';

export type ProjectId =
  | 'boardroom-ai'
  | 'preflight'
  | 'cognilab'
  | 'auren'
  | 'call-it-done'
  | 'mosaic';

export interface ArchitectureNode {
  id: string;
  layer: string;
  title: string;
  tech: string;
  summary: string;
  sourcePath: string;
  outputsTo?: string[];
}

export interface ProjectScreenshot {
  src: string;
  caption: string;
  alt: string;
}

export interface ProjectCaseStudyData {
  slug: string;
  heroSummary: string;
  overview: {
    whatItDoes: string;
    problemAddressed: string;
    targetUsers: string;
    whyBuilt: string;
  };
  problemStatement: string;
  solution: {
    summary: string;
    capabilities: string[];
  };
  architecture: {
    intro: string;
    flowSummary: string;
    nodes: ArchitectureNode[];
  };
  technicalImplementation: Array<{
    title: string;
    detail: string;
  }>;
  myContributions: {
    teamContext: string;
    points: string[];
  };
  challengesAndDecisions: Array<{
    challenge: string;
    decision: string;
  }>;
  results: string[];
  futureScope: string[];
  screenshots?: ProjectScreenshot[];
}

export interface FeaturedProject {
  id: ProjectId;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  status: string;
  achievementBadge?: string;
  stack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  hasCaseStudy: boolean;
  caseStudy?: ProjectCaseStudyData;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'boardroom-ai',
    number: '01',
    title: 'BOARDROOM AI',
    category: 'Multi-Agent AI · Decision Intelligence',
    tagline: 'Before you build, face the board.',
    description:
      'An AI executive boardroom that pressure-tests startup and product ideas. A custom ADK PlannerAgent dispatches up to six specialist executives—CTO, CFO, CMO, CPO, Legal, and Risk—in isolated branches, runs a CEO-mediated contradiction discussion, and synthesizes a FUND, PILOT, or PASS verdict.',
    status: 'Kaggle AI Agents Capstone',
    achievementBadge: 'Kaggle AI Agents Capstone',
    stack: ['Python 3.11', 'Google ADK', 'Gemini', 'Pydantic', 'Streamlit', 'ReportLab'],
    githubUrl: 'https://github.com/Tvisha-tech88/BoardroomAI',
    hasCaseStudy: true,
    caseStudy: {
      slug: 'boardroom-ai',
      heroSummary:
        'A five-phase multi-agent decision engine built on Google ADK and Gemini that evaluates startup ideas through isolated C-suite critique, CEO-mediated contradiction resolution, and typed Pydantic verdicts.',
      overview: {
        whatItDoes:
          'BoardroomAI takes a raw startup or product submission, enriches ambiguities, routes the idea to the relevant specialist executives, resolves cross-functional contradictions through a CEO discussion phase, and produces a structured FUND, PILOT, or PASS recommendation with a downloadable PDF board report.',
        problemAddressed:
          'Single-prompt LLM brainstorming tends to be agreeable and flattens real tension between engineering feasibility, unit economics, legal exposure, and product value.',
        targetUsers:
          'Founders, student builders, and product teams wanting structured multi-perspective stress-testing before investing engineering time.',
        whyBuilt:
          'Built as a capstone project for the Kaggle AI Agents course to explore deterministic Pydantic handoffs and hub-and-spoke agent isolation in Google ADK.',
      },
      problemStatement:
        'When founders ask a single conversational model to critique an idea, the model often blends optimistic marketing narratives with surface-level risk disclaimers—hiding concrete trade-offs between technical cost, compliance constraints, and customer demand.',
      solution: {
        summary:
          'Implemented a five-phase orchestration pipeline driven by a custom Google ADK BaseAgent (`PlannerAgent`), separating enrichment, routing, isolated specialist critique, conflict mediation, and final executive synthesis.',
        capabilities: [
          'Six specialized executive agents (CTO, CFO, CMO, CPO, Legal, Risk) backed by centralized prompts in `boardroom/config/prompts.py`.',
          'Strict Pydantic schema validation (`IdeaSubmission`, `EnrichedIdea`, `BoardPlan`, `ExecutiveReport`, `BoardRecommendation`) between every phase.',
          'CEO-mediated discussion loop (`BoardroomDiscussionCoordinator`) that catches contradictions across executive reports and triggers targeted revisions.',
          'Cinematic Streamlit frontend (`frontend/app.py`) with live meeting progress, canned no-API-key demo replay (`frontend/demo_data.py`), and `reportlab` PDF export (`boardroom/reporting.py`).',
        ],
      },
      architecture: {
        intro:
          'BoardroomAI avoids static `SequentialAgent`/`ParallelAgent` wiring because selecting which executives convene is itself a runtime per-idea decision.',
        flowSummary:
          'Streamlit UI -> run_boardroom() -> IdeaValidator -> BoardRouter -> Branched Executive Panel (CTO/CFO/CMO/CPO/Legal/Risk) -> CEO Discussion Coordinator -> CEO Synthesis & PDF Report',
        nodes: [
          {
            id: 'ui',
            layer: 'Presentation',
            title: 'Streamlit Scene State Machine',
            tech: 'Streamlit · frontend/app.py',
            summary:
              'Drives `intro -> presenting -> meeting -> decision -> report` using a single `st.empty()` container and supports an offline demo replay path.',
            sourcePath: 'frontend/app.py',
            outputsTo: ['service'],
          },
          {
            id: 'service',
            layer: 'Orchestration',
            title: 'PlannerAgent (5-Phase BaseAgent)',
            tech: 'Google ADK · asyncio',
            summary:
              'Runs `idea_validator` and `board_router` sequentially, then dispatches selected executives via `asyncio.gather` on isolated `InvocationContext.branch` copies.',
            sourcePath: 'boardroom/agents/planner.py',
            outputsTo: ['executives', 'discussion'],
          },
          {
            id: 'executives',
            layer: 'Specialist Panel',
            title: 'CTO · CFO · CMO · CPO · Legal · Risk',
            tech: 'LlmAgent · ExecutiveReport',
            summary:
              'Each seat inherits `BaseExecutiveAgent`, runs on its own branch so executives never see peer outputs prematurely, and emits a validated `ExecutiveReport`.',
            sourcePath: 'boardroom/agents/executives/registry.py',
            outputsTo: ['discussion'],
          },
          {
            id: 'discussion',
            layer: 'Conflict Mediation',
            title: 'BoardroomDiscussionCoordinator',
            tech: 'Gemini · BoardroomDiscussion',
            summary:
              'Reads all branch-tagged reports from session state, surfaces direct contradictions, and mediates targeted revision turns before synthesis.',
            sourcePath: 'boardroom/agents/discussion.py',
            outputsTo: ['ceo'],
          },
          {
            id: 'ceo',
            layer: 'Synthesis & Output',
            title: 'CEO Agent & PDF Reporting',
            tech: 'Pydantic · ReportLab · Optional Supabase',
            summary:
              'Produces `BoardRecommendation` (`FUND / PILOT / PASS`), exports formatted PDF reports, and optionally persists sessions to Supabase.',
            sourcePath: 'boardroom/agents/ceo.py',
          },
        ],
      },
      technicalImplementation: [
        {
          title: 'Custom ADK BaseAgent & Context Branch Isolation',
          detail:
            'Instead of deprecated `SequentialAgent`/`ParallelAgent`, `PlannerAgent._run_async_impl` clones `InvocationContext` with branch names `planner.<executive>` so specialists remain blind to peer reports while `discussion` and `ceo` (empty branch) read all outputs.',
        },
        {
          title: 'Rate-Limit-Safe Concurrent Dispatch',
          detail:
            'Phase 3 uses `asyncio.gather` with a staggered 1.5s start offset per selected executive and `tenacity` retry logic to prevent Gemini free-tier burst throttling without losing parallel throughput.',
        },
        {
          title: 'Typed Invariants & Clean Registry Extensibility',
          detail:
            'All system prompts live in `boardroom/config/prompts.py`, and every agent response is parsed into Pydantic models (`boardroom/models/`) before advancing. Adding a new seat requires only subclassing `BaseExecutiveAgent` and registering it.',
        },
      ],
      myContributions: {
        teamContext: 'Solo project — authored by Tvisha Bansal (`4a92276`).',
        points: [
          'Designed the five-phase `PlannerAgent` orchestration architecture and hub-and-spoke branch isolation pattern.',
          'Implemented all six executive seats (`CTO`, `CFO`, `CMO`, `CPO`, `Legal`, `Risk`), the CEO discussion coordinator, and Pydantic data models.',
          'Built the Streamlit scene-based UI, canned demo replay (`demo_data.py`), ReportLab PDF export, and pytest/ruff/mypy test setup.',
        ],
      },
      challengesAndDecisions: [
        {
          challenge: 'Simultaneous 6-agent bursts triggered Gemini free-tier 429 throttling.',
          decision:
            'Added staggered `1.5s` dispatch spacing inside `PlannerAgent._staggered` alongside `tenacity` retries and clear missing-key error handling.',
        },
        {
          challenge: 'Progressive Streamlit reruns left stale form widgets visible under paced meeting updates.',
          decision:
            'Consolidated scene rendering into a single `st.empty()` placeholder so stage transitions replace the full page tree cleanly.',
        },
      ],
      results: [
        'Completed as a Kaggle AI Agents capstone submission with full end-to-end pipeline, canned demo replay mode, and PDF report export.',
        'Includes mirrored `pytest` test suites (`tests/test_agents`, `tests/test_models`, `tests/test_config`, `tests/test_reporting.py`, `tests/test_service.py`) plus `ruff` and `mypy --strict` tooling.',
      ],
      futureScope: [
        'Streaming partial executive outputs incrementally into the live Streamlit scene instead of batch-then-yield.',
        'Enabling live Supabase session history retrieval by default in hosted deployments.',
      ],
    },
  },
  {
    id: 'preflight',
    number: '02',
    title: 'PREFLIGHT',
    category: 'Merchant Trust Passport · Agentic FinTech Infrastructure',
    tagline: "Don't let an agent pay blind.",
    description:
      'A transaction-level trust and verification checkpoint for autonomous AI agents. Separates continuous merchant trust from deterministic policy clearance by combining intent parsing, 90/30-day evidence analysis, Ed25519 cryptographic credentials, and CLEAR / REVIEW / BLOCK decisions.',
    status: 'Working Full-Stack Prototype',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'Ed25519 (Node crypto)', 'REST API'],
    githubUrl: 'https://github.com/Tvisha-tech88/preflight',
    hasCaseStudy: true,
    caseStudy: {
      slug: 'preflight',
      heroSummary:
        'A Merchant Trust Passport and pre-execution decision engine that verifies signed Ed25519 merchant credentials, evaluates fresh transaction evidence, and outputs auditable CLEAR, REVIEW, or BLOCK verdicts.',
      overview: {
        whatItDoes:
          'Preflight sits between an AI agent’s purchasing intent and money movement. It parses natural-language requests, discovers matching merchants, issues and cryptographically verifies Ed25519 merchant credentials, computes a weighted trust score, evaluates recent risk deterioration, and enforces explicit CLEAR / REVIEW / BLOCK policy decisions.',
        problemAddressed:
          'As AI agents begin searching, comparing, and initiating purchases autonomously, traditional checkout flows cannot verify whether a merchant’s recent fulfillment and dispute behavior still warrants trust.',
        targetUsers:
          'Agentic commerce developers, payment infrastructure teams, and safety systems needing pre-execution merchant verification with human-readable audit trails.',
        whyBuilt:
          'Built to demonstrate a key FinTech security boundary: a merchant with valid credentials or high historical reputation can still be blocked if recent 30-day evidence shows sharp deterioration.',
      },
      problemStatement:
        'Standard payment authorization asks "Are the payment credentials valid?"—not "Should an autonomous agent be allowed to buy from this merchant right now?" Binary allowlists and static reputation scores miss recent fulfillment drops, low-evidence newcomers, and tampered merchant claims.',
      solution: {
        summary:
          'Designed a modular Express backend (`server/src/`) and React/Vite decision dashboard (`client/src/`) implementing a four-stage checkpoint: Discover -> Verify -> Evaluate -> Decide.',
        capabilities: [
          'Intent parser (`intentParser.js`) extracting category and spending constraints from natural-language agent messages.',
          'Evidence engine (`evidenceEngine.js`) computing 90-day baseline metrics and 30-day `recentEvidence` windows (`fulfillmentRate`, `refundRate`, `disputeRate`).',
          'Ed25519 credential issuer & verifier (`credentialIssuer.js`, `credentialVerifier.js`, `keyManager.js`) signing claims before proof attachment and rejecting tampered payloads.',
          'Deterministic policy engine (`policyEngine.js`) and explainable trust engine (`trustEngine.js`) generating risk flags, human-readable reasons, and unique `auditId` traces.',
        ],
      },
      architecture: {
        intro:
          'The React frontend communicates over REST with a modular Node.js/Express verification backend where cryptographic validation acts as a hard security boundary before policy evaluation.',
        flowSummary:
          'React Dashboard -> POST /api/agent/execute or /api/preflight/check -> IntentParser -> EvidenceEngine -> Ed25519 Verifier (Security Boundary) -> TrustEngine & PolicyEngine -> CLEAR / REVIEW / BLOCK + Audit ID',
        nodes: [
          {
            id: 'client',
            layer: 'Frontend',
            title: 'React + Vite Decision Dashboard',
            tech: 'React · Vite · SVG Trust Visuals',
            summary:
              'Submits agent purchase requests, visualizes multi-stage Preflight execution transitions, inspects merchant network profiles, and displays CLEAR/REVIEW/BLOCK traces.',
            sourcePath: 'client/src/App.jsx',
            outputsTo: ['api'],
          },
          {
            id: 'api',
            layer: 'API & Intent',
            title: 'Express Router & Intent Parser',
            tech: 'Node.js · Express · intentParser.js',
            summary:
              'Exposes `/api/agent/execute`, `/api/preflight/check`, `/api/merchants`, and `/api/credentials/*`; parses natural-language intent into merchant category & max amount.',
            sourcePath: 'server/src/app.js',
            outputsTo: ['evidence'],
          },
          {
            id: 'evidence',
            layer: 'Telemetry',
            title: 'Evidence & Trust Engines',
            tech: 'evidenceEngine.js · trustEngine.js',
            summary:
              'Aggregates 90-day transaction history alongside 30-day `recentEvidence` and computes an explainable score from history (25), fulfillment (25), disputes (25), and refunds (15).',
            sourcePath: 'server/src/services/evidenceEngine.js',
            outputsTo: ['crypto'],
          },
          {
            id: 'crypto',
            layer: 'Security Boundary',
            title: 'Ed25519 Credential Issuer & Verifier',
            tech: 'Node crypto · Ed25519 · SPKI PEM',
            summary:
              'Signs `PreflightMerchantCredential` payloads with Ed25519 and verifies signatures before policy runs; includes `/api/credentials/tamper` to prove tampering detection.',
            sourcePath: 'server/src/credentials/credentialVerifier.js',
            outputsTo: ['policy'],
          },
          {
            id: 'policy',
            layer: 'Decision Layer',
            title: 'Deterministic Policy Engine',
            tech: 'policyEngine.js · Audit ID',
            summary:
              'Evaluates thresholds (`LOW_EVIDENCE`, `RECENT_LOW_FULFILLMENT`, `HIGH_DISPUTE_RATE`) to emit `CLEAR`, `REVIEW`, or `BLOCK` with explicit reasons and `auditId`.',
            sourcePath: 'server/src/services/policyEngine.js',
          },
        ],
      },
      technicalImplementation: [
        {
          title: 'Cryptographic Tampering Boundary',
          detail:
            '`credentialIssuer.js` serializes claims into `PreflightMerchantCredential` and signs them using an Ed25519 private key before appending the `proof` block. Any post-issuance mutation (demonstrated via `POST /api/credentials/tamper` and `testTampering.js`) fails `verifyCredential` and forces an immediate `BLOCK` with `INVALID_CREDENTIAL`.',
        },
        {
          title: 'Separating Historical Trust from Transaction Clearance',
          detail:
            '`trustEngine.js` scores overall merchant reputation (`HIGH` >= 85, `MEDIUM` >= 65), while `policyEngine.js` inspects 30-day `recentEvidence` separately so a historically strong merchant (`FlashBuy`, Trust 88) is still blocked if recent fulfillment drops below 80%.',
        },
        {
          title: 'Modular Component & Endpoint Separation',
          detail:
            'Evidence calculation, credential signing/verification, trust scoring, and policy rules live in independent modules so merchant policies can evolve without modifying credential or parsing logic.',
        },
      ],
      myContributions: {
        teamContext: 'Independent project — designed and built solely by Tvisha Bansal.',
        points: [
          'Architected the 5-part modular Express backend (`intentParser`, `evidenceEngine`, `trustEngine`, `policyEngine`, and Ed25519 credential modules).',
          'Implemented Ed25519 credential issuance, signature verification, and the `/api/credentials/tamper` verification demo.',
          'Built the React + Vite frontend (`client/src/App.jsx`) and wrote standalone verification scripts (`testAgent.js`, `testCredential.js`, `testPolicy.js`, `testPreflight.js`, `testTampering.js`).',
        ],
      },
      challengesAndDecisions: [
        {
          challenge: 'Preventing high historical trust scores from masking sudden merchant degradation.',
          decision:
            'Computed separate 90-day and 30-day windows inside `evidenceEngine.js` and gave `RECENT_LOW_FULFILLMENT` flags override authority in `policyEngine.js`.',
        },
        {
          challenge: 'Making automated policy outcomes inspectable rather than opaque.',
          decision:
            'Paired every decision with `auditId`, `risk.flags`, human-readable `reasons`, and explicit `action.requiresHumanApproval` flags.',
        },
      ],
      results: [
        'Verified core verification flow across 5 standalone test scripts (`testAgent.js`, `testCredential.js`, `testPolicy.js`, `testPreflight.js`, `testTampering.js`) covering valid transactions, low-evidence `REVIEW`, recent-decline `BLOCK`, and signature tampering.',
        'Demonstrates 4 distinct merchant profiles (`Nova Electronics` CLEAR, `TamperedMart` tamper-test, `NewCart` REVIEW, `FlashBuy` BLOCK).',
      ],
      futureScope: [
        'Connecting live external merchant telemetry and persistent audit storage instead of in-memory merchant datasets.',
        'Supporting transaction-level spending limits, agent identity delegation, and external webhook approval workflows.',
      ],
    },
  },
  {
    id: 'cognilab',
    number: '03',
    title: 'COGNILAB',
    category: 'Multi-Agent AI · ML Research & Experimentation',
    tagline: 'From research question to validated experiment and report.',
    description:
      'A multi-agent AI research platform built on Azure AI Foundry and FastAPI that turns a research question into structured literature evidence, a deterministically validated experiment plan, Hugging Face resource discovery, scikit-learn execution, critical analysis, and a final report.',
    status: 'Active Full-Stack Platform',
    stack: [
      'Python',
      'FastAPI',
      'Azure AI Foundry',
      'Hugging Face Hub',
      'scikit-learn',
      'NumPy',
      'React 18',
      'TypeScript',
      'Tailwind CSS',
    ],
    githubUrl: 'https://github.com/Tvisha-tech88/cognilab',
    hasCaseStudy: true,
    caseStudy: {
      slug: 'cognilab',
      heroSummary:
        'A six-stage sequential multi-agent research system combining Azure AI Foundry agents, deterministic experiment plan validation, Hugging Face Hub discovery, and scikit-learn execution.',
      overview: {
        whatItDoes:
          'CogniLab decomposes a machine learning research question across specialized agents—Research Planning, Hypothesis & Experiment Design (with deterministic validation), Resource Discovery via Hugging Face Hub, Experiment Execution with scikit-learn, Critical Analysis, and Final Report generation.',
        problemAddressed:
          'Single-prompt AI research assistants often skip methodological controls, invent unsupported statistical claims, or fail to connect proposed hypotheses to executable ML runs.',
        targetUsers:
          'AI/ML students, researchers, and engineers running structured baseline-vs-treatment experiments.',
        whyBuilt:
          'Built to enforce separation of concerns and reproducibility across automated ML experimentation using Azure AI Foundry and deterministic validation gates.',
      },
      problemStatement:
        'When a single LLM handles planning, coding, and interpretation end-to-end, malformed experiment plans propagate downstream and models tend to overstate results even when experimental evidence is incomplete.',
      solution: {
        summary:
          'Implemented a sequential Python pipeline (`pipeline.py`) exposed through a FastAPI backend (`backend/main.py`) and a structured React + TypeScript dossier interface (`frontend/`).',
        capabilities: [
          'Six-stage orchestrated workflow: `cognilab-research-agent` -> `cognilab-hypothesis-agent` -> `resource_discovery` (Hugging Face Hub) -> `experiment-agent3` -> `cognilab-analysis-critic` -> `cognilab-final-report`.',
          'Deterministic experiment plan validator (`agents/hypothesis_agent/validator.py`) verifying top-level keys and 10 required experiment fields before execution.',
          'Hybrid Agent 3 execution (`pipeline.py`): attempts HTTP call to Azure AI Foundry Agent Server (`127.0.0.1:8088/responses`) with automatic fallback to `in_process` execution.',
          'Typed React/TypeScript Research Dossier UI rendering Hypothesis, Resources, Execution metrics, Validation Banner, Analysis & Limitations, and Final Report.',
        ],
      },
      architecture: {
        intro:
          'CogniLab connects a React/TypeScript frontend to a FastAPI REST backend that orchestrates a sequential multi-agent Python pipeline with deterministic validation and dual-mode experiment execution.',
        flowSummary:
          'React/TS Frontend -> FastAPI (/api/research) -> Agent 1 (Research) -> Agent 2 (Hypothesis + Validator) -> Resource Discovery (Hugging Face) -> Agent 3 (scikit-learn / Foundry HTTP or In-Process) -> Agent 4 (Analysis Critic) -> Agent 5 (Final Report)',
        nodes: [
          {
            id: 'frontend',
            layer: 'Frontend',
            title: 'React + TypeScript Dossier UI',
            tech: 'React 18 · TypeScript · Vite · Tailwind',
            summary:
              'Submits research questions, tracks pipeline stage progress, and renders modular dossier sections (`Hypothesis`, `Resources`, `ExperimentGrid`, `Analysis`, `FinalReport`).',
            sourcePath: 'frontend/src/components/dossier/ResearchDossier.tsx',
            outputsTo: ['fastapi'],
          },
          {
            id: 'fastapi',
            layer: 'Backend API',
            title: 'FastAPI Research Orchestrator',
            tech: 'FastAPI · Pydantic · store.py',
            summary:
              'Exposes `POST /api/research` and `GET /api/research/{run_id}`, persists run status in `backend/store.py`, and invokes `run_cognilab_pipeline`.',
            sourcePath: 'backend/routes/research.py',
            outputsTo: ['planning'],
          },
          {
            id: 'planning',
            layer: 'Agents 1–2 + Validator',
            title: 'Research & Hypothesis Validation',
            tech: 'Azure AI Foundry · validator.py',
            summary:
              'Structures the research objective, proposes baseline vs. treatment hypotheses, and enforces deterministic structural checks via `validate_experiment()`.',
            sourcePath: 'agents/hypothesis_agent/validator.py',
            outputsTo: ['discovery'],
          },
          {
            id: 'discovery',
            layer: 'Resource + Execution',
            title: 'Hugging Face Discovery & Agent 3 ML',
            tech: 'HF Hub · scikit-learn · NumPy',
            summary:
              'Discovers datasets/models via Hugging Face, then executes `LogisticRegression`, `RandomForestClassifier`, or TF-IDF/SVD runs via HTTP or `in_process` fallback.',
            sourcePath: 'agents/agent_3/main.py',
            outputsTo: ['critic'],
          },
          {
            id: 'critic',
            layer: 'Agents 4–5',
            title: 'Analysis Critic & Final Report',
            tech: 'Azure AI Projects · JSON Records',
            summary:
              'Critiques metric deltas without inventing significance, documents limitations/next experiments, and compiles an 11-section final research report.',
            sourcePath: 'agents/agent_5/run_agent.py',
          },
        ],
      },
      technicalImplementation: [
        {
          title: 'Deterministic Plan Validation Gate',
          detail:
            'Before any ML code runs, `validate_experiment()` in `agents/hypothesis_agent/validator.py` deterministically verifies 5 top-level keys (`hypothesis`, `experiment`, `validation`, `evidence_used`, `next_step`) and 10 nested experiment fields (`task`, `independent_variable`, `dependent_variables`, `dataset_requirements`, `model_requirements`, `baseline`, `treatment`, `metrics`, `controls`, `execution_requirements`).',
        },
        {
          title: 'HTTP-to-In-Process Agent 3 Resilience',
          detail:
            '`pipeline.py` first calls `experiment-agent3` over HTTP (`127.0.0.1:8088/responses`); if the local Responses server is unavailable or times out, it falls back seamlessly to `run_experiment_internal(..., execution_mode="in_process")`.',
        },
        {
          title: 'Evidence-Grounded Critique Separation',
          detail:
            'Experimentation (`Agent 3`) and evaluation (`Agent 4`) are strictly separated so the critic inspects recorded JSON metrics (`accuracy`, `precision`, `recall`, `f1`, `training_time`) and flags missing statistical evidence rather than echoing claims.',
        },
      ],
      myContributions: {
        teamContext:
          'Collaborative team project (git history shows commits by Tvisha Bansal and Harleen111).',
        points: [
          'Tvisha Bansal led core system implementation across the multi-agent backend, pipeline orchestration (`pipeline.py`), `agent_3` / `agent_4` / `agent_5`, `resource_discovery`, React/TypeScript dossier UI, and integration test scripts.',
          'Harleen111 contributed project documentation (`README.md`) detailing the multi-agent architecture, stage responsibilities, and setup.',
        ],
      },
      challengesAndDecisions: [
        {
          challenge: 'Preventing invalid or underspecified LLM experiment plans from crashing ML execution.',
          decision:
            'Introduced `validator.py` between hypothesis generation and resource discovery/execution to reject incomplete plans deterministically.',
        },
        {
          challenge: 'Keeping local agent execution reliable when Azure Foundry local ResponsesHostServer is not running.',
          decision:
            'Built automatic HTTP-to-`in_process` fallback in `pipeline.py` around `run_experiment_internal`.',
        },
      ],
      results: [
        'Repository includes dedicated Python test files covering individual agents, validator rules, FastAPI backend endpoints, and pipeline execution (`test_agent.py`, `test_agent_3.py`, `test_agent_4.py`, `test_agent_5.py`, `test_api_research.py`, `test_backend.py`, `test_hypothesis.py`, `test_pipeline.py`, `test_research.py`, `test_validator.py`).',
      ],
      futureScope: [
        'Automated literature citation management, statistical significance testing, and multi-experiment comparison.',
        'Persistent research memory across runs and PDF/academic report export (listed in repository `README.md` roadmap).',
      ],
    },
  },
  {
    id: 'auren',
    number: '04',
    title: 'AUREN',
    category: 'Applied AI / ML · EV Battery Intelligence',
    tagline: 'Understanding the future of battery health.',
    description:
      'An EV battery health and degradation intelligence project focused on exploring cycle telemetry, modelling battery degradation patterns, and building interpretable insights for battery health analysis.',
    status: 'In Development · Repository Pending',
    stack: ['Python', 'Machine Learning', 'Data Analysis', 'EV Telemetry Research'],
    hasCaseStudy: false,
  },
  {
    id: 'call-it-done',
    number: '05',
    title: 'CALL-IT-DONE',
    category: 'AI Product Engineering · Meeting Automation',
    tagline: 'Your autonomous meeting companion.',
    description:
      'A dual-interface meeting assistant built by Team She Codes for HackIndia 2025 (Top 5). Pairs a Manifest V3 Chrome extension for live meeting audio capture and transcription with a Node.js/Express web portal for video audio extraction, GPT-4o summarization, topic segmentation, Notion sync, and quiz generation.',
    status: 'HackIndia 2025 — Top 5',
    achievementBadge: 'HackIndia 2025 — Top 5',
    stack: [
      'Chrome Extension (MV3)',
      'Node.js',
      'Express 5',
      'Azure Whisper',
      'OpenAI GPT-4o',
      'Notion API',
      'Google Sheets API',
    ],
    githubUrl: 'https://github.com/Tvisha-tech88/Call-it-done',
    hasCaseStudy: true,
    caseStudy: {
      slug: 'call-it-done',
      heroSummary:
        'Built for HackIndia Spark 7 2025 (Top 5) by Team She Codes—combining a live-recording Chrome extension with a web portal for Whisper transcription, GPT-4o summarization, Notion/Sheets sync, and quiz generation.',
      overview: {
        whatItDoes:
          'Call-It-Done captures meeting audio either live through a Chrome Extension (`MediaRecorder` -> Azure Whisper -> storage / Google Sheets) or post-meeting through a web portal (`video_upload.html` -> `ffmpeg` audio extraction -> Azure Whisper -> GPT-4o summary & topic segmentation -> Notion database sync + `/generate_quiz`).',
        problemAddressed:
          'Virtual meetings require participants to take manual notes while listening, and recorded sessions often go unreviewed without structured summaries or organized workspace records.',
        targetUsers:
          'Remote engineering teams, students attending recorded lectures/meetings, and hackathon/product teams tracking discussions in Notion or Google Sheets.',
        whyBuilt:
          'Built during HackIndia Spark 7 2025 under the team name "She Codes" to automate the path from spoken meetings to structured notes and follow-up review.',
      },
      problemStatement:
        'Live meetings create split attention between participating and note-taking, while recorded videos sit unparsed unless someone manually transcribes, summarizes, and copies takeaways into Notion or spreadsheets.',
      solution: {
        summary:
          'Delivered two complementary surfaces in the repository: a Manifest V3 Chrome extension (`extension/`) for live browser audio recording and a Node.js + Express backend (`server.js`) with web pages (`video_upload.html`, `quiz.html`) for recorded media processing.',
        capabilities: [
          'Manifest V3 Chrome extension (`extension/popup.js`, `background.js`) capturing microphone audio (`audio/webm` / `audio/mp4`), sending to Azure Whisper, caching in `chrome.storage.local`, and optionally appending rows to Google Sheets.',
          'Notion integration helpers (`extension/notion.js` + `server.js` `/v1/pages`) formatting structured Summary and Transcript blocks for Notion databases.',
          'Node/Express upload pipeline (`POST /upload`) extracting audio from `.mp4/.mov/.avi/.mkv` via `ffmpeg`, transcribing via Azure Whisper, and running GPT-4o summarization + topic segmentation.',
          'Post-meeting comprehension quiz generator (`POST /generate_quiz` + `quiz.html`) creating 10 strict-JSON multiple-choice questions from meeting summaries.',
        ],
      },
      architecture: {
        intro:
          'Call-It-Done operates across two connected paths verified in the repository: an in-browser Chrome Extension (MV3) and a Node.js/Express processing server.',
        flowSummary:
          'Path A: Chrome Extension (MediaRecorder) -> Azure Whisper -> chrome.storage.local & Google Sheets | Path B: Web Upload -> Express + Multer + ffmpeg -> Azure Whisper -> GPT-4o Summary & Topics -> Notion API & Quiz Generator',
        nodes: [
          {
            id: 'extension',
            layer: 'Browser Extension (MV3)',
            title: 'Popup Recorder & Background Worker',
            tech: 'Chrome MV3 · MediaRecorder · storage.local',
            summary:
              'Requests mic permission, records `audio/webm` in 1s chunks, calls Azure Whisper (with test mock fallback), saves transcript via `background.js`, and appends to Google Sheets.',
            sourcePath: 'extension/popup.js',
            outputsTo: ['azure-ext'],
          },
          {
            id: 'azure-ext',
            layer: 'Extension Integrations',
            title: 'Azure Whisper & Google Sheets / Notion Helpers',
            tech: 'Azure OpenAI · Sheets v4 · notion.js',
            summary:
              'Appends timestamped transcripts to configured Google Sheets and provides `formatPageProperties` / `formatBlocks` helpers for Notion API pages.',
            sourcePath: 'extension/notion.js',
          },
          {
            id: 'web-server',
            layer: 'Web Portal & Backend',
            title: 'Express Upload & Audio Extraction',
            tech: 'Express 5 · Multer · ffmpeg',
            summary:
              'Serves `video_upload.html` and `quiz.html`, receives uploaded video/audio on `POST /upload`, and extracts `.mp3` audio streams via `ffmpeg` when video files are uploaded.',
            sourcePath: 'server.js',
            outputsTo: ['gpt-pipeline'],
          },
          {
            id: 'gpt-pipeline',
            layer: 'AI Processing',
            title: 'Whisper + GPT-4o Summary, Topics & Quiz',
            tech: 'Azure Whisper · GPT-4o · OpenAI SDK',
            summary:
              'Generates transcript (`transcribeWithAzure`), summary (`summarizeWithGPT`), topic breakdown (`topicSegmentation`), and 10-question MCQs (`POST /generate_quiz`).',
            sourcePath: 'server.js',
            outputsTo: ['notion-api'],
          },
          {
            id: 'notion-api',
            layer: 'Workspace Sync',
            title: 'Notion Database Publisher',
            tech: 'Notion API v2022-06-28',
            summary:
              'Publishes Meeting Name, ISO Date, and Summary directly into the configured Notion database (`POST https://api.notion.com/v1/pages`).',
            sourcePath: 'server.js',
          },
        ],
      },
      technicalImplementation: [
        {
          title: 'Two-Path Audio Handling (Live Extension + Post-Meeting Upload)',
          detail:
            'The Chrome extension records live audio directly via `navigator.mediaDevices.getUserMedia` + `MediaRecorder` (`extension/popup.js`), while `server.js` handles pre-recorded video files (`mp4/mov/avi/mkv`) by spawning `ffmpeg` to extract `.mp3` audio before calling Azure Whisper.',
        },
        {
          title: 'Automated Summarization, Topic Segmentation & Quiz Generation',
          detail:
            '`server.js` chains three AI passes on every upload: Whisper transcription (`transcribeWithAzure`), concise summarization (`summarizeWithGPT` via `gpt-4o`), and topic segmentation (`topicSegmentation`), plus an interactive `/generate_quiz` endpoint for 10-question JSON quizzes.',
        },
        {
          title: 'Note on Repo Stack vs. README',
          detail:
            'While the hackathon `README.md` mentions Flask/React as high-level architecture notes, the committed working codebase in the repository is implemented in Node.js/Express (`server.js`), HTML/CSS (`video_upload.html`, `quiz.html`), and a Manifest V3 JavaScript Chrome extension (`extension/`).',
        },
      ],
      myContributions: {
        teamContext:
          '3-member hackathon team project ("She Codes") — repository commit history shows contributions from Tvisha, Poorvika, and Pawni-26.',
        points: [
          'Tvisha Bansal served as team contributor/leader (`Call-It-Done` repo owner & PR merge), configuring Azure OpenAI endpoints, project documentation, and team integration.',
          'Pawni-26 implemented the Chrome Extension (`extension/manifest.json`, `background.js`, `popup.html`, `popup.js`, `notion.js`, `styles.css`).',
          'Poorvika implemented the Express web server (`server.js`), video upload interface (`video_upload.html`), and quiz feature (`quiz.html`).',
        ],
      },
      challengesAndDecisions: [
        {
          challenge: 'Handling demo reliability when live Azure Whisper endpoints fail or lack credentials.',
          decision:
            '`sendToWhisper` in `extension/popup.js` catches API errors and falls back to a clearly labeled mock transcription so downstream storage and Sheets flows remain testable during hackathon demos.',
        },
        {
          challenge: 'Extracting audio from uploaded meeting videos on the backend.',
          decision:
            '`server.js` spawns `ffmpeg` conditionally only for video extensions (`mp4`, `mov`, `avi`, `mkv`) and cleans up temporary uploaded/extracted files after Notion sync.',
        },
      ],
      results: [
        'Placed Top 5 at HackIndia Spark 7 2025 under Team She Codes.',
        'Delivered working prototypes for both the Manifest V3 Chrome extension and the Express video-upload + Notion sync + quiz generator portal.',
      ],
      futureScope: [
        'Replacing hardcoded local paths (e.g., `ffmpeg` binary path in `server.js`) and moving extension credentials out of client-side config into secure backend proxy calls.',
        'Consolidating extension live recording and backend GPT-4o/Notion summarization into one unified pipeline.',
      ],
    },
  },
  {
    id: 'mosaic',
    number: '06',
    title: 'MOSAIC',
    category: 'AI Visual Thinking Workspace · Next.js & OpenAI',
    tagline: 'Where scattered thoughts become beautiful decisions.',
    description:
      'A solo product built for OpenAI Build Week 2026 using Next.js 15, React Flow, and the OpenAI Responses API (GPT-5.6). Instead of linear chat paragraphs, Mosaic transforms complex decisions into draggable, typed paper tiles, progressive reasoning branches, and per-tile thinking notebooks.',
    status: 'OpenAI Build Week 2026 · Solo Project',
    achievementBadge: 'Solo Project · OpenAI Build Week 2026',
    stack: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'React Flow (@xyflow/react)',
      'Tailwind CSS v4',
      'OpenAI Responses API',
      'Prisma',
    ],
    githubUrl: 'https://github.com/Tvisha-tech88/Mosaic',
    hasCaseStudy: true,
    caseStudy: {
      slug: 'mosaic',
      heroSummary:
        'An AI-powered visual thinking workspace ("ChatGPT × Sticky Notes × Mind Maps × Scrapbook Thinking") built solo with Next.js 15, React Flow, TypeScript, and OpenAI GPT-5.6.',
      overview: {
        whatItDoes:
          'Mosaic converts a user’s open-ended decision prompt (e.g., "Should I study abroad?") into a spatial React Flow canvas of 6–10 connected, typed thinking tiles (`decision`, `idea`, `evidence`, `question`, `risk`, `opportunity`, `cost`, `assumption`, `unknown`, `recommendation`), complete with append-only follow-up branching ("Continue Thinking"), per-tile notebooks, and a multi-board dashboard.',
        problemAddressed:
          'Important personal and product decisions are non-linear—thoughts branch, connect, and contradict each other, which linear chat threads flatten into walls of text.',
        targetUsers:
          'Thinkers, students, and builders exploring multi-factor decisions who want editable spatial reasoning rather than one-shot chat answers.',
        whyBuilt:
          'Built solo for the OpenAI Build Week Hackathon 2026 to test structured JSON reasoning via GPT-5.6 + Codex paired with a tactile scrapbook/mind-map UX.',
      },
      problemStatement:
        'Conventional AI chat interfaces deliver linear paragraphs that hide uncertainty, bury trade-offs, and force users to restart or scroll endlessly when exploring follow-up "what-if" branches.',
      solution: {
        summary:
          'Built a Next.js App Router workspace combining an OpenAI Responses API JSON thinking engine (`/api/visual-thinking`) with an interactive `@xyflow/react` canvas (`mosaic-board.tsx`), slide-out Thinking Notebook (`thinking-notebook.tsx`), and studio dashboard (`dashboard/page.tsx`).',
        capabilities: [
          'Structured JSON reasoning via `POST /api/visual-thinking` generating 10 typed spatial tile categories with explicit `x/y` layout coordinates and `connections`.',
          'Append-only "Continue Thinking" engine (`followUp: true`) that adds 2–5 new connected tiles without overwriting or renaming existing reasoning.',
          'Editable React Flow canvas supporting drag, rename, type switching, connecting ideas, pinning, duplicating, deleting, and undo/redo.',
          'Per-tile Thinking Notebook capturing Summary, Description, My Notes, Evidence, Questions, and AI Suggestions with automatic local persistence (`localStorage` + studio dashboard).',
        ],
      },
      architecture: {
        intro:
          'Mosaic is a Next.js 15 TypeScript application connecting client-side React Flow canvas state and local persistence hooks to a server-side OpenAI Responses API route handler.',
        flowSummary:
          'Landing Page & Dashboard -> Studio Canvas (/canvas/[id]) -> useVisualThinking Hook -> POST /api/visual-thinking (OpenAI Responses API · gpt-5.6 JSON) -> Schema Validators -> React Flow Board & Thinking Notebook -> localStorage Persistence',
        nodes: [
          {
            id: 'pages',
            layer: 'App Router Pages',
            title: 'Landing, Studio Dashboard & Canvas Routes',
            tech: 'Next.js 15 · React 19 · Tailwind v4',
            summary:
              'Routes `/` (journal landing prompt), `/dashboard` (recent boards & starter templates), `/canvas/[id]` (interactive workspace), and `/tile-gallery`.',
            sourcePath: 'src/app/canvas/[id]/page.tsx',
            outputsTo: ['studio'],
          },
          {
            id: 'studio',
            layer: 'Interactive Canvas',
            title: 'MosaicStudio & React Flow Board',
            tech: '@xyflow/react · mosaic-board.tsx',
            summary:
              'Renders custom paper-styled `MosaicTileNode` cards, progressive staged thinking indicators, canvas editing tools, and the slide-over `ThinkingNotebook`.',
            sourcePath: 'src/components/studio/mosaic-studio.tsx',
            outputsTo: ['api-route', 'persistence'],
          },
          {
            id: 'api-route',
            layer: 'AI Thinking Engine',
            title: '/api/visual-thinking Route Handler',
            tech: 'OpenAI Responses API · gpt-5.6 · JSON Mode',
            summary:
              'Enforces strict JSON schema outputs for initial 6–10 tile generation and append-only 2–5 tile follow-up continuations, instructing the model to emit Question/Unknown tiles instead of guessing.',
            sourcePath: 'src/app/api/visual-thinking/route.ts',
            outputsTo: ['validators'],
          },
          {
            id: 'validators',
            layer: 'Validation & Client State',
            title: 'Type Guards & Visual Thinking Client',
            tech: 'visual-thinking.ts · use-visual-thinking.ts',
            summary:
              'Validates initial (`isThinkingMosaic`) and follow-up (`isThinkingContinuation`) payloads before merging tiles and edges onto the React Flow graph.',
            sourcePath: 'src/lib/visual-thinking.ts',
          },
          {
            id: 'persistence',
            layer: 'Storage',
            title: 'Auto-Save Storage & Prisma Schema',
            tech: 'localStorage · Prisma schema.prisma',
            summary:
              'Automatically saves boards locally with zero account friction (`mosaic-storage.ts`, `use-mosaic-persistence.ts`), alongside a Prisma schema prepared for database expansion.',
            sourcePath: 'src/services/mosaic-storage.ts',
          },
        ],
      },
      technicalImplementation: [
        {
          title: 'Append-Only Continuation Reasoning',
          detail:
            'When a user asks a follow-up question in "Continue Thinking", `/api/visual-thinking` sends `originalQuestion`, `mosaicSummary`, existing tile IDs/types, connections, and `selectedTileId` with strict instructions never to modify or rename existing tiles—only creating 2–5 new unique-ID tiles linked to the graph.',
        },
        {
          title: 'Anti-Hallucination Tile Semantics',
          detail:
            'The system instructions explicitly direct GPT-5.6 to emit `question`, `unknown`, or `assumption` tiles whenever facts are uncertain rather than fabricating confident prose.',
        },
        {
          title: 'Scrapbook Paper Aesthetic on React Flow',
          detail:
            'Custom `mosaic-tile-node.tsx` components style typed nodes like tactile sticky notes/index cards with priority markers, paper clips, and dashed connection lines inside `@xyflow/react`.',
        },
      ],
      myContributions: {
        teamContext:
          'Solo project — all commits (`Tvisha Bansal` / `Tvisha`) and product design authored independently for OpenAI Build Week 2026.',
        points: [
          'Conceived the tactile scrapbook-mind-map product direction and designed the landing page, studio dashboard, React Flow board, and Thinking Notebook UI.',
          'Built the Next.js `/api/visual-thinking` OpenAI Responses API integration, JSON schema prompts, append-only continuation flow, and client persistence hooks (accelerated with Codex).',
        ],
      },
      challengesAndDecisions: [
        {
          challenge: 'Preventing follow-up AI turns from overwriting user edits on the canvas.',
          decision:
            'Separated `visualThinkingInstructions` from `continuationInstructions` so follow-ups return only `newTiles` and `newConnections` that append cleanly without mutating user-edited nodes.',
        },
        {
          challenge: 'Enabling zero-friction exploration without requiring login before trying a board.',
          decision:
            'Implemented automatic `localStorage` persistence via `mosaic-storage.ts` and `use-mosaic-persistence.ts` while keeping `prisma/schema.prisma` ready for future cloud sync.',
        },
      ],
      results: [
        'Shipped complete working Next.js 15 workspace for OpenAI Build Week Hackathon 2026 with four documented UI views (`landing_page.png`, `board.png`, `dashboard.png`, `notebook.png`).',
      ],
      futureScope: [
        'Cloud sync backed by the included Prisma schema, real-time multiplayer collaboration, voice thinking mode, and PDF export (from repository `README.md`).',
      ],
      screenshots: [
        {
          src: mosaicLandingImg,
          caption: 'Landing Page — Journal-inspired entry prompt ("Build My Mosaic")',
          alt: 'Mosaic landing page screenshot showing journal layout and prompt input',
        },
        {
          src: mosaicBoardImg,
          caption: 'AI Thinking Board — Draggable typed tiles & Continue Thinking bar in React Flow',
          alt: 'Mosaic interactive thinking board with connected paper tiles',
        },
        {
          src: mosaicNotebookImg,
          caption: 'Thinking Notebook — Slide-over tile inspector for Notes, Evidence & Questions',
          alt: 'Mosaic thinking notebook side panel inspecting a Risk tile',
        },
        {
          src: mosaicDashboardImg,
          caption: 'Studio Dashboard — Recent Mosaics & quick board creation',
          alt: 'Mosaic studio dashboard screenshot',
        },
      ],
    },
  },
];

export const CASE_STUDY_PROJECTS = FEATURED_PROJECTS.filter(
  (p): p is FeaturedProject & { caseStudy: ProjectCaseStudyData } =>
    p.hasCaseStudy && Boolean(p.caseStudy)
);

export function getProjectBySlug(slug: string): (FeaturedProject & { caseStudy: ProjectCaseStudyData }) | undefined {
  return CASE_STUDY_PROJECTS.find((p) => p.caseStudy.slug === slug);
}
