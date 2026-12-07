// The notes themselves come LIVE from Notion (via the notion-notes Supabase function).
// This file only says how each Notion section links to the question bank and exam objectives.
//
// Key = "<day>:<section number>" (the "N." in a "## N. Title" heading), or "<day>:fixes" for
// the "What I corrected" section. Value = [section id, question topics, SY0-701 objective].
//
// A new day (Day 4, 5...) shows up on the site automatically as soon as it's in Notion.
// Its sections get a quiz once questions are written for them and their topics are added here.

const SECTION_MAP = {
  "1:1": ["d1-cia", ["CIA Triad"], "1.2"],
  "1:2": ["d1-nonrep", ["Non-Repudiation"], "1.2"],
  "1:3": ["d1-aaa", ["AAA"], "1.2"],
  "1:4": ["d1-authz", ["Authorization Models"], "4.6"],
  "1:5": ["d1-categories", ["Control Categories"], "1.1"],
  "1:6": ["d1-types", ["Control Types"], "1.1"],
  "1:fixes": ["d1-fixes", [], ""],

  "2:1": ["d2-gap", ["Gap Analysis"], "1.2"],
  "2:2": ["d2-zt", ["Zero Trust"], "1.2"],
  "2:3": ["d2-zta", ["ZT Architecture"], "1.2"],
  "2:4": ["d2-deception", ["Deception Tech"], "1.2"],
  "2:5": ["d2-physical", ["Physical Controls"], "1.2"],
  "2:6": ["d2-detective", ["Sensors & Lighting"], "1.2"],
  "2:7": ["d2-change", ["Change Management"], "1.3"],
  "2:8": ["d2-docs", ["Documentation"], "1.3"],
  "2:fixes": ["d2-fixes", [], ""],

  "3:1": ["d3-basics", ["Crypto Basics"], "1.4"],
  "3:2": ["d3-symasym", ["Symmetric vs Asymmetric"], "1.4"],
  "3:3": ["d3-blockstream", ["Block vs Stream"], "1.4"],
  "3:4": ["d3-asym", ["Asymmetric in Action"], "1.4"],
  "3:5": ["d3-levels", ["Encryption Levels"], "1.4"],
  "3:6": ["d3-hashing", ["Hashing", "Salting & Stretching"], "1.4"],
  "3:7": ["d3-hmac", ["HMAC"], "1.4"],
  "3:8": ["d3-keyex", ["Key Exchange"], "1.4"],
  "3:9": ["d3-sigs", ["Digital Signatures"], "1.4"],
  "3:10": ["d3-certs", ["Certificates"], "1.4"],
  "3:11": ["d3-pki", ["PKI"], "1.4"],
  "3:12": ["d3-tools", ["Crypto Tools", "Obfuscation"], "1.4"],
  "3:13": ["d3-blockchain", ["Blockchain"], "1.4"],
  "3:fixes": ["d3-fixes", [], ""],

  "4:1": ["d4-actors", ["Threat Actors"], "2.1"],
  "4:2": ["d4-motives", ["Motivations"], "2.1"],
  "4:3": ["d4-social", ["Phishing", "Social Engineering"], "2.2"],
  "4:4": ["d4-surfaces", ["Attack Surfaces"], "2.2"],
  "4:5": ["d4-supply", ["Supply Chain"], "2.2"],
  "4:6": ["d4-appvulns", ["Memory Injection", "Buffer Overflow", "Race Conditions & Updates"], "2.3"],
  "4:7": ["d4-web", ["Misconfigurations", "SQL Injection", "XSS & CSRF"], "2.3"],
  "4:8": ["d4-hwvirt", ["Hardware & Firmware", "Hypervisors"], "2.3"],
  "4:9": ["d4-cloud", ["Cloud Threats"], "2.3"],
  "4:10": ["d4-mobile", ["Mobile Devices"], "2.3"],
  "4:11": ["d4-othervulns", ["Zero-Day & Crypto Vulns"], "2.3"],
  "4:fixes": ["d4-fixes", [], ""],

  "5:1": ["d5-malware", ["Malware Types", "Trojans, RATs & Keyloggers"], "2.4"],
  "5:2": ["d5-physical", ["Physical Attacks"], "2.4"],
  "5:3": ["d5-network", ["DoS & DDoS", "DNS Attacks", "On-Path & Wireless"], "2.4"],
  "5:4": ["d5-appattacks", ["Application Attacks", "Replay Attacks"], "2.4"],
  "5:5": ["d5-cryptoattacks", ["Crypto Attacks"], "2.4"],
  "5:6": ["d5-password", ["Password Attacks"], "2.4"],
  "5:7": ["d5-iocs", ["Indicators of Compromise"], "2.4"],
  "5:fixes": ["d5-fixes", [], ""],
  "6:1": ["d6-segment", ["Segmentation & Zoning", "Segmentation & Access"], "2.5"],
  "6:2": ["d6-acl", ["ACLs & Security Groups"], "2.5"],
  "6:3": ["d6-perms", ["Permissions"], "2.5"],
  "6:4": ["d6-config", ["Configuration Management"], "2.5"],
  "6:5": ["d6-patch", ["Patch Management"], "2.5"],
  "6:6": ["d6-leastpriv", ["Least Privilege"], "2.5"],
  "6:7": ["d6-sod", ["Separation of Duties"], "2.5"],
  "6:8": ["d6-offboard", ["Offboarding & Decommissioning"], "2.5"],
  "6:9": ["d6-monitor", ["Access Monitoring"], "2.5"],
  "6:10": ["d6-harden", ["Hardening"], "2.5"],
  "6:fixes": ["d6-fixes", [], ""],
};

