export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface GalleryFrame {
  id: string;
  label: string;
  tag: string;
  image: string;
  caption: string;
  kind?: 'image' | 'video' | 'model3d';
  videoSrc?: string;
  modelSrc?: string;
}

export interface CaseSection {
  kicker: string;
  heading: string;
  body: string;
  bullets?: string[];
  video?: { src: string; poster: string; caption: string };
  model3d?: { src: string; poster: string; caption: string };
  images?: { src: string; caption: string }[];
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  accent: string;
  accentSoft: string;
  category: string;
  summary: string;
  whyItMatters: string;
  stack: string[];
  metrics: ProjectMetric[];
  links: ProjectLink[];
  heroImage: string;
  frames: GalleryFrame[];
  sections: CaseSection[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'endfieldhud',
    index: '01',
    title: 'EndfieldHUD',
    subtitle: 'Cross-platform 3D desktop overlay in Swift/Metal, C++/D3D11 & Rust',
    period: 'Sep–Dec 2026',
    accent: '#E8F752',
    accentSoft: 'rgba(232, 247, 82, 0.16)',
    category: 'Native Systems & Graphics',
    summary:
      'Summoned over any window with one hotkey, EndfieldHUD puts curved rim volume and brightness sliders, free-floating notes, quick vector sketches, embedded videos, timers, and 2.5D/3D spatial maps within immediate reach across five writing systems.',
    whyItMatters:
      'No bundled browser or Electron overhead: native GPU renderers, a shared Rust spatial core, 40.6× faster binary clip loading, and 476 automated test files.',
    stack: ['Swift + Metal', 'C++ + Direct3D 11', 'Rust (FFI)', 'EN / ZH / JA / KO'],
    metrics: [
      { value: '20,000+', label: 'Downloads' },
      { value: '575+', label: 'GitHub stars' },
      { value: '40.6×', label: 'Clip load speedup' },
      { value: '476', label: 'Automated tests' },
    ],
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/DDDuoDuo/EndfieldHUD', primary: true },
    ],
    heroImage: '/media/endfield/v14-hero.jpg',
    frames: [
      {
        id: 'motion',
        label: 'Open / Close',
        tag: 'LIVE 3D OPENING & CLOSING MOTION',
        image: '/media/endfield/v14-hero.jpg',
        kind: 'video',
        videoSrc: '/media/endfield/hud-motion.mp4',
        caption: 'Real-time 3D opening, pointer parallax tilt, and closing animation driven by 142 keyframed clips.',
      },
      {
        id: 'hero',
        label: 'v1.4 Live',
        tag: 'WORK MODE + RIM RAILS',
        image: '/media/endfield/v14-hero.jpg',
        caption: 'Live v1.4.0 overlay combining a 30-minute focus ring, tilted 3D camera, and curved outer rim sliders.',
      },
      {
        id: 'pass1',
        label: 'Wireframe',
        tag: 'METAL TRIANGLE MESH',
        image: '/media/endfield/pass-1-wire.jpg',
        caption: 'Frozen Metal frame in wireframe mode revealing indexed triangles for rings, tick marks, and floating plates.',
      },
      {
        id: 'pass2',
        label: 'GPU Shell',
        tag: 'LINEAR HDR SHADERS',
        image: '/media/endfield/pass-2-shell.jpg',
        caption: 'Custom shaders render the metallic HUD chassis and tactile volume/brightness arc into a linear HDR buffer.',
      },
      {
        id: 'pass3',
        label: '2× UI',
        tag: 'CRISP PROJECTED LAYER',
        image: '/media/endfield/pass-3-native.jpg',
        caption: 'Native controls and CJK typography render razor-sharp at 2× before projecting onto the 3D tilted plane.',
      },
      {
        id: 'notes',
        label: 'Notes & Video',
        tag: 'SKETCHES + EMBEDDED MEDIA',
        image: '/media/endfield/v14-notes-closeup.jpg',
        caption: 'Free-floating pinned text cards, vector quick sketches (color, width, eraser), and embedded video playback.',
      },
    ],
    sections: [
      {
        kicker: '01 — Everyday Utilities & Evolution',
        heading: 'From a flat 2D macOS prototype to a cross-platform 3D release',
        body: 'EndfieldHUD started in September 2026 as a static 2D AppKit circle to keep everyday tools—notes, battery, file shelf, and timers—one hotkey away. Living inside the app between releases drove three major rewrites: adding a real 3D Metal perspective camera, porting natively to Windows (C++ + Direct3D 11), and expanding Notes into free-floating cards, vector quick sketches, and embedded videos.',
        video: {
          src: '/media/endfield/hud-motion.mp4',
          poster: '/media/endfield/v14-hero.jpg',
          caption: 'Real-time EndfieldHUD opening, pointer-tracked 3D parallax, and closing motion captured directly from the native renderer.',
        },
        images: [
          { src: '/media/endfield/v10-flat.jpg', caption: 'Sep 2026 (v1.0.0): initial flat 2D AppKit & CoreGraphics prototype.' },
          { src: '/media/endfield/v14-rim-closeup.jpg', caption: 'Dec 2026 (v1.4.0): curved outer volume/brightness rails that lock 3D tilt during drag.' },
          { src: '/media/endfield/v14-notes-closeup.jpg', caption: 'v1.4.0 Notes canvas with pinned text, vector quick sketches, and inline video playback.' },
        ],
      },
      {
        kicker: '02 — Real-Time Rendering & Inverse Hit-Testing',
        heading: 'Keeping flat text crisp and clicks exact on a tilted 3D plane',
        body: 'Operating systems report pointer coordinates in flat 2D even while the overlay tilts in 3D space. EndfieldHUD renders native UI at 2× resolution before projecting it onto the tilted plane, applies the inverse perspective camera matrix (unproject) to recover exact slider and note coordinates, and shares cutout polygons between drawing and hit-testing so clicks never bleed through lower buttons.',
        images: [
          { src: '/media/endfield/pass-1-wire.jpg', caption: 'Pass 01 — Metal indexed triangle wireframe.' },
          { src: '/media/endfield/pass-2-shell.jpg', caption: 'Pass 02 — Shaded HDR shell & rim controls.' },
          { src: '/media/endfield/pass-3-native.jpg', caption: 'Pass 03 — Isolated 2× flat native UI layer.' },
          { src: '/media/endfield/pass-4-composite.jpg', caption: 'Pass 04 — Occluded final composite frame.' },
        ],
      },
      {
        kicker: '03 — Spatial Engine & Binary Assets',
        heading: 'Decoding elevation, 4,146-cell topology, and procedural fog at runtime',
        body: 'Rather than shipping bloated pre-rendered textures, v1.4.0 decodes compact binary datasets on demand: shaded elevation relief, a 54 KB quantized 4,146-cell adjacency graph with 32-bit neighbor masks, and a 6-plane DEFLATE fog stream containing cloud density and signed X/Y warp vectors. Shared spatial math lives in a Rust library (hud-core + hud-core-ffi) behind a clean C ABI.',
        images: [
          { src: '/media/endfield/terra-layer-1-relief.jpg', caption: 'Layer A — Pre-baked terrain hillshade relief.' },
          { src: '/media/endfield/terra-layer-2-cells.jpg', caption: 'Layer B — Decoded 4,146-cell adjacency graph (54 KB).' },
          { src: '/media/endfield/terra-layer-3-fog.jpg', caption: 'Layer C — 6-plane DEFLATE procedural cloud & warp vectors.' },
          { src: '/media/endfield/spatial-satellite.jpg', caption: 'Streamed day/night satellite tiles handed over as direct bitmaps.' },
        ],
      },
      {
        kicker: '04 — Performance & Automated Verification',
        heading: 'Eliminating launch lag, pointer stutters, and cross-OS drift',
        body: 'Profiling surfaced three bottlenecks that shaped the release architecture. Pre-packing 142 JSON animation clips into a build-time binary cut Windows animation loading 40.6× (133.15 ms → 3.28 ms) and heap allocations by 96% (280,144 → 10,772). On macOS, moving Metal nextDrawable() waits onto a serial render queue stopped main-thread pointer stutters. A cross-platform parity oracle verified 52,651 scalar matches with zero drift alongside 98,304-pixel HDR GPU readbacks on Apple M2.',
        bullets: [
          '40.6× faster C++ clip loading (133.15 ms → 3.28 ms); peak temp RAM dropped from 26.5 MB to 4.4 MB.',
          'Windows D3D11 dirty buffer uploads, 16 MiB queued texture cap, and 50 ms map poll deadline.',
          'Five writing systems supported cleanly (EN, ZH-CN, ZH-TW, JA, KO) with bundled CJK typography and IME fixes.',
          'Inspired an independent community Linux port (HyprEndfield) and reached 240K+ dev-log video views.',
        ],
      },
    ],
  },
  {
    slug: 'sounds-of-yunnan',
    index: '02',
    title: 'Sounds of Yunnan',
    subtitle: 'Bilingual digital gallery adopted by the Yunnan Nationalities Museum',
    period: 'Jun–Aug 2026',
    accent: '#E38354',
    accentSoft: 'rgba(227, 131, 84, 0.16)',
    category: 'Digital Humanities & Fieldwork',
    summary:
      'Started from a chance gift-shop conversation with a Yunnan Minzu University professor, this volunteer bilingual exhibition connects 150 silent glass-case instruments back to mountain altitude, indigenous etymology, rotatable 3D meshes, and real villagers’ recordings.',
    whyItMatters:
      'Formally adopted by the Yunnan Nationalities Museum—pairing rural fieldwork, Pollard-script linguistic literacy, Web Audio soundscapes, and photo-reconstructed 3D models.',
    stack: ['Astro + Three.js', 'Web Audio', 'Field Audio', 'WeChat Mini'],
    metrics: [
      { value: 'Adopted', label: 'Yunnan Nationalities Museum' },
      { value: '19', label: 'Original field recordings' },
      { value: '150', label: 'Cataloged instruments' },
      { value: '35,310', label: '3D mesh triangles (Awu)' },
    ],
    links: [
      { label: 'Visit Live Exhibition', href: 'https://sounds-of-yunnan.aivora-x.com/en', primary: true },
    ],
    heroImage: '/media/yunnan/site-hero.jpg',
    frames: [
      {
        id: 'atlas',
        label: 'Elevation Atlas',
        tag: '4,500 M → 500 M GEOGRAPHY',
        image: '/media/yunnan/site-atlas.jpg',
        caption: 'Interactive 3D Yunnan relief atlas organizing instruments by altitude and ecology rather than flat ethnic labels.',
      },
      {
        id: 'awu3d',
        label: 'Interactive 3D Awu',
        tag: 'INTERACTIVE 3D MESH (35,310 TRIANGLES, 424 KB GLB)',
        image: '/media/yunnan/awu-3d-shaded.jpg',
        kind: 'model3d',
        modelSrc: '/media/yunnan/AwuOfYi.glb',
        caption: 'Drag to rotate the photo-reconstructed Yi clay vessel flute (awu) 360° and inspect hand-pinched finger holes up close.',
      },
      {
        id: 'etymology',
        label: 'Etymology & Myth',
        tag: 'LINGUISTIC CURATION',
        image: '/media/yunnan/site-etymology.jpg',
        caption: 'Bilingual narrative exploring how names like Yi awu and Dai bilangdao encode acoustic timbre before physical shape.',
      },
      {
        id: 'pollard',
        label: 'Pollard Script',
        tag: 'LUQUAN VILLAGE FIELDWORK',
        image: '/media/yunnan/fw-pollard-book.jpg',
        caption: 'Hand-taped A-Hmao (Pollard script) tone primer held on a villager’s lap—linking writing, lexical tone, and four-part melody.',
      },
      {
        id: 'leaf',
        label: 'Live Sampling',
        tag: 'YUNNAN NATIONALITIES VILLAGE',
        image: '/media/yunnan/fw-leaf-player.jpg',
        caption: 'Resident folk musician generously performing the leaf flute (muye) during on-site acoustic recording sessions.',
      },
    ],
    sections: [
      {
        kicker: '01 — Origin & Museum Partnership',
        heading: 'How a gift-shop conversation became a museum digital exhibition',
        body: 'Introduced by a professor I had worked with at The Education University of Hong Kong, I visited the Yunnan Nationalities Museum in Kunming. Chatting at the museum’s folk-craft shop, I discovered the cashier was a professor at Yunnan Minzu University helping run her husband’s textile collection. As she peered through her reading glasses to share photos of unpaved mountain fieldwork, I pitched an idea: give glass-case instruments an interactive map, 3D models, and playable recordings. She connected me directly with museum leadership, who formally adopted the digital gallery.',
        images: [
          { src: '/media/yunnan/fw-shop.jpg', caption: 'The ethnic textile and folk-craft shop inside the Yunnan Nationalities Museum.' },
          { src: '/media/yunnan/site-etymology.jpg', caption: 'Chapter 02 — Etymology & Myth: how indigenous instrument names encode acoustic timbre.' },
        ],
      },
      {
        kicker: '02 — Rural Fieldwork & Living Voices',
        heading: 'Recording village choirs, tone primers, and resident folk performers',
        body: 'To gather authentic sound rather than stock clips, I traveled with my mentor into rural villages outside Kunming—recording four-part Miao choral harmony shaped by historical missionary literacy and documenting worn, hand-taped Pollard-script tone charts—and visited Yunnan Nationalities Village, where master performers generously played the leaf flute, awu, lusheng, and wooden drum.',
        images: [
          { src: '/media/yunnan/fw-chorus.jpg', caption: 'Four-part harmony singing in Luquan, rural Kunming.' },
          { src: '/media/yunnan/fw-pollard-book.jpg', caption: 'Pollard script (A-Hmao) vowel-and-tone placement chart documented in the field.' },
          { src: '/media/yunnan/fw-leaf-player.jpg', caption: 'On-site leaf flute recording session at Yunnan Nationalities Village.' },
        ],
      },
      {
        kicker: '03 — 3D Reconstruction & Bilingual Web Architecture',
        heading: 'Photographic capture to lightweight 3D meshes and QR companion',
        body: 'Using museum reference imagery and my own gallery photographs, I reconstructed rotatable 3D instrument models (such as the 35,310-triangle Yi awu compressed to 424 KB GLB) and paired them with cleaned excerpts from our 19 original field recordings. The public Astro + Three.js site leads visitors down four elevation bands (4,500 m alpine gorges to 500 m tropical rainforest) alongside a companion QR-code WeChat Mini Program for in-gallery scanning.',
        model3d: {
          src: '/media/yunnan/AwuOfYi.glb',
          poster: '/media/yunnan/awu-3d-shaded.jpg',
          caption: 'Interactive 3D Yi awu clay flute (AwuOfYi.glb, 424 KB) — drag to orbit 360° or scroll to zoom.',
        },
        images: [
          { src: '/media/yunnan/museum-awu.jpg', caption: 'Step 01 — Yi awu clay flute photographed behind display glass.' },
          { src: '/media/yunnan/awu-3d-wire.jpg', caption: 'Step 02 — Optimized 35,310-triangle GLB wireframe geometry.' },
          { src: '/media/yunnan/awu-3d-shaded.jpg', caption: 'Step 03 — Studio-lit PBR interactive 3D view.' },
          { src: '/media/yunnan/miniprogram-ui.jpg', caption: 'Companion WeChat Mini Program with 3D xr-frame viewer and field audio.' },
        ],
      },
    ],
  },
  {
    slug: 'sino-tibetan-database',
    index: '03',
    title: 'Sino-Tibetan Language Divergence Database',
    subtitle: 'Open-source full-stack platform dating oral language splits with EdUHK',
    period: '2025–2026',
    accent: '#8DA6FF',
    accentSoft: 'rgba(141, 166, 255, 0.16)',
    category: 'Historical Linguistics & Full-Stack',
    summary:
      'Many Sino-Tibetan languages rely on oral tradition with no historical written record. Built with Dr. Hongdi Ding and Dr. Yuan Liang (EdUHK) and infrastructure support from Culiu Tech, this platform applies lexical stratigraphic analysis to map when dialects diverged across dynasties.',
    whyItMatters:
      'Presented at COSCON ’25 (10th China Open Source Conference) and now supporting historical-linguistics research across 5 universities with automated backups and bilingual search.',
    stack: ['Python Flask', 'MySQL', 'Docker + Nginx', 'EN / ZH UI'],
    metrics: [
      { value: '1,000+', label: 'Vocabs recorded' },
      { value: '5', label: 'Universities supported' },
      { value: '106', label: 'Dated bio/arch anchors' },
      { value: 'COSCON ’25', label: 'Open-source talk' },
    ],
    links: [
      { label: 'Live Platform', href: 'http://47.113.104.70:8001/index.html', primary: true },
      { label: 'GitHub', href: 'https://github.com/DDDuoDuo/sino_tibetan_language_database' },
    ],
    heroImage: '/media/sinotibetan/live-map-en.jpg',
    frames: [
      {
        id: 'map',
        label: 'Live Map & Timeline',
        tag: 'PRODUCTION — 23 SURVEY SITES',
        image: '/media/sinotibetan/live-map-en.jpg',
        caption: 'Live English production view pairing 23 mapped survey sites across Shaanxi, Sichuan, and Yunnan with dynastic split spans.',
      },
      {
        id: 'catalog',
        label: 'Research Catalog',
        tag: '8 PUBLISHED STUDIES',
        image: '/media/sinotibetan/live-table-en.jpg',
        caption: 'Filterable research catalog covering Liangshan Yi, Gyalrongic, Naxi, and Proto-Bai / Yi / Old Chinese comparisons.',
      },
      {
        id: 'liangshan',
        label: 'Liangshan Fieldwork',
        tag: 'SICHUAN, 2025',
        image: '/media/sinotibetan/fw-interview-1.jpg',
        caption: 'Fieldwork interviews with Yi speakers in Liangshan, Sichuan—learning how linguists elicit and transcribe oral dialects.',
      },
      {
        id: 'migration',
        label: 'COSCON ’25 Talk',
        tag: 'MIGRATION PATHWAYS',
        image: '/media/sinotibetan/migration-sketch.jpg',
        caption: 'Migration-pathway illustration from my COSCON ’25 presentation tracing dated lexical splits across Southwest China.',
      },
    ],
    sections: [
      {
        kicker: '01 — Fieldwork Before Schema Design',
        heading: 'Learning historical linguistics in the mountains of Liangshan',
        body: 'Through OpenTeens and Culiu Tech field-recording trips (2022–2024), I met Dr. Hongdi Ding at The Education University of Hong Kong. Shadowing linguists in Liangshan, Sichuan revealed why our first desk-built spreadsheet prototype missed researchers’ real workflows—and introduced me to Yi-script newspaper translation, which I later helped extract for low-resource language corpora.',
        images: [
          { src: '/media/sinotibetan/fw-interview-1.jpg', caption: 'Recording oral history and lexical items with a Yi villager in Liangshan.' },
          { src: '/media/sinotibetan/fw-flute-elder.jpg', caption: 'Documenting folk melodies alongside dialect elicitation.' },
          { src: '/media/sinotibetan/fw-team-village.jpg', caption: 'Discussing language shift with village elders and native Yi guides.' },
        ],
      },
      {
        kicker: '02 — Lexical Stratigraphic Analysis',
        heading: 'Using dated vocabulary as a historical clock',
        body: 'Archaeology fixes when societies adopted specific animals, crops, and metals—from domesticated dogs (15,000 BP) and rice (8–7k BP) to iron (~550 BCE), Han-era garlic, and Ming–Qing maize and potatoes. The web editor encodes Dr. Ding’s classification decision tree: checking regular sound correspondences across six anchor categories, filtering loanwords and polysemy, and requiring at least two corroborating words per stratum to bracket divergence windows (such as the Naxi split at 901–1400 AD).',
        images: [
          { src: '/media/sinotibetan/v1-editor.jpg', caption: 'Guided project editor enforcing historical stratigraphy rules and BC/AD time bounds.' },
          { src: '/media/sinotibetan/live-home-en.jpg', caption: 'Official bilingual EdUHK academic portal with built-in scholarly citation format.' },
        ],
      },
      {
        kicker: '03 — Production Architecture & Future Horizon',
        heading: 'Dockerized Flask + MySQL operations and tonal research ahead',
        body: 'Designed by Dr. Hongdi Ding and Dr. Yuan Liang and developed and maintained by me (with infrastructure support from Culiu Tech), the live server runs containerized Nginx (stsplit-web) and Python Flask (stsplit-api) backed by five normalized MySQL tables, Cloudflare Turnstile protection, and weekly Monday 03:00 compressed SQL snapshots. Next, I plan to extend the schema with tonal pitch contours to study how lexical tone interacts with sung melodies.',
        bullets: [
          'Dual-role access: public scholars browse maps and timelines freely without logging in; authenticated linguists upload phylogenetic trees and export CSV/JSON.',
          'Custom client-side i18n.js switches the full UI seamlessly between English and Simplified Chinese.',
          'Documented deployment and zero-loss recovery in OPERATIONS.md and SECURITY.md.',
        ],
      },
    ],
  },
  {
    slug: 'kspb-radio',
    index: '04',
    title: 'KSPB 91.9 FM',
    subtitle: 'Student radio website, tiered badge directory & RCS Zetta automation',
    period: '2025–2026',
    accent: '#E8746D',
    accentSoft: 'rgba(232, 116, 109, 0.16)',
    category: 'Community Web & Automation',
    summary:
      'As Webmaster (DJ Liang) for Stevenson School’s FCC-licensed student radio station, I built and maintained kspb.org (live stream, news, and show transcripts), then added an 8-tier badge & 14-achievement Team Directory, a WordPress self-service picker, and an automated studio playout logger.',
    whyItMatters:
      'Balanced student motivation with a clean public listener site via a 60-DJ survey and 4-month pilot (+15% shows, +25% listenership), and wrote full handover runbooks for successor webmasters.',
    stack: ['WordPress + JS', 'Apps Script', 'Python + SQLite', 'Zetta TCP'],
    metrics: [
      { value: '67', label: 'Live synced DJ profiles' },
      { value: '+15%', label: 'Show growth (pilot)' },
      { value: '+25%', label: 'Listenership (pilot)' },
      { value: '8 + 14', label: 'Tiers & achievements' },
    ],
    links: [
      { label: 'kspb.org', href: 'https://kspb.org/', primary: true },
      { label: 'Team Directory', href: 'https://kspb.org/the-kspb-team-2/' },
    ],
    heroImage: '/media/kspb/live-team-donald-hero.jpg',
    frames: [
      {
        id: 'team',
        label: 'Team Directory',
        tag: '67 LIVE PROFILES, HOVER PROGRESS',
        image: '/media/kspb/live-team-donald-hero.jpg',
        caption: 'Live kspb.org/the-kspb-team-2 featuring DJ Liang (Webmaster), hover episode progress bars, and rank legend.',
      },
      {
        id: 'fanout',
        label: 'Badge Fan-Out',
        tag: 'CLICK-TO-EXPAND ACHIEVEMENTS',
        image: '/media/kspb/live-team-fanout.jpg',
        caption: 'Clicking a member’s tier emblem fans out up to three self-selected achievement badges with accessible dismissal.',
      },
      {
        id: 'home',
        label: 'Public Site',
        tag: 'CLEAN LISTENER FRONT DOOR',
        image: '/media/kspb/live-home.jpg',
        caption: 'Public kspb.org homepage built on WordPress + Radio Station Pro—keeping Listen Live, schedules, and transcripts clutter-free.',
      },
      {
        id: 'widget',
        label: 'WP Picker',
        tag: 'ZERO-LOGIN DASHBOARD WIDGET',
        image: '/media/kspb/wp-badge-widget.jpg',
        caption: 'Custom WordPress dashboard widget authenticating via wp.apiFetch so DJs choose up to 3 earned badges themselves.',
      },
    ],
    sections: [
      {
        kicker: '01 — Community Design & Architectural Compromise',
        heading: 'Listening to both student DJs and off-campus radio listeners',
        body: 'Knowing our radio teacher liked game-style rank tiers (he plays League of Legends), I proposed badges to reward reliable broadcasters. Our advisor raised an important boundary: off-campus listeners might find internal rankings distracting. I surveyed 60 student members (>80% supported rankings) and ran a four-month internal show chart pilot—during which show output rose 15%+ per group and listenership rose 25%. That evidence let us separate a clean public broadcast homepage from a dedicated tiered-badge Team Directory.',
        images: [
          { src: '/media/kspb/live-home.jpg', caption: 'Public homepage (kspb.org): Listen Live, schedules, sports updates, and show transcripts.' },
          { src: '/media/kspb/live-team-filter.jpg', caption: 'Dedicated Team Directory with sticky role and 8-tier badge filters.' },
        ],
      },
      {
        kicker: '02 — Frontend Badge Engine & WordPress Self-Service',
        heading: 'Dynamic tier progression without manual HTML edits',
        body: 'Every visit to the Team page runs badge.js, fetching two live published Google Sheets CSVs in parallel (28 active shows and 66 members), normalizing names, computing exact bracket progress on hover, and fanning out up to three custom achievements on click. Inside wp-admin, widget.js reads the logged-in WordPress session email via wp.apiFetch and writes badge preferences directly through Google Apps Script.',
        images: [
          { src: '/media/kspb/wp-badge-widget.jpg', caption: 'Custom Badges dashboard widget (widget.js) capping display selections at 3.' },
          { src: '/media/kspb/wp-dashboard.jpg', caption: 'Production WordPress Admin integrating Radio Station Pro and Make child theme.' },
          { src: '/media/kspb/wp-custom-js.jpg', caption: 'Frontend script injection via Simple Custom CSS & JS for safe handover.' },
        ],
      },
      {
        kicker: '03 — RCS Zetta Playout Automation & Handover',
        heading: 'Closing the loop from studio broadcast computer to live website',
        body: 'Manually tallying student broadcasts every week didn’t scale. I connected KSPB’s Windows RCS Zetta playout machine (127.0.0.1:9000 TCP XML metadata) to a zero-dependency Python 3 daemon (receiver.py) with local SQLite offline buffering and SHA-256 deduplication. Verified across 19,931 production log lines (2,171 playback candidates, 314 student VT segments), it parses episode tags (VT Show-2026-F03) so multi-segment airings and reruns count exactly once—and ships with SETUP.md runbooks so successor webmasters like DJ Kimchi can run it effortlessly.',
        bullets: [
          'Filters out BBC routing macros (StatusCode="1") and normalizes .NET 7-digit fractional timestamps.',
          'Queues events locally in SQLite with exponential retry so network outages lose zero broadcasts.',
          'Token-authenticated Apps Script doPost() with LockService writes safely to the private sheet.',
        ],
      },
    ],
  },
];

