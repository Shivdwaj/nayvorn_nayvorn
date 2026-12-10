export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: {
    label: string;
    href: string;
    description: string;
  }[];
}

export const BRAND = {
  company: "NAYVORN",
  product: "NetrIQ",
  tagline: "Intelligent Cybersecurity. Autonomous Defense.",
  mission:
    "To make digital environments more secure through intelligent threat visibility, trusted security telemetry and controlled autonomous defense.",
  copyright: "© 2026 Nayvorn. All rights reserved.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Platform",
    href: "/platform",
    children: [
      {
        label: "NetrIQ Overview",
        href: "/platform",
        description:
          "Unified network visibility, telemetry validation, and controlled defense.",
      },
      {
        label: "Core Capabilities",
        href: "/platform#capabilities",
        description:
          "Nine integrated modules from sensor ingestion to staged containment.",
      },
      {
        label: "Dashboard Concept",
        href: "/platform#dashboard",
        description:
          "Illustrative SOC interface for telemetry, trust, and response posture.",
      },
    ],
  },
  {
    label: "Technology",
    href: "/technology",
    children: [
      {
        label: "Architecture Pipeline",
        href: "/technology#architecture",
        description:
          "How signals flow from sensors through trust scoring to containment.",
      },
      {
        label: "Sensor Trust Engine",
        href: "/technology#sensor-trust",
        description:
          "Continuous integrity verification for Suricata, Zeek, and telemetry feeds.",
      },
      {
        label: "ARC & Staged Containment",
        href: "/technology#arc",
        description:
          "Policy-governed autonomous response with graduated safety boundaries.",
      },
      {
        label: "Self-Defense & Adversarial Testing",
        href: "/technology#resilience",
        description:
          "Control-plane protection and continuous adversarial validation.",
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      {
        label: "Enterprise & SME Security",
        href: "/solutions#enterprise",
        description:
          "Deep network visibility and controlled containment scaled to your team.",
      },
      {
        label: "SOC & MSSP Operations",
        href: "/solutions#soc-mssp",
        description:
          "Trusted telemetry and policy-driven triage for security operations.",
      },
      {
        label: "Research & Validation Labs",
        href: "/solutions#research",
        description:
          "Adversarial scenario testing and sensor resilience evaluation.",
      },
    ],
  },
  { label: "About Us", href: "/about" },
  { label: "Resources", href: "/resources" },
];

export const HERO_CONTENT = {
  eyebrow: "NAYVORN // NETRIQ PLATFORM",
  headlineLine1: "See Beyond Threats.",
  headlineLine2: "Take Control of Your Network.",
  supportingText:
    "NetrIQ is an intelligent cybersecurity platform that transforms network activity into actionable security intelligence, validates sensor integrity, and enables controlled autonomous threat containment.",
  primaryCta: { label: "Explore NetrIQ", href: "/platform" },
  secondaryCta: { label: "Contact Our Team", href: "/contact" },
};

export interface ProblemChallenge {
  id: string;
  code: string;
  title: string;
  summary: string;
  detail: string;
  impact: string;
}

export const PROBLEM_CHALLENGES: ProblemChallenge[] = [
  {
    id: "visibility",
    code: "CH-01",
    title: "Limited Network Visibility",
    summary:
      "Blind spots across east-west traffic, segmented subnets, and hybrid infrastructure leave subtle lateral movement unobserved.",
    detail:
      "Without continuous inspection of raw network telemetry across all critical segments, attackers exploit unmonitored paths long before perimeter alarms trigger.",
    impact: "Unobserved lateral traversal and delayed detection of anomalous flows.",
  },
  {
    id: "evolving-threats",
    code: "CH-02",
    title: "Sophisticated & Evolving Threats",
    summary:
      "Adaptive adversaries, living-off-the-land techniques, and low-and-slow reconnaissance evade static signatures.",
    detail:
      "Legacy rule-matching alone struggles to correlate multi-stage behaviors across protocols, timing patterns, and subtle deviations in host activity.",
    impact: "High-consequence threats slip past signature-only inspection.",
  },
  {
    id: "untrusted-sensors",
    code: "CH-03",
    title: "Untrusted or Compromised Security Sensors",
    summary:
      "Security platforms rarely verify whether their own underlying sensors are healthy, un-tampered, or reporting authentic telemetry.",
    detail:
      "If an adversary degrades, blinds, or spoofs a telemetry collector, downstream analytics operate on corrupted assumptions while appearing green.",
    impact: "Silent blind spots and manipulated security decisions.",
  },
  {
    id: "delayed-response",
    code: "CH-04",
    title: "Delayed Incident Response",
    summary:
      "Manual triage bottlenecks force defenders to react hours or days after initial compromise indicators appear.",
    detail:
      "Alert queues overwhelm analysts, while all-or-nothing automated blocking risks disrupting critical production services.",
    impact: "Extended attacker dwell time or operational disruption.",
  },
  {
    id: "isolated-tools",
    code: "CH-05",
    title: "Security Tools Operating in Isolation",
    summary:
      "Disconnected collectors, detection engines, and enforcement mechanisms create fragmented context and brittle workflows.",
    detail:
      "When telemetry validation, detection intelligence, and response governance live in separate silos, defenders lose cohesive control.",
    impact: "Fragmented investigations and inconsistent policy enforcement.",
  },
];

