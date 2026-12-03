// Lectern avatars: 12 original illustrated characters, drawn as SVG (100×100).
// avatarSVG(id) returns markup; avatarHTML(settings, size) picks the user's avatar or uploaded photo.
const AVATARS = [
  { id: "cat", name: "Cipher Cat", bg: ["#f472b6", "#8b5cf6"], art: `
    <path d="M20 100c2-16 14-24 30-24s28 8 30 24Z" fill="#ea7c2b"/>
    <polygon points="27,46 30,18 47,36" fill="#fb923c"/><polygon points="73,46 70,18 53,36" fill="#fb923c"/>
    <polygon points="31,40 32,25 42,36" fill="#fecdd3"/><polygon points="69,40 68,25 58,36" fill="#fecdd3"/>
    <circle cx="50" cy="56" r="25" fill="#fb923c"/>
    <path d="M36 40c4-4 9-5 14-5s10 1 14 5c-4 2-9 3-14 3s-10-1-14-3Z" fill="#ea7c2b"/>
    <ellipse cx="41" cy="55" rx="3.6" ry="5.2" fill="#1f2937"/><ellipse cx="59" cy="55" rx="3.6" ry="5.2" fill="#1f2937"/>
    <circle cx="42.2" cy="53" r="1.3" fill="#fff"/><circle cx="60.2" cy="53" r="1.3" fill="#fff"/>
    <path d="M47.5 63h5l-2.5 3Z" fill="#f43f5e"/><path d="M45 68c2 2 3.5 2 5 0 1.5 2 3 2 5 0" stroke="#7c2d12" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M30 62h-9M30 66l-8 3M70 62h9M70 66l8 3" stroke="#7c2d12" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M23 56a27 27 0 0 1 54 0" stroke="#111827" stroke-width="5" fill="none"/>
    <rect x="17" y="50" width="10" height="17" rx="4" fill="#111827"/><rect x="73" y="50" width="10" height="17" rx="4" fill="#111827"/>
    <rect x="19" y="53" width="3" height="11" rx="1.5" fill="#22d3ee"/><rect x="78" y="53" width="3" height="11" rx="1.5" fill="#22d3ee"/>` },
  { id: "fox", name: "Firewall Fox", bg: ["#14b8a6", "#0ea5e9"], art: `
    <path d="M22 100c3-14 14-21 28-21s25 7 28 21Z" fill="#ea580c"/><path d="M40 100l10-18 10 18Z" fill="#fff7ed"/>
    <polygon points="22,44 24,14 44,34" fill="#f97316"/><polygon points="78,44 76,14 56,34" fill="#f97316"/>
    <polygon points="24,26 24,14 33,22" fill="#1f2937"/><polygon points="76,26 76,14 67,22" fill="#1f2937"/>
    <path d="M20 44c0-12 13-16 30-16s30 4 30 16c0 14-14 34-30 36-16-2-30-22-30-36Z" fill="#f97316"/>
    <path d="M22 48c8 2 16 8 20 18 2 6 5 12 8 14 3-2 6-8 8-14 4-10 12-16 20-18-4 16-16 30-28 32-12-2-24-16-28-32Z" fill="#fff7ed"/>
    <ellipse cx="39" cy="50" rx="3.4" ry="4.4" fill="#1f2937"/><ellipse cx="61" cy="50" rx="3.4" ry="4.4" fill="#1f2937"/>
    <circle cx="40.2" cy="48.4" r="1.2" fill="#fff"/><circle cx="62.2" cy="48.4" r="1.2" fill="#fff"/>
    <ellipse cx="50" cy="74" rx="4.2" ry="3.2" fill="#1f2937"/>
    <path d="M44 92l6-4 6 4v4c0 3-3 5-6 6-3-1-6-3-6-6Z" fill="#facc15" stroke="#a16207" stroke-width="1"/>` },
  { id: "robot", name: "Root Robot", bg: ["#22d3ee", "#6366f1"], art: `
    <path d="M50 24V14" stroke="#cbd5e1" stroke-width="3"/><circle cx="50" cy="11" r="4.5" fill="#f43f5e"/>
    <rect x="18" y="38" width="8" height="16" rx="3" fill="#94a3b8"/><rect x="74" y="38" width="8" height="16" rx="3" fill="#94a3b8"/>
    <rect x="24" y="24" width="52" height="44" rx="12" fill="#e2e8f0"/>
    <rect x="31" y="33" width="38" height="18" rx="9" fill="#0f172a"/>
    <circle cx="42" cy="42" r="4.5" fill="#22d3ee"/><circle cx="58" cy="42" r="4.5" fill="#22d3ee"/>
    <circle cx="43" cy="40.5" r="1.3" fill="#fff"/><circle cx="59" cy="40.5" r="1.3" fill="#fff"/>
    <path d="M40 58h20" stroke="#64748b" stroke-width="3" stroke-linecap="round"/><path d="M45 56v4M50 56v4M55 56v4" stroke="#e2e8f0" stroke-width="1.5"/>
    <path d="M26 100V82c0-6 5-10 11-10h26c6 0 11 4 11 10v18Z" fill="#cbd5e1"/>
    <rect x="42" y="80" width="16" height="13" rx="3" fill="#6366f1"/><path d="M46 80v-3a4 4 0 0 1 8 0v3" stroke="#6366f1" stroke-width="2.4" fill="none"/>
    <circle cx="50" cy="86" r="2" fill="#e0e7ff"/>` },
  { id: "owl", name: "Night Owl", bg: ["#6366f1", "#1e1b4b"], art: `
    <circle cx="18" cy="22" r="1.4" fill="#fff" opacity=".8"/><circle cx="84" cy="16" r="1.1" fill="#fff" opacity=".7"/><circle cx="80" cy="34" r=".9" fill="#fff" opacity=".6"/>
    <polygon points="26,30 30,12 42,26" fill="#92400e"/><polygon points="74,30 70,12 58,26" fill="#92400e"/>
    <ellipse cx="50" cy="64" rx="30" ry="36" fill="#b45309"/>
    <ellipse cx="50" cy="76" rx="18" ry="20" fill="#fde68a"/>
    <path d="M42 72l4 3 4-3 4 3 4-3M42 82l4 3 4-3 4 3 4-3" stroke="#d97706" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="38" cy="48" r="13" fill="#f59e0b"/><circle cx="62" cy="48" r="13" fill="#f59e0b"/>
    <circle cx="38" cy="48" r="10" fill="#fff"/><circle cx="62" cy="48" r="10" fill="#fff"/>
    <circle cx="39" cy="49" r="5.5" fill="#111827"/><circle cx="61" cy="49" r="5.5" fill="#111827"/>
    <circle cx="41" cy="46.5" r="1.8" fill="#fff"/><circle cx="63" cy="46.5" r="1.8" fill="#fff"/>
    <polygon points="46,58 54,58 50,66" fill="#f97316"/>` },
  { id: "penguin", name: "Packet Penguin", bg: ["#38bdf8", "#1d4ed8"], art: `
    <ellipse cx="50" cy="66" rx="29" ry="36" fill="#111827"/>
    <path d="M50 36c13 0 20 12 20 28s-8 34-20 34-20-18-20-34 7-28 20-28Z" fill="#f8fafc"/>
    <path d="M30 38c4-12 12-18 20-18s16 6 20 18c-6-4-12-5-20-5s-14 1-20 5Z" fill="#111827"/>
    <circle cx="42" cy="47" r="4.6" fill="#fff"/><circle cx="58" cy="47" r="4.6" fill="#fff"/>
    <circle cx="43" cy="47.5" r="2.6" fill="#111827"/><circle cx="57" cy="47.5" r="2.6" fill="#111827"/>
    <path d="M44 55h12l-6 6Z" fill="#f59e0b"/>
    <circle cx="37" cy="56" r="3" fill="#fda4af" opacity=".8"/><circle cx="63" cy="56" r="3" fill="#fda4af" opacity=".8"/>
    <path d="M24 66c8 4 44 4 52 0v8c-8 4-44 4-52 0Z" fill="#ef4444"/><path d="M66 70l6 16-8-2Z" fill="#dc2626"/>` },
  { id: "ghost", name: "Ghost Protocol", bg: ["#a78bfa", "#ec4899"], art: `
    <path d="M26 96V50a24 24 0 0 1 48 0v46l-8-6-8 6-8-6-8 6-8-6Z" fill="#f8fafc"/>
    <path d="M26 96V50a24 24 0 0 1 10-19c-4 6-5 12-5 19v40Z" fill="#e2e8f0"/>
    <rect x="33" y="44" width="15" height="10" rx="4" fill="#1e1b4b"/><rect x="52" y="44" width="15" height="10" rx="4" fill="#1e1b4b"/>
    <path d="M48 48h4" stroke="#1e1b4b" stroke-width="2"/><path d="M36 46l4 0" stroke="#a78bfa" stroke-width="1.6" stroke-linecap="round"/><path d="M55 46l4 0" stroke="#a78bfa" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="50" cy="66" rx="5" ry="6" fill="#1e1b4b"/>
    <circle cx="35" cy="60" r="3.5" fill="#f9a8d4" opacity=".8"/><circle cx="65" cy="60" r="3.5" fill="#f9a8d4" opacity=".8"/>` },
  { id: "hacker", name: "Hash Hacker", bg: ["#16a34a", "#052e16"], art: `
    <g fill="#4ade80" opacity=".35" font-family="monospace" font-size="8"><text x="8" y="16">101</text><text x="74" y="22">0x1</text><text x="12" y="34">01</text><text x="80" y="42">10</text></g>
    <path d="M14 100c0-36 14-74 36-74s36 38 36 74Z" fill="#1f2937"/>
    <path d="M22 100c2-24 12-40 28-40s26 16 28 40Z" fill="#111827"/>
    <ellipse cx="50" cy="60" rx="19" ry="22" fill="#0b1220"/>
    <ellipse cx="42" cy="58" rx="4.5" ry="2.4" fill="#4ade80"/><ellipse cx="58" cy="58" rx="4.5" ry="2.4" fill="#4ade80"/>
    <ellipse cx="42" cy="58" rx="7" ry="4" fill="#4ade80" opacity=".18"/><ellipse cx="58" cy="58" rx="7" ry="4" fill="#4ade80" opacity=".18"/>
    <path d="M44 70h12" stroke="#4ade80" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
    <path d="M30 92h40l-4-8H34Z" fill="#94a3b8"/><rect x="34" y="78" width="32" height="7" rx="1.5" fill="#cbd5e1"/>` },
  { id: "astro", name: "Astro Admin", bg: ["#0f172a", "#7c3aed"], art: `
    <circle cx="16" cy="18" r="1.4" fill="#fff"/><circle cx="86" cy="26" r="1.2" fill="#fff"/><circle cx="78" cy="10" r="1" fill="#fff" opacity=".7"/><circle cx="10" cy="44" r="1" fill="#fff" opacity=".6"/>
    <path d="M18 100c2-14 14-20 32-20s30 6 32 20Z" fill="#e2e8f0"/><rect x="40" y="86" width="20" height="10" rx="2" fill="#94a3b8"/><circle cx="45" cy="91" r="2" fill="#ef4444"/><circle cx="52" cy="91" r="2" fill="#22c55e"/>
    <circle cx="50" cy="50" r="30" fill="#f1f5f9"/><circle cx="50" cy="50" r="30" fill="none" stroke="#cbd5e1" stroke-width="2"/>
    <rect x="16" y="44" width="6" height="14" rx="3" fill="#cbd5e1"/><rect x="78" y="44" width="6" height="14" rx="3" fill="#cbd5e1"/>
    <ellipse cx="50" cy="52" rx="21" ry="17" fill="#1e293b"/>
    <path d="M36 46c3-6 9-8 14-8" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <circle cx="61" cy="58" r="2.4" fill="#a78bfa" opacity=".8"/><circle cx="56" cy="62" r="1.3" fill="#a78bfa" opacity=".6"/>` },
  { id: "bear", name: "Key Keeper Bear", bg: ["#34d399", "#0d9488"], art: `
    <path d="M20 100c2-14 14-22 30-22s28 8 30 22Z" fill="#92400e"/>
    <circle cx="28" cy="34" r="10" fill="#a16207"/><circle cx="72" cy="34" r="10" fill="#a16207"/>
    <circle cx="28" cy="34" r="5" fill="#fcd34d"/><circle cx="72" cy="34" r="5" fill="#fcd34d"/>
    <circle cx="50" cy="56" r="27" fill="#b45309"/>
    <ellipse cx="50" cy="66" rx="12" ry="9" fill="#fde68a"/>
    <ellipse cx="50" cy="61.5" rx="4.8" ry="3.4" fill="#1f2937"/><path d="M50 65v3M46 69c2 2 6 2 8 0" stroke="#1f2937" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="40" cy="50" r="3.2" fill="#1f2937"/><circle cx="60" cy="50" r="3.2" fill="#1f2937"/>
    <circle cx="41" cy="49" r="1" fill="#fff"/><circle cx="61" cy="49" r="1" fill="#fff"/>
    <circle cx="68" cy="88" r="6" fill="none" stroke="#facc15" stroke-width="3"/><path d="M62 88H46M50 88v5M54 88v4" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>` },
  { id: "dragon", name: "Zero-Day Dragon", bg: ["#f43f5e", "#f59e0b"], art: `
    <path d="M22 100c3-14 14-20 28-20s25 6 28 20Z" fill="#16a34a"/><path d="M40 100c2-8 6-12 10-12s8 4 10 12Z" fill="#bbf7d0"/>
    <polygon points="30,34 22,12 40,28" fill="#fde68a"/><polygon points="70,34 78,12 60,28" fill="#fde68a"/>
    <polygon points="44,30 50,18 56,30" fill="#15803d"/><polygon points="36,32 39,22 46,30" fill="#15803d"/><polygon points="64,32 61,22 54,30" fill="#15803d"/>
    <ellipse cx="50" cy="54" rx="26" ry="23" fill="#22c55e"/>
    <ellipse cx="50" cy="68" rx="17" ry="11" fill="#86efac"/>
    <circle cx="44" cy="66" r="1.8" fill="#14532d"/><circle cx="56" cy="66" r="1.8" fill="#14532d"/>
    <path d="M40 74l3 4 3-4M54 74l3 4 3-4" fill="#fff"/>
    <ellipse cx="38" cy="50" rx="6" ry="6.5" fill="#fef08a"/><ellipse cx="62" cy="50" rx="6" ry="6.5" fill="#fef08a"/>
    <ellipse cx="38" cy="50.5" rx="1.8" ry="5" fill="#111827"/><ellipse cx="62" cy="50.5" rx="1.8" ry="5" fill="#111827"/>
    <path d="M80 40c6-2 9 2 8 6-4-2-6-1-8 1" fill="#fb923c"/>` },
  { id: "panda", name: "Patch Panda", bg: ["#a7f3d0", "#10b981"], art: `
    <path d="M20 100c2-14 14-22 30-22s28 8 30 22Z" fill="#111827"/><path d="M36 100c2-8 7-12 14-12s12 4 14 12Z" fill="#f8fafc"/>
    <circle cx="28" cy="32" r="10" fill="#111827"/><circle cx="72" cy="32" r="10" fill="#111827"/>
    <circle cx="50" cy="55" r="27" fill="#f8fafc"/>
    <ellipse cx="39" cy="52" rx="7" ry="9" fill="#111827" transform="rotate(-25 39 52)"/><ellipse cx="61" cy="52" rx="7" ry="9" fill="#111827" transform="rotate(25 61 52)"/>
    <circle cx="40" cy="51" r="3" fill="#fff"/><circle cx="60" cy="51" r="3" fill="#fff"/><circle cx="40.6" cy="51.4" r="1.5" fill="#111827"/><circle cx="59.4" cy="51.4" r="1.5" fill="#111827"/>
    <ellipse cx="50" cy="63" rx="4.2" ry="3" fill="#111827"/><path d="M46 68c2 2 6 2 8 0" stroke="#111827" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="34" cy="64" r="3.4" fill="#fda4af" opacity=".7"/><circle cx="66" cy="64" r="3.4" fill="#fda4af" opacity=".7"/>
    <rect x="62" y="80" width="14" height="9" rx="2" fill="#fbbf24" transform="rotate(-20 69 84)"/><path d="M64 84l10-3" stroke="#fff" stroke-width="1.4" transform="rotate(-20 69 84)"/>` },
  { id: "alien", name: "Alien Auditor", bg: ["#7c3aed", "#ec4899"], art: `
    <circle cx="14" cy="20" r="1.2" fill="#fff" opacity=".8"/><circle cx="86" cy="14" r="1.4" fill="#fff" opacity=".8"/>
    <path d="M38 26l-8-12M62 26l8-12" stroke="#a3e635" stroke-width="2.5" stroke-linecap="round"/><circle cx="29" cy="12" r="4" fill="#fde047"/><circle cx="71" cy="12" r="4" fill="#fde047"/>
    <path d="M24 100c3-12 13-18 26-18s23 6 26 18Z" fill="#4d7c0f"/>
    <path d="M50 22c20 0 29 15 28 32-1 18-15 32-28 32S23 72 22 54c-1-17 8-32 28-32Z" fill="#a3e635"/>
    <ellipse cx="39" cy="54" rx="9.5" ry="6.5" fill="#111827" transform="rotate(25 39 54)"/><ellipse cx="61" cy="54" rx="9.5" ry="6.5" fill="#111827" transform="rotate(-25 61 54)"/>
    <circle cx="36" cy="51" r="2" fill="#fff"/><circle cx="58" cy="51" r="2" fill="#fff"/>
    <path d="M44 70c4 3 8 3 12 0" stroke="#365314" stroke-width="2" fill="none" stroke-linecap="round"/>
    <rect x="58" y="78" width="16" height="20" rx="2" fill="#f8fafc"/><path d="M61 84h10M61 88h10M61 92h6" stroke="#7c3aed" stroke-width="1.5"/>` },
];
let _avN = 0;
function avatarSVG(id) {
  const a = AVATARS.find(x => x.id === id) || AVATARS[0], g = "av" + (++_avN);
  return `<svg viewBox="0 0 100 100" role="img" aria-label="${a.name}"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a.bg[0]}"/><stop offset="1" stop-color="${a.bg[1]}"/></linearGradient><clipPath id="${g}c"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#${g}c)"><rect width="100" height="100" fill="url(#${g})"/>${a.art}</g></svg>`;
}
// Only a JPEG/PNG/WebP data URL we produced ourselves is ever used as an image source.
const SAFE_IMG = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;
function avatarHTML(s, size = 40) {
  const inner = s && s.avatar === "upload" && SAFE_IMG.test(s.avatarImg || "") ? `<img src="${s.avatarImg}" alt="Profile picture">` : avatarSVG((s && s.avatar) || "cat");
  return `<span class="avatar" style="width:${size}px;height:${size}px">${inner}</span>`;
}
