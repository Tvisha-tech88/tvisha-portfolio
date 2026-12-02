export interface ProjectCaseStudyData {
  overview: string;
  problemStatement: string;
  whyItMatters: string;
  solution: string;
  technicalArchitecture: string[];
  keyImplementationDetails: string[];
  implementedVsPlanned?: {
    implemented: string[];
    planned: string[];
  };
  myContribution: string;
  engineeringChallenges: string[];
  whatILearned: string[];
  githubUrl: string;
  githubIsPlaceholder: boolean;
  liveDemoUrl?: string;
  liveDemoIsPlaceholder?: boolean;
  visualNote: string;
}

export interface FeaturedProject {
  id: 'boardroom-ai' | 'preflight' | 'cognilab' | 'auren' | 'call-it-done' | 'mosaic';
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  status: string;
  achievementBadge?: string;
  stack: string[];
  caseStudy: ProjectCaseStudyData;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'boardroom-ai',
    number: '01',
    title: 'BOARDROOM AI',
    category: 'Multi-Agent AI · Decision Intelligence',
    tagline: 'An executive boardroom, powered by AI.',
    description:
      'A multi-agent executive review system where specialized AI advisors independently evaluate product and startup ideas, surface blind spots, and converge through a CEO synthesis agent into structured board reports.',
    status: 'Kaggle × Google Capstone',
    achievementBadge: 'Kaggle × Google 5-Day AI Agents Intensive',
    stack: ['Python', 'Google ADK', 'Gemini', 'MCP', 'Streamlit', 'Pydantic'],
    caseStudy: {
      overview:
        'Boardroom AI simulates a structured executive review for startup and product concepts. A Planner agent dispatches the proposal to six independent specialist agents—CTO, CFO, CMO, CPO, Legal, and Risk—before a CEO synthesis agent weighs trade-offs into a downloadable board report.',
      problemStatement:
        'Single-prompt LLM brainstorming tends to be overly agreeable and overlooks cross-functional friction—such as product decisions that sound compelling to Marketing while creating Legal or unit-economics risk.',
      whyItMatters:
        'Founders and builders make stronger decisions when technical feasibility, financial viability, go-to-market, user value, compliance, and risk are analyzed independently and then synthesized together.',
      solution:
        'Built an orchestrated multi-agent workflow with Google ADK and Gemini, using Pydantic schemas for strict structured outputs, MCP support, and a Streamlit interface with downloadable executive reports.',
      technicalArchitecture: [
        'Planner Agent — decomposes the submitted startup/product proposal into structured review tracks.',
        'Six Specialist Advisors — CTO, CFO, CMO, CPO, Legal, and Risk agents evaluate independently.',
        'CEO Synthesis Agent — reconciles competing trade-offs and produces a cohesive executive recommendation.',
        'Pydantic Validation Layer — enforces deterministic JSON schemas across every agent stage.',
        'Streamlit Interface — displays specialist critiques, synthesis view, and downloadable board reports.',
      ],
      keyImplementationDetails: [
        'Orchestrated with Google ADK (Agent Development Kit) and Gemini models.',
        'Strict Pydantic schemas keep specialist analyses structured and comparable.',
        'Built-in exportable board report generation within Streamlit.',
      ],
      myContribution:
        'Built end-to-end as my capstone project for the Kaggle × Google 5-Day AI Agents Intensive Vibe Coding Course—designing the agent roles, orchestration pipeline, Pydantic schemas, and Streamlit interface.',
      engineeringChallenges: [
        'Ensuring specialist agents produce sharp, role-distinct critiques rather than generic overlapping advice.',
        'Synthesizing six diverging viewpoints into an actionable executive summary without losing critical risks.',
      ],
      whatILearned: [
        'Structured Pydantic schemas dramatically improve reliability in multi-agent handoffs.',
        'Parallel/isolated specialist critique before synthesis avoids premature consensus bias.',
      ],
      githubUrl: 'https://github.com/your-github-username/boardroom-ai',
      githubIsPlaceholder: true,
      visualNote:
        'Interactive architecture preview depicting the Planner, six specialist advisors, and CEO synthesis flow.',
    },
  },
  {
    id: 'preflight',
    number: '02',
    title: 'PREFLIGHT',
    category: 'Merchant Trust Passport · AI FinTech Infrastructure',
    tagline: 'Trust, before the transaction.',
    description:
      'A Merchant Trust Passport and verification infrastructure for autonomous AI payments. Evaluates merchant trustworthiness using transaction-specific intent, freshness-aware evidence, Ed25519 cryptographic credentials, and deterministic CLEAR / REVIEW / BLOCK policy decisions.',
    status: 'Architecture & Prototype',
    stack: ['React', 'Vite', 'Node.js', 'Express', 'Ed25519 Cryptography', 'Policy Engine'],
    caseStudy: {
      overview:
        'Preflight acts as a Merchant Trust Passport right before an autonomous AI agent executes a payment. It parses purchase intent, resolves the merchant record, verifies Ed25519 signed credentials and evidence freshness, and issues a CLEAR, REVIEW, or BLOCK verdict with an auditable decision trace.',
      problemStatement:
        'When AI agents initiate purchases or API transactions autonomously, human visual checks disappear—exposing agents to spoofed storefronts, stale verification claims, and policy violations.',
      whyItMatters:
        'Autonomous commerce requires verifiable proof of merchant identity, fresh transaction-specific risk evidence, and transparent policy enforcement before funds move.',
      solution:
        'Engineered a verification pipeline combining merchant lookup, Ed25519 credential verification, freshness-aware evidence evaluation, risk scoring, and deterministic policy rules with full decision traces.',
      technicalArchitecture: [
        'Intent Parser — normalizes agent payment intent, merchant target, and transaction context.',
        'Merchant Network Lookup — resolves merchant passport records and public verification keys.',
        'Ed25519 Cryptographic Verifier — validates signed merchant credentials.',
        'Freshness & Evidence Engine — checks evidence timestamps against decay thresholds.',
        'Policy & Audit Layer — outputs CLEAR / REVIEW / BLOCK verdicts and records inspectable traces.',
      ],
      keyImplementationDetails: [
        'Ed25519 signature verification to authenticate merchant credentials cryptographically.',
        'Freshness-aware checks catching stale verification claims before transaction approval.',
        'React + Vite control interface paired with a Node.js / Express verification pipeline.',
      ],
      myContribution:
        'Designed the Merchant Trust Passport workflow, implemented the Express verification pipeline and Ed25519 credential checks, built the policy engine, and created the frontend interface.',
      engineeringChallenges: [
        'Keeping policy evaluation deterministic and auditable while combining multiple merchant trust signals.',
        'Calibrating evidence freshness rules and surfacing cryptographic traces clearly for operators.',
      ],
      whatILearned: [
        'How cryptographic credentials and policy engines establish verifiable trust boundaries for autonomous agents.',
        'Why explainable audit traces are essential alongside trust and risk scores in FinTech systems.',
      ],
      githubUrl: 'https://github.com/your-github-username/preflight',
      githubIsPlaceholder: true,
      liveDemoUrl: 'https://preflight-demo.example.com',
      liveDemoIsPlaceholder: true,
      visualNote:
        'Interactive architecture preview illustrating Preflight’s Merchant Trust Passport verification flow.',
    },
  },
  {
    id: 'cognilab',
    number: '03',
    title: 'COGNILAB',
    category: 'Agentic AI · ML Experimentation',
    tagline: 'An AI research lab that thinks, tests and learns.',
    description:
      'An agentic AI experimentation platform orchestrating five specialized agents for a ten-check dataset validation workflow, Scikit-learn ML execution, automated analysis, and structured report generation.',
    status: 'Active Platform (Implemented + Roadmap)',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'FastAPI',
      'Python',
      'Azure AI Foundry',
      'GPT-4o-mini',
      'Azure AI Search',
      'Scikit-learn',
      'NumPy',
      'Hugging Face',
    ],
    caseStudy: {
      overview:
        'CogniLab brings engineering discipline to iterative ML experimentation by orchestrating five specialized agents across dataset validation, model execution, analysis, retrieval, and report generation.',
      problemStatement:
        'Early ML workflows often suffer from fragmented scripts, missed dataset anomalies, inconsistent experiment tracking, and manual report compilation.',
      whyItMatters:
        'Catching data quality issues before training and keeping experiment analysis structured improves both model reliability and iteration speed.',
      solution:
        'Built a typed React/TypeScript + FastAPI platform powered by Azure AI Foundry Agent Framework and GPT-4o-mini, pairing a 10-check validation suite with Scikit-learn/NumPy execution and automated reports.',
      technicalArchitecture: [
        'Frontend Workbench (React + TypeScript + Vite) for triggering workflows and reviewing results.',
        'FastAPI Backend orchestrating five specialized agent roles and deterministic ML execution tools.',
        'Azure AI Foundry Agent Framework + GPT-4o-mini for planning and structured synthesis.',
        'Scikit-learn & NumPy execution layer gated by the 10-check dataset validation workflow.',
        'Azure AI Search & Hugging Face integrations for knowledge retrieval and model tooling.',
      ],
      keyImplementationDetails: [
        'Five specialized collaborating agents separating validation, ML execution, analysis, retrieval, and reporting.',
        'Ten-check dataset validation workflow inspecting schema, missingness, and quality gates.',
      ],
      implementedVsPlanned: {
        implemented: [
          'Five-agent orchestration structure with React/TypeScript frontend and FastAPI backend.',
          'Ten-check dataset validation workflow and Scikit-learn / NumPy ML execution.',
          'Automated analytical summaries and report generation flow using Azure AI Foundry & GPT-4o-mini.',
        ],
        planned: [
          'Multi-run experiment comparison and automated hyperparameter sweeps.',
          'Expanded Azure AI Search indexing across historical experiment outputs.',
          'External report publishing integrations.',
        ],
      },
      myContribution:
        'Architected the multi-agent pipeline, built the FastAPI validation and ML execution services, integrated Azure AI Foundry / GPT-4o-mini, and developed the React/TypeScript interface.',
      engineeringChallenges: [
        'Keeping LLM-driven reasoning grounded in deterministic Python validation and Scikit-learn metrics.',
        'Clearly separating computed evaluation numbers from agent-authored narrative interpretation.',
      ],
      whatILearned: [
        'Narrowly scoped agent responsibilities paired with deterministic Python tools prevent orchestration drift.',
      ],
      githubUrl: 'https://github.com/your-github-username/cognilab',
      githubIsPlaceholder: true,
      visualNote:
        'Architecture preview illustrating CogniLab’s 5-agent workflow, 10-check validation gate, and implemented vs. planned scope.',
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
    status: 'In Development',
    stack: ['Python', 'Machine Learning', 'Data Analysis', 'EV Telemetry Research'],
    caseStudy: {
      overview:
        'Auren is an ongoing applied AI/ML project investigating how electric vehicle batteries degrade across charge cycles and operating conditions, with the goal of modeling State of Health (SoH) trends.',
      problemStatement:
        'EV battery degradation is non-linear and shaped by thermal history, depth of discharge, and cycling patterns, making early health estimation challenging.',
      whyItMatters:
        'Accurate, interpretable battery health modeling supports EV reliability, lifecycle planning, and second-life battery reuse.',
      solution:
        'Currently conducting exploratory analysis on battery cycling datasets, designing cycle-level features, and evaluating predictive modeling approaches for degradation behavior.',
      technicalArchitecture: [
        'Exploratory Data Pipeline (Implemented / Ongoing) — inspecting voltage, current, temperature, and capacity fade signals.',
        'Feature Engineering Track (In Development) — deriving cycle-level health indicators.',
        'Degradation Modeling Track (In Development) — evaluating predictive ML baselines without fabricated benchmarks.',
      ],
      keyImplementationDetails: [
        'Project is actively in development; exploratory data analysis and problem framing are underway.',
        'No model accuracy claims or finalized performance benchmarks are reported prior to validation.',
      ],
      implementedVsPlanned: {
        implemented: [
          'Problem framing around EV battery degradation and State of Health (SoH) analysis.',
          'Initial Python data exploration and telemetry feature investigation.',
        ],
        planned: [
          'Validated predictive degradation model training and cross-cycle evaluation.',
          'Interactive health insight interface backed by verified model outputs.',
        ],
      },
      myContribution:
        'Leading the research framing, Python exploratory data analysis setup, and degradation modeling roadmap.',
      engineeringChallenges: [
        'Working with noisy cycling curves and shifting degradation regimes across battery usage histories.',
      ],
      whatILearned: [
        'Physical domain intuition around lithium-ion degradation is essential before choosing model architectures.',
      ],
      githubUrl: 'https://github.com/your-github-username/auren',
      githubIsPlaceholder: true,
      visualNote:
        'Engineering scope & development status overview. Auren is actively in development with no fabricated benchmark metrics.',
    },
  },
  {
    id: 'call-it-done',
    number: '05',
    title: 'CALL-IT-DONE',
    category: 'AI Product Engineering · Productivity',
    tagline: 'Meetings that actually get things done.',
    description:
      'An autonomous meeting companion combining a web application and Chrome extension to make meetings more productive through intelligent assistance and workflow automation.',
    status: 'HackIndia 2025 — Top 5',
    achievementBadge: 'HackIndia 2025 — Top 5',
    stack: ['Web Application', 'Chrome Extension', 'AI Assistance', 'Workflow Automation'],
    caseStudy: {
      overview:
        'Call-It-Done pairs a Chrome extension with a companion web application to assist during live meetings and automate turning conversations into structured follow-up workflows.',
      problemStatement:
        'Meetings frequently end with fragmented notes, unclear ownership, and manual follow-up overhead.',
      whyItMatters:
        'Bridging live meeting discussions and actionable execution keeps teams aligned without extra administrative work.',
      solution:
        'Built an integrated Chrome extension and web workspace that operates alongside browser meetings to capture context and drive automated next steps.',
      technicalArchitecture: [
        'Chrome Extension — operates in-browser alongside web meeting sessions.',
        'Companion Web Application — central workspace for reviewing meeting assistance and action workflows.',
        'Automation Pipeline — converts discussion context into structured follow-through.',
      ],
      keyImplementationDetails: [
        'Built and shipped across extension and web surfaces under hackathon constraints.',
        'Placed Top 5 out of competing teams at HackIndia 2025.',
      ],
      myContribution:
        'Contributed to product architecture, AI workflow design, and building the companion application for HackIndia 2025.',
      engineeringChallenges: [
        'Synchronizing state cleanly between the Chrome extension and the companion web app during live sessions.',
      ],
      whatILearned: [
        'Browser extension UX needs minimal friction to stay helpful during real-time collaboration.',
      ],
      githubUrl: 'https://github.com/your-github-username/call-it-done',
      githubIsPlaceholder: true,
      visualNote:
        'Conceptual workflow summary of Call-It-Done’s Chrome extension and web companion architecture.',
    },
  },
  {
    id: 'mosaic',
    number: '06',
    title: 'MOSAIC',
    category: 'Experimental Product Engineering · AI',
    tagline: 'An experiment in building something different.',
    description:
      'An experimental interactive product built solo during OpenAI Build Week, exploring AI-assisted development and modern product engineering.',
    status: 'OpenAI Build Week · Solo Project',
    achievementBadge: 'Solo Project · OpenAI Build Week',
    stack: ['AI-Assisted Development', 'Interactive Web UI', 'Product Engineering'],
    caseStudy: {
      overview:
        'Mosaic was conceived and built solo during OpenAI Build Week as an exploration into AI-assisted development workflows and expressive product engineering.',
      problemStatement:
        'Standard productivity and exploration tools often feel rigid and uniform; Mosaic explored building a fresh, interactive product surface rapidly.',
      whyItMatters:
        'Rapid solo builds test product instincts and reveal where AI-assisted engineering accelerates iteration from concept to working prototype.',
      solution:
        'Designed and implemented a working experimental web product solo within the OpenAI Build Week sprint.',
      technicalArchitecture: [
        'Interactive Frontend Prototype — modular UI built and iterated rapidly as a solo developer.',
        'AI-Assisted Engineering Workflow — pairing rapid prototyping with intentional product design.',
      ],
      keyImplementationDetails: [
        'Executed end-to-end as a solo build during OpenAI Build Week.',
      ],
      myContribution:
        'Solo builder — handled concept framing, UI design, and implementation.',
      engineeringChallenges: [
        'Scoping an experimental idea tightly enough to ship a cohesive solo prototype within Build Week.',
      ],
      whatILearned: [
        'How to pair AI-assisted coding velocity with strong product direction and restraint.',
      ],
      githubUrl: 'https://github.com/your-github-username/mosaic',
      githubIsPlaceholder: true,
      visualNote:
        'Editorial overview of the Mosaic solo sprint from OpenAI Build Week.',
    },
  },
];