export interface NetriqCapability {
  number: string;
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  telemetryTag: string;
}

export const NETRIQ_CAPABILITIES: NetriqCapability[] = [
  {
    number: "01",
    id: "network-visibility",
    title: "Network Visibility & Sensor Ingestion",
    category: "Telemetry Foundation",
    description:
      "Collect and process network security telemetry from supported security sensors and data sources, including Suricata and Zeek.",
    highlights: [
      "Unified ingestion of structured alerts and rich protocol metadata",
      "Support for Suricata and Zeek telemetry pipelines",
      "Normalized event representation for downstream correlation",
    ],
    telemetryTag: "SURICATA // ZEEK // TELEMETRY INGEST",
  },
  {
    number: "02",
    id: "sensor-trust",
    title: "Sensor Trust Engine",
    category: "Telemetry Integrity",
    description:
      "Evaluate sensor reliability, validate incoming telemetry, and identify suspicious or compromised sensor behaviour.",
    highlights: [
      "Continuous trust scoring of active telemetry sources",
      "Detection of silent drop-offs, tampering, or anomalous sensor output",
      "Prevents poisoned or degraded feeds from skewing threat decisions",
    ],
    telemetryTag: "TRUST SCORING // INTEGRITY VALIDATION",
  },
  {
    number: "03",
    id: "watchdog-sweeps",
    title: "Watchdog Sweeps",
    category: "Operational Assurance",
    description:
      "Continuously monitor the health and integrity of the security environment and identify conditions requiring attention.",
    highlights: [
      "Scheduled and continuous posture sweeps across platform nodes",
      "Early surfacing of pipeline drift, resource strain, or coverage gaps",
      "Verifies readiness of inspection and response subsystems",
    ],
    telemetryTag: "CONTINUOUS HEALTH // POSTURE SWEEP",
  },
  {
    number: "04",
    id: "threat-detection",
    title: "Threat Detection & Intelligence",
    category: "Analytical Core",
    description:
      "Analyze security events and identify suspicious patterns and potential threats.",
    highlights: [
      "Multi-signal correlation across network flows and sensor events",
      "Behavioral anomaly recognition beyond single-signature alerts",
      "Contextual threat intelligence scoring for analyst clarity",
    ],
    telemetryTag: "CORRELATION // THREAT INTELLIGENCE",
  },
  {
    number: "05",
    id: "response-engine",
    title: "Response Engine",
    category: "Policy Orchestration",
    description:
      "Coordinate security responses based on detected threats and defined policies.",
    highlights: [
      "Translates validated threat findings into structured response plans",
      "Respects organizational policies, asset criticality, and guardrails",
      "Maintains complete auditability across every coordinated action",
    ],
    telemetryTag: "POLICY ENGINE // RESPONSE ORCHESTRATION",
  },
  {
    number: "06",
    id: "arc",
    title: "Autonomous Response Controller (ARC)",
    category: "Autonomous Governance",
    description:
      "Coordinate controlled autonomous response decisions, including staged containment.",
    highlights: [
      "Evaluates threat confidence alongside sensor trust posture",
      "Enforces deterministic safety gates before autonomous execution",
      "Balances rapid defensive action with operational continuity",
    ],
    telemetryTag: "ARC // SAFETY-GATED AUTONOMY",
  },
  {
    number: "07",
    id: "staged-containment",
    title: "Staged Autonomous Containment",
    category: "Graduated Enforcement",
    description:
      "Apply graduated containment actions based on threat severity, confidence, and safety conditions.",
    highlights: [
      "Escalates proportionally from observation and throttling to isolation",
      "Avoids disruptive binary lockouts during ambiguous conditions",
      "Supports reversible containment states with continuous monitoring",
    ],
    telemetryTag: "GRADUATED CONTAINMENT // REVERSIBLE STATES",
  },
  {
    number: "08",
    id: "self-defense",
    title: "Self-Defense Architecture",
    category: "Control-Plane Protection",
    description:
      "Protect critical platform components and maintain the integrity of the security control plane.",
    highlights: [
      "Hardened boundaries around core decision and policy services",
      "Detects interference directed at NetrIQ infrastructure itself",
      "Preserves trusted decision-making under active pressure",
    ],
    telemetryTag: "CONTROL-PLANE INTEGRITY // SELF-DEFENSE",
  },
  {
    number: "09",
    id: "adversarial-testing",
    title: "Adversarial Testing",
    category: "Resilience Validation",
    description:
      "Evaluate the platform against adversarial scenarios to test its resilience and response mechanisms.",
    highlights: [
      "Exercises detection, sensor trust, and ARC under simulated attacks",
      "Validates containment thresholds before real incidents occur",
      "Identifies edge cases in telemetry integrity and policy behavior",
    ],
    telemetryTag: "ADVERSARIAL SCENARIOS // RESILIENCE CHECK",
  },
];

