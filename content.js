window.SITE = {
  name: 'Shaswat Sharma',
  role: 'AI Engineer',
  line: ['I build production AI agents', ' and the guardrails around them.'],
  open: '© 2026 Shaswat Sharma',
  about: [
    'I graduated from San José State in December 2025 with a B.S. in Data Science. Since then I’ve built Python services and LLM agents at a healthcare AI company and a telecom company, for production use.',
    'Recent projects include an outbound voice agent, citation-checking research agents and an MCP adapter for legacy telecom systems. Much of my work is on evals, access control and audit logging.'
  ],
  facts: [
    ['AI and agents', 'LLM APIs, MCP, agentic workflows, RAG, pgvector, LLM evaluation'],
    ['Cloud and DevOps', 'GCP (Vertex AI, GKE, Firestore, Pub/Sub), Kubernetes, AWS, Docker, GitHub Actions, OpenTelemetry, Linux'],
    ['Languages and data', 'Python, SQL, JavaScript, PostgreSQL, MySQL, BigQuery, FastAPI, PySpark, Pandas, scikit-learn, pytest, Git'],
    ['Education', 'B.S. Data Science, San José State University, Dec 2025'],
    ['Training', 'Hugging Face AI Agents Course; Kaggle 5-Day Generative AI Intensive; Google Data Analytics Professional Certificate'],
    ['Outside work', 'Bicycling, badminton, music, technology, games and cooking']
  ],
  jobs: [
    { org: 'AHEAD', title: 'Associate AI Engineer', when: 'Starting Jan 2027' },
    { org: 'Tech Mahindra', title: 'AI Engineering Intern', when: 'Sep – Nov 2026',
      what: 'Built an MCP adapter that exposes legacy telecom backends to AI agents as versioned tools, with access control and audit logging.',
      tags: ['Python', 'MCP', 'PostgreSQL', 'OpenTelemetry', 'Docker'],
      projects: ['mcp'] },
    { org: 'EnsureCare.AI', title: 'Software Engineering Intern (AI)', when: 'Apr – Nov 2026',
      what: 'Built the outreach pipeline, a no-code agent platform, the website assistant, a voice agent, citation-checking research agents and a Google Chat task agent.',
      tags: ['Python', 'FastAPI', 'SQL', 'LLM APIs', 'GCP', 'Real-time voice'],
      projects: ['gtm', 'platform', 'assistant', 'voice', 'research', 'chatagent'] },
    { org: 'CMC.AI', title: 'Machine Learning and Data Science Intern', when: 'Sep – Dec 2025',
      what: 'Built Random Forest classifiers for pharmaceutical powder flow (over 90% macro-F1) with batch prediction.',
      tags: ['scikit-learn', 'Feature engineering', 'Python'],
      projects: ['powder'] },
    { org: 'NeoRobotics', title: 'Instructor', when: 'Jun 2024 – Aug 2025',
      what: 'Wrote and taught two Python and robotics courses (ESP32, computer vision) to 35+ students.',
      tags: ['Python', 'ESP32 / IoT', 'Computer vision'] }
  ],
  groups: [['now', 'In progress'], ['shipped', 'Shipped'], ['earlier', 'Earlier']],
  projects: [
    { id: 'hyalo', group: 'now', name: 'Hyalo', org: 'Personal, Apple platforms', year: '2026',
      desc: 'A threaded notes app for iPhone, iPad, Mac and Apple Watch, coming soon to the App Store.',
      points: [
        'Notes on the same topic go into one thread, each with its own timestamp.',
        'On-device keyword and semantic search over notes, tags and text in photos.',
        'Voice notes are transcribed on the device, including ones recorded on Apple Watch.',
        'Syncs through the user’s iCloud with no server or account. Exports to Markdown.'
      ],
      stat: null, tags: ['iOS', 'macOS', 'watchOS', 'iCloud sync', 'On-device AI'],
      links: [['Website', 'https://shaswat28.github.io/hyalo/']] },
    { id: 'mcp', group: 'shipped', name: 'MCP Adapter Layer', org: 'Tech Mahindra', year: '2026', code: 'company',
      desc: 'Exposes legacy telecom backends to AI agents as versioned MCP tools.',
      points: [
        'Idempotent writes, with ambiguous results escalated to a human.',
        'Deny-by-default access control at tool discovery and execution.',
        'Tracing and a tamper-evident audit log, redacted by default. Any agent decision can be reconstructed from one ID.',
        'CI gates block breaking upstream changes, and an LLM-judge eval runs when a tool or model changes.'
      ],
      stat: null, tags: ['Python', 'MCP', 'PostgreSQL', 'OpenTelemetry', 'Docker'] },
    { id: 'streamdouble', group: 'shipped', name: 'streamdouble', org: 'Open source', year: '2026',
      desc: 'Twilio Media Streams simulator for testing voice agents in CI without placing real calls.',
      points: [
        'pip package with a CLI, Python API and pytest plugin. Framework-agnostic, with full Media Streams protocol fidelity over WebSocket.',
        'CI latency gates with JSON and JUnit reports and a GitHub Action.',
        'Caught a barge-in bug in a production agent that stopped listening 8.7 s before audio playback ended.'
      ],
      stat: ['4.3 → 1.3 ms', 'mean frame lateness on Windows (v0.3.0)'],
      links: [['GitHub', 'https://github.com/shaswat28/streamdouble'], ['PyPI', 'https://pypi.org/project/streamdouble']] },
    { id: 'platform', group: 'shipped', name: 'No-Code Agent Platform', org: 'EnsureCare.AI', year: '2026', code: 'company',
      desc: 'A no-code platform for building, testing and publishing AI agents.',
      points: [
        'Agents have to pass automated evals before publishing.',
        'Canary releases with one-click rollback.',
        'Security controls mapped to the OWASP LLM Top 10 and NIST AI guidance.'
      ],
      stat: null, tags: ['LLM evaluation', 'Guardrails', 'Python'] },
    { id: 'assistant', group: 'shipped', name: 'Website AI Assistant', org: 'EnsureCare.AI', year: '2026', code: 'company',
      desc: 'Chat assistant for the company website, on GCP, with a voice version for live demos.',
      points: [
        'Screens for prompt injection and blocks unapproved product claims.',
        'Staff-approved answers are added back to the knowledge base.',
        'The voice version runs a safety check on each sentence before text-to-speech.'
      ],
      stat: null, tags: ['GCP', 'GKE', 'Firestore', 'Guardrails'] },
    { id: 'voice', group: 'shipped', name: 'Outbound Voice Agent', org: 'EnsureCare.AI', year: '2026', code: 'company',
      desc: 'Real-time outbound phone agent.',
      points: [
        'Reused connections to cut time to first token.',
        'Fixed barge-in, turn cancellation and playback sync bugs that only appeared on live calls.',
        'Enforces local calling hours and a do-not-contact list.'
      ],
      stat: ['0.3–0.6 s', 'time to first token, down from 2.1 s'] },
    { id: 'gtm', group: 'shipped', name: 'Go-to-Market Engine', org: 'EnsureCare.AI', year: '2026', code: 'company',
      desc: 'Sales outreach pipeline that ingests contacts, researches accounts and runs multichannel outreach.',
      points: [
        'Ranks contacts with a six-part score covering fit, intent, engagement and deal stage.',
        'AI-written messages need human approval, and spend is capped per contact.'
      ],
      stat: ['1,300', 'contacts ranked'] },
    { id: 'research', group: 'shipped', name: 'Agentic Research Pipeline', org: 'EnsureCare.AI', year: '2026', code: 'company',
      desc: 'Research agents that verify citations and remove fabricated sources from briefs.',
      points: ['Per-citation verification and relevance filtering.', 'Confidence is capped by the evidence found.'],
      stat: null, tags: ['LLM agents', 'Citation verification'] },
    { id: 'chatagent', group: 'shipped', name: 'Google Chat Task Agent', org: 'EnsureCare.AI', year: '2026', code: 'company',
      desc: 'Google Chat agent that creates tasks and tickets from messages and flags duplicates.',
      points: ['Event-driven on Pub/Sub.', 'Two-pass duplicate detection.'],
      stat: ['24 s', 'p99 on constrained hardware'] },
    { id: 'jobagent', group: 'shipped', name: 'Job Application Agent', org: 'Personal', year: '2026', code: 'private',
      desc: 'Tailors a resume to a job posting using only content from the original resume.',
      points: [
        'The LLM is limited to selecting, reordering and lightly rephrasing existing content.',
        'A deterministic validator rejects any claim it can’t trace to the source resume.'
      ],
      stat: null, tags: ['Python', 'FastAPI', 'LLM APIs'] },
    { id: 'powder', group: 'earlier', name: 'Powder Flow Classifier', org: 'CMC.AI', year: '2025', code: 'company',
      desc: 'Random Forest models for powder flow, extended from single materials to mixtures.',
      points: ['2, 3 and 5-class versions.', 'Mixture features aggregated by mass ratio.', 'Batch prediction with scikit-learn and Joblib.'],
      stat: ['90%+', 'macro-F1, simplified regimes'] },
    { id: 'etl', group: 'earlier', name: 'E-Commerce ETL Pipeline', org: 'Personal', year: '',
      desc: 'PySpark ETL from the Olist e-commerce dataset into a MySQL star schema, with business reports.',
      points: ['Separate extract, transform and load modules.', 'Reports on category revenue, top customers, shipping and hourly orders.'],
      stat: ['100K+', 'records across 9 tables'],
      links: [['GitHub', 'https://github.com/shaswat28/olist-ecommerce-etl-pipeline']] },
    { id: 'heart', group: 'earlier', name: 'Heart Disease Survey Analysis', org: 'SJSU coursework, team of 4', year: '2025',
      desc: 'Exploratory analysis of the CDC’s 2022 BRFSS survey for heart disease risk factors.',
      points: ['Demographics, habits, medical history and preventive care against heart attack, angina and stroke.', 'Built with pandas, seaborn, plotly and scipy.'],
      stat: ['40', 'survey variables analysed'],
      links: [['GitHub', 'https://github.com/sjsu-cs133-f25/team6-healthdata']] },
    { id: 'habit75', group: 'earlier', name: 'Habit75', org: 'Personal, iOS', year: '',
      desc: 'An iOS tracker for the 75-day challenge, combining daily logs and HealthKit data.',
      points: ['Reads steps, active energy and hydration from HealthKit.', 'Offline, local-first storage with SwiftData.', 'Charts for heart rate and weekly consistency.'],
      stat: null, tags: ['Swift', 'SwiftData', 'HealthKit'],
      links: [['Case study', 'https://github.com/shaswat28/Habit75-Technical-Case-Study']] }
  ],
  contact: {
    blurb: 'Email me about AI engineering or open source work.',
    email: 'shaswatwork@gmail.com',
    github: 'https://github.com/shaswat28',
    linkedin: 'https://www.linkedin.com/in/shaswat-sharma28/',
    resume: 'resume.pdf'
  }
};
