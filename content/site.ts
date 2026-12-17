export type YearMonth =
  `${number}-${"01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09" | "10" | "11" | "12"}`;

export type Profile = {
  name: string;
  legalName: string;
  handle: string;
  intro: string;
  introMuted: string;
  now: string;
  location: string;
  email: string;
  links: {
    label: "X" | "GitHub" | "LinkedIn" | "Telegram" | "Substack";
    url: string;
  }[];
  record: string[];
};

export type Project = {
  slug: string;
  mark?: string;
  name: string;
  line: string;
  secondLine?: string;
  year: number;
  url?: string;
  status: "live" | "retired";
  selected?: boolean;
  selectedOrder?: 1 | 2 | 3 | 4 | 5 | 6;
  onCv?: boolean;
};

export type LedgerKind =
  | "company"
  | "ship"
  | "audit"
  | "award"
  | "writing"
  | "talk"
  | "learn"
  | "community";

// A year without a month is allowed only in an unpublished draft.
type Dated =
  { date: YearMonth; todo?: string } | { date: `${number}`; todo: string };

export type LedgerEntry = Dated & {
  kind: LedgerKind;
  text: string;
  detail?: string;
  url?: string;
  ariaLabel?: string;
};

export type Writing = Dated & {
  title: string;
  publisher: string;
  url?: string;
  onCv?: boolean;
};

export type Talk = Dated & { title: string; where: string; url?: string };

export type Role = {
  title: string;
  org: string;
  start: YearMonth | `${number}`;
  end?: YearMonth | `${number}`;
  dateLabel?: string;
  bullets: string[];
};

export type Cv = {
  roleLine: string;
  proof: string[];
  roles: Role[];
  securityWork: string[];
  recognition: string[];
  skills: { label: "Languages" | "Security" | "Build"; items: string[] }[];
  spokenLanguages: string;
  education: string[];
};