export interface ArchitectureStage {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  description: string;
  inputs: string;
  outputs: string;
}

export const ARCHITECTURE_STAGES: ArchitectureStage[] = [
  {
    id: "network-env",
    step: "01",
    title: "Network Environment",
    shortLabel: "NETWORK ENVIRONMENT",
    description:
      "Live infrastructure segments, hosts, services, and east-west / north-south network traffic generating raw security signals.",
    inputs: "Packet flows, connection metadata, host communication paths",
    outputs: "Raw network telemetry tapped by distributed sensors",
  },
  {
    id: "sensor-ingestion",
    step: "02",
    title: "Sensor Ingestion",
    shortLabel: "SENSOR INGESTION",
    description:
      "Collects and normalizes telemetry from supported network sensors such as Suricata and Zeek into structured event streams.",
    inputs: "Suricata alerts, Zeek protocol logs, sensor health heartbeats",
    outputs: "Unified, schema-aligned telemetry events",
  },
  {
    id: "sensor-trust",
    step: "03",
    title: "Sensor Trust Engine",
    shortLabel: "SENSOR TRUST ENGINE",
    description:
      "Validates incoming telemetry authenticity, evaluates sensor reliability, and flags tampered or degraded sensor behavior.",
    inputs: "Normalized sensor feeds, continuity checks, behavioral baselines",
    outputs: "Trust-weighted telemetry & sensor integrity signals",
  },
  {
    id: "threat-analysis",
    step: "04",
    title: "Threat Analysis",
    shortLabel: "THREAT ANALYSIS",
    description:
      "Correlates trusted events to surface suspicious patterns, multi-stage anomalies, and actionable threat intelligence.",
    inputs: "Trust-weighted events & cross-protocol correlation context",
    outputs: "Threat assessments with confidence & severity context",
  },
  {
    id: "watchdog-monitoring",
    step: "05",
    title: "Watchdog Monitoring",
    shortLabel: "WATCHDOG MONITORING",
    description:
      "Continuously sweeps platform health, pipeline readiness, and security environment integrity so blind spots never go unnoticed.",
    inputs: "Subsystem telemetry, ingestion state, environment posture",
    outputs: "Operational health verification & condition alerts",
  },
  {
    id: "response-engine",
    step: "06",
    title: "Response Engine",
    shortLabel: "RESPONSE ENGINE",
    description:
      "Maps verified threat assessments against organizational policies and safety constraints to formulate response options.",
    inputs: "Threat assessments, trust posture, configured security policies",
    outputs: "Policy-aligned candidate response actions",
  },
  {
    id: "arc",
    step: "07",
    title: "Autonomous Response Controller",
    shortLabel: "AUTONOMOUS RESPONSE CONTROLLER",
    description:
      "Governs autonomous execution by validating confidence, sensor trust, and safety conditions prior to taking action.",
    inputs: "Candidate actions, trust thresholds, safety conditions",
    outputs: "Authorized, safety-gated containment directives",
  },
  {
    id: "staged-containment",
    step: "08",
    title: "Staged Autonomous Containment",
    shortLabel: "STAGED AUTONOMOUS CONTAINMENT",
    description:
      "Applies graduated containment actions—from heightened monitoring to targeted isolation—proportionate to risk and safety.",
    inputs: "Authorized ARC directives & target network context",
    outputs: "Controlled containment state & audited telemetry feedback",
  },
];