// SY0-701 objectives used on the score report.
const OBJECTIVES = {
  "1.1": "Compare and contrast various types of security controls",
  "1.2": "Summarize fundamental security concepts",
  "1.3": "Explain the importance of change management processes and the impact to security",
  "1.4": "Explain the importance of using appropriate cryptographic solutions",
  "2.1": "Compare and contrast common threat actors and motivations",
  "2.2": "Explain common threat vectors and attack surfaces",
  "2.3": "Explain various types of vulnerabilities",
  "2.4": "Given a scenario, analyze indicators of malicious activity",
  "2.5": "Explain the purpose of mitigation techniques used to secure the enterprise",
  "3.1": "Compare and contrast security implications of different architecture models",
  "3.2": "Given a scenario, apply security principles to secure enterprise infrastructure",
  "3.3": "Compare and contrast concepts and strategies to protect data",
  "3.4": "Explain the importance of resilience and recovery in security architecture",
  "4.1": "Given a scenario, apply common security techniques to computing resources",
  "4.2": "Explain the security implications of proper hardware, software, and data asset management",
  "4.3": "Explain various activities associated with vulnerability management",
  "4.4": "Explain security alerting and monitoring concepts and tools",
  "4.5": "Given a scenario, modify enterprise capabilities to enhance security",
  "4.6": "Given a scenario, implement and maintain identity and access management",
  "4.7": "Explain the importance of automation and orchestration related to secure operations",
  "4.8": "Explain appropriate incident response activities",
  "4.9": "Given a scenario, use data sources to support an investigation",
  "5.1": "Summarize elements of effective security governance",
  "5.2": "Explain elements of the risk management process",
  "5.3": "Explain the processes associated with third-party risk assessment and management",
  "5.4": "Summarize elements of effective security compliance",
  "5.5": "Explain types and purposes of audits and assessments",
  "5.6": "Given a scenario, implement security awareness practices",
};

// Filled from the Notion feed by buildNotes().
let NOTES = [], WATCHLIST = [], DAY_SUMMARIES = {};

function buildNotes(feed) {
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
  const used = new Set();
  NOTES = feed.sections.map(s => {
    const meta = SECTION_MAP[s.day + ":" + (s.fixes ? "fixes" : s.num)];
    let id = meta ? meta[0] : `d${s.day}-${slug(s.title) || "section-" + s.order}`;
    while (used.has(id)) id += "-x";
    used.add(id);
    return { id, day: s.day, title: s.fixes ? "Corrections to the Handwritten Notes" : s.title, w: s.w,
      topics: meta ? meta[1] : [], obj: meta ? meta[2] : "", html: s.html };
  });
  DAY_SUMMARIES = {};
  for (const [d, v] of Object.entries(feed.days)) { DAYS[d] = v.name; DAY_SUMMARIES[d] = v.summary; }
  // Link each watchlist line to the section that matches it best.
  const words = s => s.toLowerCase().replace(/<[^>]+>/g, " ").match(/[a-z0-9]{3,}/g) || [];
  WATCHLIST = feed.watchlist.map(line => {
    const lw = words(line);
    let best = null, score = -1;
    for (const n of NOTES) {
      if (!n.topics.length) continue;
      const tw = words(n.title), body = " " + words(n.html).join(" ") + " ";
      const sc = tw.filter(w => lw.some(x => x.slice(0, 6) === w.slice(0, 6))).length * 10 + lw.filter(w => body.includes(" " + w + " ")).length;
      if (sc > score) { score = sc; best = n; }
    }
    return [line, best ? best.id : (NOTES[0] && NOTES[0].id)];
  });
}