export const origin = "https://iamduke.xyz";
export const buildDate = new Date();
export function monthLabel(date: Date | string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
const inKigali = buildDate.getUTCFullYear() >= 2027;
const bountyWins = 14;
const hackathonWins = 3;
const volume = "$100k";
const users = "1,200+";
export const profile: Profile = {
  name: "Duke",
  legalName: "Akachukwu Egboluche",
  handle: "duke.sol",
  email: "duke@gloam.trade",
  location: inKigali ? "Kigali, Rwanda" : "Jos, Nigeria",
  intro:
    "I’m Duke. I build Gloam, the privacy layer for onchain finance, and I audit smart contracts across EVM, Solana and Rust.",
  introMuted: inKigali
    ? "Founder of Gloam Labs. Formerly Head of Security at SMC DAO. Kigali and remote."
    : "Founder of Gloam Labs. Formerly Head of Security at SMC DAO. Based in Jos, moving to Kigali in January 2027.",
  now: inKigali
    ? "building Gloam, and studying at African Leadership University in Kigali."
    : "Gloam is live on eight chains, and I start at African Leadership University in January 2027.",
  links: [
    { label: "X", url: "https://x.com/dukedotsol" },
    { label: "GitHub", url: "https://github.com/cryptoduke01" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/akachukwuu" },
    { label: "Telegram", url: "https://t.me/dukedotsol" },
    { label: "Substack", url: "https://dukesol.substack.com" },
  ],
  record: [
    `${bountyWins} Superteam Earn bounty wins`,
    `${hackathonWins} hackathon wins`,
    "Core member, Superteam Nigeria",
    "Building onchain since 2023",
  ],
};
export const pages = {
  "/": {
    title: `${profile.name}, founder of Gloam and security researcher`,
    description:
      "Duke builds Gloam, the privacy layer for onchain finance, and audits smart contracts across EVM, Solana and Rust. Every claim here links to its proof.",
  },
  "/writing": {
    title: `Writing · ${profile.name}`,
    description:
      "Research and commissioned pieces on onchain finance, security and Solana, for BullpenFi, Bento Guard, Trepa and more.",
    heading: "Writing",
    intro:
      "Research, explainers and commissioned pieces on onchain finance, security and Solana.",
  },
  "/archive": {
    title: `Archive · ${profile.name}`,
    description: "Every project Duke has built since 2023, live and retired.",
    heading: "Archive",
    intro:
      "Everything else I’ve built since 2023. Some are live, some are retired.",
  },
  "/cv": {
    title: `${profile.legalName}, CV`,
    description:
      "Founder of Gloam Labs. Former Head of Security at SMC DAO. Percolator audit quoted by Anatoly Yakovenko.",
  },
  "/404": {
    title: `Not found · ${profile.name}`,
    heading: "Nothing here.",
    intro: "This page moved or never existed. The home page has everything.",
  },
};
export const quote = {
  text: "“Don’t trust, verify.”",
  caption:
    "Anatoly Yakovenko, co-founder of Solana, on my Percolator Phase 1 audit, Feb 2026",
};
export const socialRoles = "Engineer, Writer, Security Researcher";
export const projects: Project[] = [
  {
    slug: "gloam",
    mark: "gloam.png",
    name: "Gloam",
    line: "Private stablecoin payments for people, teams and AI agents.",
    secondLine: `Live on eight chains. ${volume} shielded volume and ${users} users as of Dec 2026.`,
    year: 2026,
    status: "live",
    url: "https://gloam.trade",
    selected: true,
    selectedOrder: 1,
  },
  {
    slug: "percolator-audit",
    mark: "percolator-audit.svg",
    name: "Percolator audit",
    line: "Independent Phase 1 audit of Toly’s risk engine, then a TypeScript SDK on npm.",
    secondLine: "Quoted by Anatoly Yakovenko.",
    year: 2026,
    status: "live",
    url: "https://x.com/toly/status/2020528646163689624",
    selected: true,
    selectedOrder: 2,
  },
  {
    slug: "kensho",
    mark: "kensho.svg",
    name: "Kensho",
    line: "An open Web3 security playbook for EVM, DeFi and Rust.",
    secondLine: "Built on one rule: prove every finding, never assume.",
    year: 2026,
    status: "live",
    url: "https://github.com/cryptoduke01/kensho",
    selected: true,
    selectedOrder: 3,
  },
  {
    slug: "hanko",
    mark: "hanko.png",
    name: "Hanko",
    line: "Splits a tokenized stock into three tokens that always recombine into one share.",
    secondLine: "Solana vault with Pyth settlement.",
    year: 2026,
    status: "live",
    url: "https://hankolabs.xyz",
    selected: true,
    selectedOrder: 4,
  },
  {
    slug: "keryx",
    mark: "keryx.png",
    name: "Keryx",
    line: "Pay-per-call payments for AI agents over x402.",
    secondLine: "USDC settlement on Arc.",
    year: 2026,
    status: "live",
    url: "https://keryxhq.xyz",
    selected: true,
    selectedOrder: 5,
  },
  {
    slug: "onca",
    mark: "onca.png",
    name: "Onca",
    line: "A manipulation-resistant DePIN oracle for prediction markets.",
    secondLine: "Solana tools for agents that never hold a key that can spend.",
    year: 2026,
    status: "live",
    url: "https://onca.run",
    selected: true,
    selectedOrder: 6,
  },
  {
    slug: "aumo",
    mark: "aumo.png",
    name: "Aumo",
    line: "An AI agent that puts idle USDT0 to work on X Layer,",
    secondLine: "inside limits written into the contract",
    year: 2026,
    status: "live",
    url: "https://aumo.finance",
  },
  {
    slug: "notch",
    mark: "notch.png",
    name: "notch",
    line: "A token launchpad that ranks and pays creators by survival",
    year: 2026,
    status: "live",
    url: "https://gonotch.fun",
  },
  {
    slug: "celano",
    name: "Celano",
    line: "A confidential yield treasury on Zama FHEVM",
    year: 2026,
    status: "live",
    url: "https://celano.vercel.app",
  },
  {
    slug: "bulldropper",
    name: "Bulldropper",
    line: "Finds viral posters on X and airdrops to them, custody-free",
    year: 2026,
    status: "live",
    url: "https://bulldropper.xyz",
  },
  {
    slug: "vector",
    mark: "vector.png",
    name: "Vector",
    line: "An AI trading agent with a signal jury and hard risk caps",
    year: 2026,
    status: "retired",
    url: "https://github.com/cryptoduke01/vector",
  },
  {
    slug: "sagapad-agent-skills",
    name: "SagaPad agent skills",
    line: "Two agent skills, 1st place on the SagaPad side track",
    year: 2026,
    status: "live",
    url: "https://github.com/cryptoduke01/hackathon-social-playbook-skill",
  },
  {
    slug: "swindle",
    mark: "swindle.png",
    name: "Swindle",
    line: "An AI chess arena with USDC wagers on Solana",
    year: 2026,
    status: "retired",
  },
  {
    slug: "siren",
    mark: "siren.png",
    name: "Siren",
    line: "Prediction market terminal across Kalshi and Polymarket, 2nd at Build With Torque",
    year: 2025,
    status: "retired",
  },
  {
    slug: "deriverse-dashboard",
    name: "Deriverse Dashboard",
    line: "Trading analytics decoded from Solana wallet history",
    year: 2026,
    status: "live",
    url: "https://deriverseboard.vercel.app",
  },
  {
    slug: "crewdeck",
    name: "crewdeck",
    line: "A marketplace for Web3 marketing agencies, co-built with Netrovert",
    year: 2025,
    status: "live",
    url: "https://crewdeck.vercel.app",
  },
  {
    slug: "solweekly",
    mark: "solana.png",
    name: "solweekly",
    line: "A weekly Solana roundup for developers",
    year: 2025,
    status: "retired",
    url: "https://github.com/cryptoduke01/sol-weekly",
  },
  {
    slug: "solana-analytics-dashboard",
    mark: "solana.png",
    name: "Solana Analytics Dashboard",
    line: "Ecosystem metrics and liquidity flows",
    year: 2025,
    status: "live",
    url: "https://solanaboard.vercel.app",
  },
  {
    slug: "blockfest-leaderboard",
    name: "Blockfest Leaderboard",
    line: "Leaderboard for Blockfest Africa",
    year: 2025,
    status: "live",
    url: "https://blockfestboard.vercel.app",
  },
  {
    slug: "kd-essence",
    mark: "kd-essence.png",
    name: "KD Essence",
    line: "Brand identity and storefront for a perfume brand, client work",
    year: 2025,
    status: "live",
    url: "https://kdessence.vercel.app",
  },
  {
    slug: "artvault",
    name: "Artvault",
    line: "A marketplace for digital artists",
    year: 2025,
    status: "live",
    url: "https://theartvault.vercel.app",
  },
  {
    slug: "regenerates",
    name: "Regenerates",
    line: "Site for a community of believers in Web3",
    year: 2025,
    status: "live",
    url: "https://regenerates.vercel.app",
  },
];
export function projectUrl(slug: string) {
  const url = projects.find((p) => p.slug === slug)?.url;
  if (!url) throw new Error("Missing project URL for " + slug);
  return url;
}
export const sdkUrl = "https://www.npmjs.com/package/@percolatortool/sdk";
export const reportUrl = "https://www.gloam.trade/security";
export const launchUrl = "https://www.gloam.trade/transparency";
const aggregator: Writing = {
  date: "2026-06",
  title: "The Aggregator Inversion",
  publisher: "BullpenFi Research",
  url: "https://x.com/dukedotsol/status/2071574396913799179",
};
const agentSecurity: Writing = {
  date: "2026-05",
  title: "The Security Layer for Solana’s Agent Economy",
  publisher: "Bento Guard",
  url: "https://x.com/dukedotsol/status/2058928188869251544",
};
const predictions: Writing = {
  date: "2026-05",
  title: "Prediction Markets Are Not Gambling",
  publisher: "Essay",
  url: "https://x.com/dukedotsol/status/2056394239076888885",
};
const precisionGap: Writing = {
  date: "2026-05",
  title: "The Precision Gap",
  publisher: "Trepa",
  url: "https://x.com/dukedotsol/status/2053380243105153478",
};
const bayse: Writing = {
  date: "2026-04",
  title: "Building on Bayse",
  publisher: "API tutorial",
  url: "https://x.com/dukedotsol/status/2041825264334753812",
};
const foundersCorner: Talk = {
  date: "2026-10",
  title: "Founders Corner Ep. 01: building Gloam",
  where: "3rd Variation, video interview",
  url: "https://x.com/3rdvariation/status/2107817012017668444",
};
const startupVillage: Talk = {
  date: "2026-10",
  title: "Privacy in onchain finance",
  where: "Superteam Startup Village, talk",
  url: "https://x.com/dukedotsol/status/2110781233131110815",
};
const solanaDashboard: Writing = {
  date: "2025-04",
  title: "Solana Chain Analysis Dashboard",
  publisher: "Research thread",
  url: "https://x.com/dukedotsol/status/1915826173839388768",
};

// Writing uses publication dates. Award entries use the sponsors’ announcements.
export const writing: Writing[] = [
  aggregator,
  agentSecurity,
  predictions,
  precisionGap,
  bayse,
  {
    date: "2026-02",
    title: "Building a trading analytics dashboard for Deriverse",
    publisher: "Substack, build walkthrough",
    url: "https://dukesol.substack.com/p/building-a-trading-analytics-dashboard",
  },
  {
    date: "2025-11",
    title: "Polymarket Made Billions But Users Made Pennies",
    publisher: "Thread",
    url: "https://x.com/dukedotsol/status/1994812297144144295",
  },
  {
    date: "2025-10",
    title: "WOOFi Pro track entry, Cypherpunk Hackathon (winner)",
    publisher: "Technical writing and research",
    url: "https://x.com/dukedotsol/status/1978997645629661537",
  },
  {
    date: "2025-10",
    title: "Comprehensive Guide on Arcium",
    publisher: "Thread",
    url: "https://x.com/dukedotsol/status/1978491986848972982",
  },
  {
    date: "2025-09",
    title: "GetBlock research thread (1st place)",
    publisher: "GetBlock bounty",
    url: "https://x.com/dukedotsol/status/1962664781212451044",
  },
  solanaDashboard,
];
export const talks: Talk[] = [foundersCorner, startupVillage];
export const ledger: LedgerEntry[] = [
  {
    date: "2026-12",
    kind: "company",
    text: "Incorporated Gloam Labs, Inc.",
    url: projectUrl("gloam"),
  },
  {
    date: "2026-12",
    kind: "ship",
    text: "Launched Gloam on Starknet with the Starknet Foundation",
    url: "https://www.gloam.trade/docs/starknet",
  },
  {
    date: "2026-11",
    kind: "audit",
    text: "Kann Audits reviewed Gloam’s vault contracts: 0 Critical, 0 High, 0 Medium",
    detail: "Vault contracts. Report public on gloam.trade/security.",
    url: reportUrl,
  },
  {
    date: "2026-10",
    kind: "ship",
    text: "Launched Gloam on mainnet: private stablecoin payments with proofs you choose to share",
    url: launchUrl,
  },
  {
    ...foundersCorner,
    kind: "talk",
    text: "Founders Corner Ep. 01, on building Gloam, with 3rd Variation",
  },
  {
    ...aggregator,
    kind: "writing",
    text: `${aggregator.title}, for BullpenFi`,
  },
  {
    date: "2026-06",
    kind: "award",
    text: "1st place, SagaPad side track at Colosseum",
    url: "https://x.com/sagapad_icm/status/2071424533001634014",
  },
  {
    date: "2026-06",
    kind: "award",
    text: "2nd place, Build With Torque, with Siren",
    url: "https://x.com/torqueprotocol/status/2064088212667302189",
  },
  {
    ...agentSecurity,
    kind: "writing",
    text: `${agentSecurity.title}, for Bento Guard`,
  },
  { ...predictions, kind: "writing", text: predictions.title },
  {
    ...precisionGap,
    kind: "writing",
    text: `${precisionGap.title}, for Trepa`,
  },
  {
    ...bayse,
    kind: "writing",
    text: `${bayse.title}, a walkthrough of the Bayse Markets API`,
  },
  {
    date: "2026-02",
    kind: "audit",
    text: "Phase 1 security audit of Toly’s Percolator, quoted by Anatoly Yakovenko",
    detail: "Phase 1 risk-engine review. Quoted by Anatoly Yakovenko.",
    url: projectUrl("percolator-audit"),
  },
  {
    date: "2026-02",
    kind: "ship",
    text: "Published the Percolator TypeScript SDK on npm",
    url: sdkUrl,
  },
  {
    date: "2026-08",
    kind: "ship",
    text: "Published Kensho, an open Web3 security playbook",
    url: "https://github.com/cryptoduke01/kensho/commit/9eb34ebc93456c4fa4958a33557f03788e1c160a",
  },
  {
    date: "2026-09",
    kind: "ship",
    text: "Shipped Hanko for the Solana Foundation Stocklana hackathon",
    url: "https://github.com/cryptoduke01/hanko/blob/main/CHANGELOG.md#v010-stocklana-submission-2026-09-25",
  },
  {
    date: "2026-07",
    kind: "ship",
    text: "Shipped Keryx, pay-per-call payments for AI agents",
    url: "https://x.com/dukedotsol/status/2073894752773439956",
  },
  {
    date: "2026-08",
    kind: "ship",
    text: "Shipped Onca, a DePIN oracle for prediction markets",
    url: "https://x.com/dukedotsol/status/2085371536727310779",
  },
  {
    date: "2026-08",
    kind: "ship",
    text: "Shipped Aumo, an autonomous stablecoin treasury on X Layer",
    url: "https://github.com/cryptoduke01/aumo/commit/d2edde4965df091a9a50597060f3b51053ed248f",
  },
  {
    date: "2026-06",
    kind: "award",
    text: "Jupiter side-track win on Superteam Earn",
    url: "https://x.com/JupDevRel/status/2067993318491836683",
  },
  {
    ...startupVillage,
    kind: "talk",
    text: `${startupVillage.title}, Superteam Startup Village`,
  },
  {
    date: "2025-11",
    kind: "award",
    text: "WOOFi Pro track winner, Cypherpunk Hackathon, for technical writing and research",
    url: "https://x.com/_WOOFi/status/1991512000464318874",
  },
  {
    date: "2025-09",
    kind: "award",
    text: "1st place, GetBlock research bounty, chosen unanimously by the team",
    url: "https://x.com/getblockio/status/1971247475110694938",
  },
  {
    ...solanaDashboard,
    kind: "writing",
    text: `${solanaDashboard.title}, sector research on onchain data`,
  },
  // TODO: The cohort ceremony was in March. Confirm personal graduation before publishing.
  {
    date: "2026-03",
    kind: "learn",
    text: "Graduated from Rektoff’s security researcher program",
    todo: "[personal graduation date and proof link]",
  },
  {
    date: "2025-05",
    kind: "community",
    text: "Joined Superteam Nigeria as a core member",
    url: "https://x.com/dukedotsol/status/2055735462367571984",
  },
];
export const cvProofUrls = [
  launchUrl,
  reportUrl,
  projectUrl("percolator-audit"),
];
export const cvSecurityUrls = [sdkUrl, projectUrl("kensho")];
export const cvProjects = [
  {
    slug: "keryx",
    text: "Keryx: pay-per-call payments for AI agents over x402, settled in USDC on Arc.",
  },
  {
    slug: "hanko",
    text: "Hanko: a tokenized stock split into three tokens that always recombine, a Solana vault with Pyth settlement.",
  },
  {
    slug: "onca",
    text: "Onca: a manipulation-resistant DePIN oracle for prediction markets, built as Rust tools for agents.",
  },
  {
    slug: "aumo",
    text: "Aumo: an autonomous stablecoin treasury agent on X Layer.",
  },
];
export const cv: Cv = {
  roleLine: `Founder, Gloam Labs · Security researcher · ${profile.location} · Remote`,
  proof: [
    `Gloam is live on mainnet on eight chains: ${volume} shielded volume and ${users} users as of Dec 2026.`,
    "Kann Audits reviewed Gloam's vault contracts in Nov 2026 and found no Critical, High or Medium issues.",
    "My independent Phase 1 audit of Toly's Percolator was quoted by Anatoly Yakovenko: \"Don't trust, verify.\" (Feb 2026)",
  ],
  roles: [
    {
      title: "Founder",
      org: "Gloam Labs, Inc.",
      start: "2026",
      dateLabel: "2026 to present",
      bullets: [
        "Built and shipped Gloam, private stablecoin payments for people, teams and AI agents, with proofs users choose to share. Live since Oct 2026 on Robinhood Chain, Base, BNB Chain, Tempo, Ethereum and Elysium, plus Starknet and Solana through partner pools.",
        `Reached ${volume} in shielded volume and ${users} users in the first two months of mainnet, and launched on Starknet with the Starknet Foundation.`,
        "Shipped an SDK, an MCP server listed on the MCP Registry, and plugins for Claude Code, Codex and Cursor that give AI agents spending keys they cannot raise.",
      ],
    },
    {
      title: "Head of Security",
      org: "SMC DAO",
      start: "2026",
      dateLabel: "2026",
      bullets: [
        "Led smart contract and protocol audits across EVM and Solana, from scoping to disclosure and fix verification, proving each finding with fork and local proof-of-concept exploits.",
        "Managed two auditors: assigned scopes, then reviewed and signed off every report before publication.",
        "Wrote Kensho, an open offensive-security playbook for Web3 assessments.",
      ],
      end: "2026",
    },
    {
      title: "Founder and lead developer",
      org: "Siren",
      start: "2025",
      dateLabel: "2025 to 2026",
      bullets: [
        "Built a prediction market terminal across Kalshi (via DFlow) and Polymarket with live order placement, Privy embedded wallets and real-time PnL.",
        "Processed over $2,000 in trading volume and placed 2nd at Build With Torque (Jun 2026).",
      ],
      end: "2026",
    },
    {
      title: "Security researcher, graduate",
      org: "Rektoff",
      start: "2026-01",
      dateLabel: "Jan to Mar 2026",
      bullets: [
        "Completed Rektoff's program on EVM and Solana vulnerability classes, audit method and responsible disclosure.",
      ],
      end: "2026-03",
    },
    {
      title: "Core member",
      org: "Superteam Nigeria",
      start: "2025-05",
      dateLabel: "May 2025 to present",
      bullets: [
        "Run technical workshops and write educational content for Solana developers in Nigeria.",
      ],
    },
  ],
  securityWork: [
    "Percolator: independent Phase 1 audit of Toly's risk engine (Feb 2026), then the Percolator TypeScript SDK on npm as @percolatortool/sdk.",
    "Kensho: an open Web3 assessment playbook for EVM, DeFi and Rust, built on one rule: prove every finding.",
  ],
  recognition: [
    "Commissioned research: The Aggregator Inversion (BullpenFi, Jun 2026), The Security Layer for Solana's Agent Economy (Bento Guard, May 2026), The Precision Gap (Trepa, May 2026).",
    `${bountyWins} Superteam Earn bounty wins ($5,000+ earned). ${hackathonWins} hackathon wins: SagaPad side track (1st), Build With Torque (2nd), Jupiter side track.`,
    "WOOFi Pro track winner, Cypherpunk Hackathon (technical writing and research). 1st place, GetBlock research bounty.",
    "Founders Corner Ep. 01 with 3rd Variation (Oct 2026). Talk: Privacy in onchain finance, Superteam Startup Village.",
  ],
  skills: [
    {
      label: "Languages",
      items: ["TypeScript", "JavaScript", "Rust", "Solidity", "Circom"],
    },
    {
      label: "Security",
      items: [
        "EVM and Solana auditing",
        "fork and PoC exploits",
        "ZK proofs (Circom, Groth16)",
        "responsible disclosure",
      ],
    },
    {
      label: "Build",
      items: [
        "Next.js",
        "React",
        "Node.js",
        "Fastify",
        "Supabase",
        "Anchor",
        "web3.js",
        "MCP servers and SDKs",
      ],
    },
  ],
  spokenLanguages: "English (fluent), Igbo (fluent), French (intermediate)",
  education: [
    "African Leadership University, Kigali, from Jan 2027. BSc (Hons) Software Engineering.",
  ],
};

export function published<T extends LedgerEntry | Writing | Talk>(
  entries: T[],
) {
  return entries
    .filter(
      (entry): entry is T & { url: string; date: YearMonth } =>
        !entry.todo &&
        !!entry.url &&
        /^\d{4}-(0[1-9]|1[012])$/.test(entry.date),
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function byYear<T>(items: T[], year: (item: T) => number) {
  const years = Array.from(new Set(items.map(year))).sort((a, b) => b - a);
  return years.map((value) => ({
    year: value,
    items: items.filter((item) => year(item) === value),
  }));
}
export const selected = projects
  .filter((p) => p.selected)
  .sort((a, b) => a.selectedOrder! - b.selectedOrder!);
