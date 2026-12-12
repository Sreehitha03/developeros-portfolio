export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  stack: string[];
  bullets: string[];
  highlight: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: 'tinydb' | 'saga' | 'vulfix';
  name: string;
  subtitle: string;
  tagline: string;
  stack: string[];
  metrics: ProjectMetric[];
  bullets: string[];
  architecture: string[];
  ideFile: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: 'Sreehitha Kadaveru',
  handle: 'sreehitha',
  initials: 'SK',
  title: 'Software Developer @ IBM',
  subtitle: 'Systems, Distributed Workflows & Full-Stack Engineering',
  location: 'Hyderabad, Telangana, India',
  phone: '+91 7799933397',
  email: 'kadaverusreehitha@gmail.com',
  githubHandle: 'github.com/Sreehitha03',
  githubUrl: 'https://github.com/Sreehitha03',
  linkedinHandle: 'linkedin.com/Sreehitha-kadaveru',
  linkedinUrl: 'https://www.linkedin.com/in/Sreehitha-kadaveru',
  summary:
    'Software Developer building resilient backend platforms at IBM and systems software from first principles—ranging from a 6,000+ line crash-safe C++20 SQL engine (TinyDB) to a fault-tolerant Kafka/PostgreSQL Saga orchestrator and local-LLM security automation.',
  education: {
    institution: 'Indian Institute of Information Technology Dharwad',
    degree: 'B.Tech. in Computer Science',
    cgpa: '8.58',
    period: '2022 – 2026',
    location: 'Dharwad, India',
  },
  quickStats: [
    { label: 'TinyDB Crash Tests', value: '232 runs • 0 data loss' },
    { label: 'Saga Throughput', value: '~1,900 tasks/sec' },
    { label: 'IIIT Dharwad CS', value: '8.58 CGPA' },
  ],
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ibm-swe',
    role: 'Software Developer',
    company: 'IBM',
    location: 'Bangalore, India',
    period: 'Jul 2026 – Present',
    highlight: 'Trading Partner Experience (TPX) Platform',
    stack: ['Java 17', 'Spring Boot', 'Segment', 'Amplitude'],
    bullets: [
      "Contributed to design and development of IBM's Trading Partner Experience (TPX) platform (Java 17, Spring Boot).",
      'Implemented collaborative onboarding interfaces for end-to-end customer and trading partner onboarding.',
      'Integrated Segment and Amplitude analytics to track onboarding behaviour and inform product decisions.',
    ],
  },
  {
    id: 'ibm-intern',
    role: 'Software Developer Intern',
    company: 'IBM',
    location: 'Bangalore, India',
    period: 'Jan 2026 – Jul 2026',
    highlight: 'AS2 Connectivity, MQ Sync & Certificate Rollback',
    stack: ['Java', 'AS2 Protocol', 'Message Queues', 'Certificates'],
    bullets: [
      'Built an AS2 connectivity testing utility combining certificate auth, message exchange and connection validation.',
      'Designed message queue-based synchronization to keep certificate data consistent across two applications.',
      'Implemented certificate rollback to restore the previous working certificate after unsuccessful updates; investigated B2B workflow failures and delivered Java system enhancements.',
    ],
  },
  {
    id: 'franklin-intern',
    role: 'Software Developer Intern',
    company: 'Franklin Templeton',
    location: 'Hyderabad, India',
    period: 'Jun 2024 – Jul 2024',
    highlight: 'Real-Time Vulnerability Dashboard & Secure APIs',
    stack: ['React', 'Node.js', 'MySQL', 'JWT', 'OAuth 2.0', 'RBAC'],
    bullets: [
      'Built a real-time vulnerability dashboard integrating scan feeds to centralize tracking and cut manual triage.',
      'Built secure REST APIs and a React/Node.js app with MySQL, JWT, OAuth 2.0, RBAC and parameterized queries.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tinydb',
    name: 'TinyDB',
    subtitle: 'Crash-Safe Relational Database Engine',
    tagline: '6,000+ lines of C++20 • Slotted Pages • ARIES WAL • MVCC • Browser SQL Studio',
    stack: ['C++20', 'B+ Trees', 'ARIES WAL', 'MVCC', 'React', 'TypeScript'],
    metrics: [
      { label: 'Crash Runs', value: '232 (0 loss)' },
      { label: 'Test Checks', value: '1,900+ / 29 suites' },
      { label: 'Warm Buffer Hit', value: '> 99%' },
      { label: 'Range Scan', value: '11 / 5,000 rows' },
    ],
    bullets: [
      'Built a disk-based SQL engine from scratch in 6,000+ lines of C++20, with slotted-page storage, buffer pool, persistent B+ tree indexes and a parser–planner–executor pipeline.',
      'Implemented WAL-based recovery, page checksums and torn-write repair; 232 randomized crash runs lost no data.',
      'Implemented MVCC snapshot isolation, stable row IDs, version garbage collection and wait-for graph-based deadlock detection with transaction aborts and lock timeouts.',
      'Built a cost-based optimizer and EXPLAIN ANALYZE; an indexed range query examined 11 of 5,000 rows, with warm-run buffer hit rates above 99%.',
      'Built a multi-client TCP server and browser SQL Studio; tested with 10 concurrent clients, 29 suites (1,900+ checks).',
    ],
    architecture: [
      'SQL Parser → Cost-Based Planner → Volcano Executor',
      'MVCC Snapshot Manager + Wait-For Deadlock Graph',
      'Persistent B+ Tree Indexes + Buffer Pool (>99% hit rate)',
      'ARIES-style WAL + Checksums + Torn-Write Repair',
    ],
    ideFile: '/home/sreehitha/projects/tinydb/wal_recovery.cpp',
  },
  {
    id: 'saga',
    name: 'Distributed Workflow & Saga Engine',
    subtitle: 'Fault-Tolerant DAG Orchestrator & AI Governance',
    tagline: 'Java 17 • Spring Boot • PostgreSQL • Kafka • Redis • Spring AI',
    stack: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Redis', 'Spring AI'],
    metrics: [
      { label: 'Throughput', value: '~1,900 tasks/sec' },
      { label: 'P99 Latency', value: '134 ms' },
      { label: 'Duplicate Claims', value: '0 / 200 tasks' },
      { label: 'Worker Slots', value: '16 parallel' },
    ],
    bullets: [
      'Built a fault-tolerant DAG orchestrator with parallel scheduling and FOR UPDATE SKIP LOCKED task claiming.',
      'Benchmarked ~1,900 tasks/sec, 134 ms P99 scheduling latency and zero duplicate claims across 200 tasks (16 slots).',
      'Implemented transactional outbox, idempotent handling, leases, heartbeats and fencing tokens for crash recovery.',
      'Validated Saga compensation on a simulated settlement pipeline: reverses payments, skips dependents on failure.',
      'Built AI-agent governance with budget-aware model routing, tool permissions, tenant quotas and approval gates.',
    ],
    architecture: [
      'DAG Scheduler → PostgreSQL FOR UPDATE SKIP LOCKED',
      'Transactional Outbox → Kafka Event Bus + Redis Leases',
      'Fencing Tokens & Heartbeats → Crash Recovery',
      'Saga Compensator + Spring AI Budget/Approval Governance',
    ],
    ideFile: '/home/sreehitha/projects/saga-engine/OutboxScheduler.java',
  },
  {
    id: 'vulfix',
    name: 'VulFix',
    subtitle: 'AI-Powered Vulnerability Triage',
    tagline: 'Python • Trivy • Local Ollama (Gemma-3-1B) • Git API Auto-PRs',
    stack: ['Python', 'Trivy', 'Ollama', 'Gemma-3-1B', 'Git API', 'CI/CD'],
    metrics: [
      { label: 'Local Model', value: 'Gemma-3-1B' },
      { label: 'Scanner', value: 'Trivy Feeds' },
      { label: 'Remediation', value: 'Auto Git PRs' },
      { label: 'Integration', value: 'CI/CD Pipeline' },
    ],
    bullets: [
      'Built an AI agent that classifies Trivy vulnerability findings into true and false positives using a local LLM (Gemma-3-1B), generates explanations, and automatically opens remediation PRs via Git API.',
      'Developed a CI/CD-integrated security automation module to streamline vulnerability triage and remediation within existing development workflows.',
    ],
    architecture: [
      'CI/CD Trigger → Trivy Vulnerability JSON Scan',
      'Local Ollama (Gemma-3-1B) → True/False Positive Classifier',
      'Explanation & Patch Generator → Reachability Context',
      'Git API → Automated Remediation Pull Request',
    ],
    ideFile: '/home/sreehitha/projects/vulfix/triage_agent.py',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Java', 'C++', 'C', 'Python', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    category: 'Backend & Messaging',
    items: ['Spring Boot', 'REST APIs', 'Kafka', 'Message Queues', 'Node.js', 'JWT', 'OAuth 2.0'],
  },
  {
    category: 'Databases & Systems',
    items: ['PostgreSQL', 'MySQL', 'Redis', 'MongoDB', 'MVCC', 'WAL', 'B+ Trees'],
  },
  {
    category: 'Tools & AI',
    items: ['Git', 'Docker', 'React', 'Trivy', 'Spring AI', 'Ollama'],
  },
];