export const KSPB_TIERS = [
  { file: 'iron.png', name: 'Iron', range: '0–4 shows' },
  { file: 'bronze.png', name: 'Bronze', range: '5–14 shows' },
  { file: 'silver.png', name: 'Silver', range: '15–24 shows' },
  { file: 'gold.png', name: 'Gold', range: '25–34 shows' },
  { file: 'diamond.png', name: 'Diamond', range: '35–44 shows' },
  { file: 'purple_gold.png', name: 'Purple & Gold', range: '45–59 shows' },
  { file: 'emerald.png', name: 'Emerald', range: '60–79 shows' },
  { file: 'rainbow_master.png', name: 'Rainbow Master', range: '80+ shows' },
  { file: 'webmaster.png', name: 'Webmaster', range: 'Station role' },
];

export const KSPB_ACHIEVEMENTS = [
  { file: 'sports_broadcast.png', name: 'Sports Broadcast', desc: 'Called a live varsity game on 91.9 FM' },
  { file: 'live_show.png', name: 'Live Show', desc: 'Completed an unscripted live studio broadcast' },
  { file: 'logo_pick_25.png', name: 'Logo 25/26 Pick', desc: 'Designed the selected seasonal station emblem' },
  { file: 'tongue_twister_finalist.png', name: 'Twister Finalist', desc: 'Finalist in the annual on-air diction challenge' },
  { file: 'instagram.png', name: '100+ Instagram', desc: 'Breakout station clip surpassing 100 likes' },
  { file: 'youtube.png', name: '100+ YouTube', desc: 'Top-performing student broadcast video' },
];