export const DIFFERENTIATORS = [
  {
    id: "sensor-trust",
    title: "Sensor Trust",
    headline: "Verify the Eyes Before Acting on What They See",
    description:
      "Security intelligence is only as reliable as the telemetry behind it. NetrIQ evaluates sensor integrity and trust.",
    contrast: "Most platforms blindly ingest sensor feeds.",
    advantage:
      "NetrIQ continuously evaluates sensor reliability to detect compromised or degraded telemetry before decisions are made.",
  },
  {
    id: "controlled-response",
    title: "Controlled Autonomous Response",
    headline: "Graduated Defense Without Blind Disruption",
    description:
      "Move beyond alert generation with policy-driven, staged containment mechanisms.",
    contrast: "Alerts pile up in queues, while binary blocks break operations.",
    advantage:
      "ARC enforces safety-gated, staged containment proportional to verified threat severity and confidence.",
  },
  {
    id: "platform-self-defense",
    title: "Platform Self-Defense",
    headline: "A Control Plane Built to Protect Itself",
    description:
      "Security infrastructure must protect itself. NetrIQ incorporates mechanisms designed to safeguard its own control plane.",
    contrast: "Attackers increasingly target the security stack directly.",
    advantage:
      "Self-Defense Architecture protects core platform services and preserves decision integrity under stress.",
  },
  {
    id: "adversarial-resilience",
    title: "Adversarial Resilience",
    headline: "Stress-Tested Against Realistic Adversary Pressure",
    description:
      "Evaluate and challenge the platform's defensive capabilities through adversarial testing.",
    contrast: "Static configurations are rarely tested against adaptive evasion.",
    advantage:
      "Built-in adversarial testing challenges detection, trust scoring, and containment logic proactively.",
  },
];

export interface DemoStep {
  step: number;
  timeOffset: string;
  stage: string;
  title: string;
  detail: string;
  telemetry: string;
  confidence: number;
  sensorTrust: number;
  containmentStage: string;
  statusColor: "cyan" | "blue" | "amber" | "crimson" | "emerald";
}

export const AUTONOMOUS_DEMO_STEPS: DemoStep[] = [
  {
    step: 1,
    timeOffset: "T+00.0s",
    stage: "SIGNAL CAPTURE",
    title: "Suspicious Activity Is Detected",
    detail:
      "Suricata and Zeek sensors observe anomalous outbound beacon intervals and atypical SMB probing originating from workstation node WKSTN-042.",
    telemetry: "SRC 10.24.18.42 -> DST 10.24.90.15:445 // ZEEK_CONN + SURICATA_ALERT",
    confidence: 62,
    sensorTrust: 98,
    containmentStage: "Stage 0 — Passive Observation",
    statusColor: "amber",
  },
  {
    step: 2,
    timeOffset: "T+00.8s",
    stage: "SENSOR TRUST ENGINE",
    title: "Telemetry Is Evaluated",
    detail:
      "Sensor Trust Engine validates continuity, sequence integrity, and cross-sensor agreement across edge collectors to confirm telemetry has not been spoofed or degraded.",
    telemetry: "SENSOR_EDGE_03 TRUST=VALIDATED // WATCHDOG_HEALTH=NOMINAL",
    confidence: 74,
    sensorTrust: 99,
    containmentStage: "Stage 0 — Verified Telemetry",
    statusColor: "cyan",
  },
  {
    step: 3,
    timeOffset: "T+01.9s",
    stage: "THREAT INTELLIGENCE",
    title: "Threat Confidence Is Assessed",
    detail:
      "Threat Detection & Intelligence correlates repeated credential enumeration patterns with anomalous DNS staging queries, raising composite threat confidence.",
    telemetry: "CORRELATION_ID=NV-8841 // PATTERN=LATERAL_DISCOVERY_CHAIN",
    confidence: 91,
    sensorTrust: 99,
    containmentStage: "Stage 1 — Elevated Scrutiny",
    statusColor: "crimson",
  },
  {
    step: 4,
    timeOffset: "T+02.6s",
    stage: "AUTONOMOUS RESPONSE CONTROLLER",
    title: "ARC Coordinates the Response",
    detail:
      "ARC verifies policy eligibility, confirms high sensor trust, checks business-service safety boundaries, and authorizes a graduated containment posture.",
    telemetry: "ARC_POLICY=CORP_WORKSTATION_GUARD // SAFETY_GATE=PASSED",
    confidence: 91,
    sensorTrust: 99,
    containmentStage: "Stage 2 — ARC Authorization",
    statusColor: "blue",
  },
  {
    step: 5,
    timeOffset: "T+03.4s",
    stage: "STAGED CONTAINMENT",
    title: "A Staged Containment Decision Is Initiated",
    detail:
      "Instead of taking down an entire subnet, NetrIQ applies targeted containment on WKSTN-042 lateral pathways while preserving control-plane visibility.",
    telemetry: "ACTION=TARGETED_PATH_ISOLATION // SCOPE=WKSTN-042_EGRESS_LATERAL",
    confidence: 94,
    sensorTrust: 99,
    containmentStage: "Stage 3 — Controlled Isolation",
    statusColor: "cyan",
  },
  {
    step: 6,
    timeOffset: "T+04.5s",
    stage: "AUDIT & WATCHDOG",
    title: "The Response Is Recorded and Monitored",
    detail:
      "Containment state, full evidence chain, and sensor health are logged for SOC review while Watchdog Sweeps continue verifying environment stability.",
    telemetry: "AUDIT_LOG=COMMITTED // CONTAINMENT_STATE=ACTIVE_MONITORED",
    confidence: 94,
    sensorTrust: 99,
    containmentStage: "Stage 3 — Verified & Monitored",
    statusColor: "emerald",
  },
];

