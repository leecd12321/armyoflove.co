// Army of Love · shared catalog (public: vibes, sleeve artwork, map regions).
// Used by the pages and by the server. IDs are stable: never rename an id once a track uses it.

export const VIBES = [
  { id: "groover", name: "Groover" },
  { id: "ambient", name: "Ambient" },
  { id: "journey", name: "Journey" },
  { id: "smooth", name: "Smooth" },
  { id: "techno-leaning", name: "Techno Leaning" },
  { id: "driving", name: "Driving" },
  { id: "morning-walk", name: "Morning Walk" },
  { id: "downtempo", name: "Downtempo" },
  { id: "high-pour-cafe", name: "High Pour Café" },
  // New badges (Dec 9). Emblems are placeholders until the artwork comes in.
  { id: "good-cheese", name: "Good Cheese" },
  { id: "inspirational", name: "Inspirational" },
  { id: "love-filler", name: "Love Filler" },
  { id: "emotional", name: "Emotional" },
];

// Small line glyphs for the round vibe tags (24×24, drawn with currentColor).
export const GLYPHS = {
  "groover": '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/>',
  "ambient": '<path d="M3 13h18"/><path d="M5 16.5c2-1 4-1 6 0s4 1 6 0"/><path d="M8 13l3-5 2.5 3 1.5-2 3 4"/>',
  "journey": '<path d="M2.5 11h19l-2.5 3.5h-14z"/><path d="M6 11v-1M10 11v-1M14 11v-1M18 11v-1"/>',
  "smooth": '<path d="M2 9c5-4 9 4 20 0"/><path d="M2 15c5-4 9 4 20 0"/>',
  "techno-leaning": '<rect x="4" y="4" width="16" height="16"/><path d="M4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/>',
  "driving": '<path d="M5 20L13 5M10 20L18 5M15 20L21 9"/>',
  "morning-walk": '<path d="M3 15h18"/><path d="M8 15a4 4 0 0 1 8 0"/><path d="M11 21l1-6M13 21l-1-6"/>',
  "downtempo": '<ellipse cx="11" cy="12.5" rx="6" ry="4"/><circle cx="19" cy="11.5" r="1.6"/><path d="M7 16.5l-1.5 2M15 16.5l1.5 2M7 8.5l-1.5-2M15 8.5l1.5-2"/>',
  "good-cheese": '<path d="M3 17l9-11 9 11z"/><circle cx="10" cy="14" r="1.3"/><circle cx="14.5" cy="12" r="1"/>',
  "inspirational": '<path d="M12 3l2.2 5.4 5.8.4-4.4 3.8 1.4 5.6L12 15.2 7 18.2l1.4-5.6L4 8.8l5.8-.4z"/>',
  "love-filler": '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M8.5 12.5h7"/>',
  "emotional": '<path d="M12 4c3 4 6 7 6 10.5a6 6 0 0 1-12 0C6 11 9 8 12 4z"/>',
  "high-pour-cafe": '<path d="M6 8h11v4a5.5 5.5 0 0 1-11 0z"/><path d="M17 9.5h1.5a2 2 0 0 1 0 4H17"/><path d="M3 19h17"/>',
};

// Sleeve artwork per vibe. src is served from /art/sleeves/.
// Interim crops come from the approved concept sheets; swap in the ZIP's originals at the same ids.
export const SLEEVES = [
  { id: "groover-rings", vibe: "groover", name: "Offset Rings", src: "/art/sleeves/groover-motif.jpg" },
  { id: "ambient-still-horizon", vibe: "ambient", name: "Still Horizon", src: "/art/sleeves/ambient-motif.jpg" },
  { id: "journey-rapid-canoe", vibe: "journey", name: "Rapid Canoe", src: "/art/sleeves/journey-rapid-canoe.jpg" },
  { id: "journey-river-run", vibe: "journey", name: "River Run", src: "/art/sleeves/journey-motif.jpg" },
  { id: "smooth-ribbons", vibe: "smooth", name: "Two Ribbons", src: "/art/sleeves/smooth-motif.jpg" },
  { id: "techno-warehouse", vibe: "techno-leaning", name: "Warehouse Windows", src: "/art/sleeves/techno-leaning-motif.jpg" },
  { id: "driving-canyon-launch", vibe: "driving", name: "Canyon Launch", src: "/art/sleeves/driving-canyon-launch.jpg" },
  { id: "driving-strokes", vibe: "driving", name: "Forward Strokes", src: "/art/sleeves/driving-motif.jpg" },
  { id: "morning-walk-footpath", vibe: "morning-walk", name: "Footpath at Sunrise", src: "/art/sleeves/morning-walk-motif.jpg" },
  { id: "downtempo-turtle", vibe: "downtempo", name: "Turtle and Ripples", src: "/art/sleeves/downtempo-motif.jpg" },
  { id: "hpc-sunday-counter", vibe: "high-pour-cafe", name: "Sunday Counter", src: "/art/sleeves/high-pour-cafe-sunday-counter.jpg" },
  { id: "hpc-first-pour", vibe: "high-pour-cafe", name: "First Pour", src: "/art/sleeves/high-pour-cafe-first-pour.jpg" },
  { id: "hpc-palm-shade", vibe: "high-pour-cafe", name: "Palm Shade", src: "/art/sleeves/high-pour-cafe-palm-shade.jpg" },
  { id: "hpc-rain-on-the-glass", vibe: "high-pour-cafe", name: "Rain on the Glass", src: "/art/sleeves/high-pour-cafe-rain-on-the-glass.jpg" },
  { id: "hpc-corner-table", vibe: "high-pour-cafe", name: "Corner Table", src: "/art/sleeves/high-pour-cafe-corner-table.jpg" },
  { id: "hpc-last-sip", vibe: "high-pour-cafe", name: "Last Sip", src: "/art/sleeves/high-pour-cafe-last-sip.jpg" },
];

// Music Map regions (ids survive seasonal reskins).
export const REGIONS = [
  { id: "ambient", name: "Ambient" },
  { id: "high-pour-island", name: "High Pour Island" },
  { id: "minimal-with-fries", name: "Minimal with Fries" },
  { id: "techno-leaning", name: "Techno Leaning", later: true },
  { id: "tech-house", name: "Tech House", later: true },
  { id: "something-different", name: "Something Different", later: true },
];

export const PUBLIC_DELAY_DAYS = 42; // Family first, public archive six weeks later

export const vibeName = (id) => VIBES.find((v) => v.id === id)?.name || id;
export const sleeveById = (id) => SLEEVES.find((s) => s.id === id) || null;
export const regionName = (id) => REGIONS.find((r) => r.id === id)?.name || null;

// Least recently used sleeve for a vibe: unused sleeves first, then the one whose last use is oldest.
// lastUsed: { [sleeveId]: ISO time of the newest track using it }
export function suggestSleeve(vibe, lastUsed = {}) {
  const pool = SLEEVES.filter((s) => s.vibe === vibe);
  if (!pool.length) return null;
  const unused = pool.filter((s) => !lastUsed[s.id]);
  if (unused.length) return unused[0].id;
  return [...pool].sort((a, b) => String(lastUsed[a.id]).localeCompare(String(lastUsed[b.id])))[0].id;
}