export const STRATA_ANCHORS = [
  {
    id: 'dog',
    word: 'Dog',
    date: '15,000 BP',
    era: 'Prehistoric',
    status: 'Shared cognate',
    detail: 'Deep prehistoric domestication horizon—regular sound correspondences hold cleanly across distant Sino-Tibetan branches.',
  },
  {
    id: 'rice',
    word: 'Rice',
    date: '8–7k BP',
    era: 'Neolithic',
    status: 'Shared cognate',
    detail: 'Neolithic agricultural expansion anchor used to separate early Tibeto-Burman splits from later regional divergence.',
  },
  {
    id: 'iron',
    word: 'Iron & Copper',
    date: '~550 BCE',
    era: 'Zhou Dynasty',
    status: 'Shared in Naxi',
    detail: 'Metallurgy vocabulary across five Naxi sites (Lijiang, Baoshan, Malimasa, Ninglang, Yongning) still aligns phonologically.',
  },
  {
    id: 'garlic',
    word: 'Garlic',
    date: '~200 BCE',
    era: 'Han Dynasty',
    status: 'Pre-split bound',
    detail: 'Silk-Road crop entering during the Han era; strict correspondence across Naxi dialects proves they had not yet split.',
  },
  {
    id: 'maize',
    word: 'Maize & Potato',
    date: '1510–1650 CE',
    era: 'Ming–Qing',
    status: 'Divergent forms',
    detail: 'Post-Columbian crops adopted independently after Naxi communities separated—pinning the split window to 901–1400 AD.',
  },
];