export interface UseCaseAudience {
  id: string;
  segment: string;
  title: string;
  description: string;
  focusAreas: string[];
}

export const AUDIENCE_USE_CASES: UseCaseAudience[] = [
  {
    id: "sme",
    segment: "GROWING ORGANIZATIONS",
    title: "Small & Medium Enterprises",
    description:
      "Gain enterprise-grade network visibility and policy-governed containment without requiring a large round-the-clock analyst team.",
    focusAreas: [
      "Clear visibility into network behavior",
      "Controlled staged response with safety guardrails",
      "Automated watchdog checks for platform health",
    ],
  },
  {
    id: "enterprise",
    segment: "GLOBAL INFRASTRUCTURE",
    title: "Enterprise Security Teams",
    description:
      "Unify fragmented sensor telemetry, verify telemetry integrity across complex network segments, and govern autonomous containment with precision.",
    focusAreas: [
      "Sensor Trust validation across distributed collectors",
      "Graduated containment aligned to asset policies",
      "Control-plane self-defense for critical infrastructure",
    ],
  },
  {
    id: "soc",
    segment: "DEFENSE OPERATIONS",
    title: "Security Operations Centers (SOC)",
    description:
      "Reduce investigation friction by pairing correlated threat intelligence with verified sensor trust and auditable ARC response timelines.",
    focusAreas: [
      "Prioritized events backed by trust context",
      "Transparent, step-by-step response audit trails",
      "Consistent containment execution under pressure",
    ],
  },
  {
    id: "mssp",
    segment: "MANAGED DEFENSE",
    title: "Managed Security Service Providers (MSSPs)",
    description:
      "Operate resilient monitoring and policy-driven defense across client environments with continuous visibility into sensor reliability.",
    focusAreas: [
      "Early detection of sensor degradation or tampering",
      "Policy-governed containment tailored per environment",
      "Watchdog sweeps confirming operational readiness",
    ],
  },
  {
    id: "netsec-admins",
    segment: "INFRASTRUCTURE STEWARDS",
    title: "Network Security Administrators",
    description:
      "Bridge network operations and security response with staged containment designed to isolate threats without unnecessary network disruption.",
    focusAreas: [
      "Suricata and Zeek telemetry integration",
      "Graduated response stages rather than blunt cutoffs",
      "Real-time visibility into containment posture",
    ],
  },
  {
    id: "research-labs",
    segment: "RESILIENCE ENGINEERING",
    title: "Cybersecurity Research & Testing Environments",
    description:
      "Evaluate detection pipelines, sensor trust thresholds, and autonomous response behavior against structured adversarial test scenarios.",
    focusAreas: [
      "Built-in adversarial testing workflows",
      "Observable ARC decision and safety-gate behavior",
      "Controlled experimentation with staged containment",
    ],
  },
];

export const FOOTER_LINKS = {
  platform: [
    { label: "Platform", href: "/platform" },
    { label: "Technology", href: "/technology" },
    { label: "Solutions", href: "/solutions" },
    { label: "Resources", href: "/resources" },
  ],
  company: [
    { label: "About Nayvorn", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};