export const FIELDWORK_MOMENTS = [
  {
    image: '/media/sinotibetan/fw-interview-1.jpg',
    focal: '50% 16%',
    location: 'Liangshan, Sichuan, 2025',
    title: 'Yi Oral Dialect Elicitation',
    caption: 'Sitting with village speakers to document everyday vocabulary and learn how historical linguists verify cognates.',
  },
  {
    image: '/media/yunnan/fw-pollard-book.jpg',
    focal: '50% 50%',
    location: 'Luquan, Yunnan, 2026',
    title: 'Pollard Script Tone Primer',
    caption: 'A worn, hand-taped A-Hmao village hymnal mapping vowel and tone positions directly beneath numbered melody notation.',
  },
  {
    image: '/media/yunnan/fw-leaf-player.jpg',
    focal: '50% 24%',
    location: 'Kunming, Yunnan, 2026',
    title: 'Living Acoustic Archive',
    caption: 'Folk performer playing the leaf flute (muye) at Yunnan Nationalities Village for the museum’s online soundscape.',
  },
  {
    image: '/media/sinotibetan/migration-sketch.jpg',
    focal: '50% 50%',
    location: 'COSCON ’25, Open Source Talk',
    title: 'Tracing Migration Through Words',
    caption: 'Mapping how time-stamped lexical strata chart historical movement across Southwest China and the Himalayas.',
  },
];
