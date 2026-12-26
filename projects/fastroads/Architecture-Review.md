# Architecture Review & Implementation Plan
## Fastroads → Exploration Experience Expansion

---

## 1. Current Architecture Analysis

### Codebase Reality
This is a **minified, production-bundled React app** — there is no raw source. Everything lives in two compiled JS chunks:
- `static/js/main.e7a33c55.chunk.js` — **1,058 KB, 22,430 lines** — the entire game logic
- `static/js/2.f5fa8177.chunk.js` — **650 KB** — Three.js + dependencies
- `static/css/main.a473f648.chunk.css` — **27 KB** — all styling

This is critical: **we cannot modify the game engine internals safely**. Variable names are mangled (`z`, `Xe`, `Ve`, `Sr`, `dr`, `jr`, etc.). Functions are anonymous closures. Classes are minified.

### What We Know From Analysis

#### Global Surface Area (Things We CAN Hook Into)
| Symbol | Purpose | How Accessible |
|--------|---------|----------------|
| `window.alea` | Seeded PRNG used everywhere | ✅ Global, accessible |
| `localStorage` | All save data stored here | ✅ Accessible directly |
| `seed` (internal var) | World seed string | ⚠️ Internal closure — readable via `localStorage.getItem('seed')` |
| `Sr` | Speed/distance tracker object (`Sr.speed`, `Sr.dist`) | ⚠️ Internal closure |
| `z` | Vehicle object (`z.position`, `z.speed`, `z.metrics`) | ⚠️ Internal closure |
| `game` | Game loop object (`game.playTime`, `game.appTime`, `game.paused`) | ⚠️ Internal closure |
| `jr` | Vehicle config manager | ⚠️ Internal closure |
| `dr` | Scene/world config manager | ⚠️ Internal closure |
| `Xe` | Road node tracker with player position | ⚠️ Internal closure |

#### Known localStorage Keys (Save System)
```
seed                       — world seed
start-node                 — resume position
config-scene-topography    — road type (normal/hard/easy/wide/straight)
config-vehicle-type        — selected vehicle
config-vehicle-mode        — auto/manual
config-vehicle-input       — control scheme
settings-camera-mode       — camera mode
cruise-control             — cruise control speed
config-view-lod-index      — render quality
config-detail-lod-index    — detail quality
records_*                  — leaderboard records (keyed by topography+vehicle)
analytics-disabled         — analytics opt-out flag
```

#### Road/World Architecture
- Road is a **linked-list of nodes** (`Xe.closestNode.p.x`, `.p.z`) representing path points
- World is seeded via `window.alea(seed)` — PRNG is deterministic per seed
- Terrain uses heightmap generation with configurable `heightScale`, `heightOffset`, `roadWidth`
- Chunks are streamed: `midlineHorizon` (1,500–30,000 units ahead) controls how far ahead road exists
- Multiple topography modes exist in `worldOptions.topography` — each is a named config object

#### Vehicle Architecture
- 5 enabled vehicles: `Roadster`, `Bike`, `Coach`(Bus), `Lambo`, `Supercar`
- `Rover` exists but `enabled: false`
- Vehicles defined as data objects: `metrics`, `wheels`, `cameras`, `audio`, `skins`
- Vehicle OBJ files: `roadster-07.obj`, `roadster_wheel_02.obj`, `bus-02.obj`, `bus-wheel.obj`, `mono_2.obj`, `mono_wheel.obj`
- Vehicle selection stored in `localStorage['config-vehicle-type']`

#### Player Profile (Analytics Object)
```javascript
playerProfile = {
  totalTime: 0,       // ms
  totalDist: 0,       // meters
  seeds: [],          // visited seeds
  sessionCount: 1,
  revisitCount: 0,
  stickySteerCount: 0,
  visitTime: Date.now()
}
```

#### Rendering
- Three.js (bundled in chunk 2) — custom build, not stock Three.js global
- WebGL renderer, custom shaders for terrain/sky/foliage
- LOD system: 4 render levels controlling view distance, wall horizon, foliage detail
- Fog: exponential fog updated per-frame from scene config
- Sky: custom scrolling cloud shader

#### Network
- Socket.io connection to `https://34.250.221.219:443` (analytics only)
- No game state sync — leaderboard is server-side records only
- `Tr` — socket reference observable, used by leaderboard system

---

## 2. Feature Feasibility Assessment

> [!IMPORTANT]
> Because the game is **minified**, we CANNOT directly call internal engine functions. All features must be implemented as **external overlay systems** that:
> 1. Inject HTML/CSS UI overlays on top of the canvas
> 2. Read game state via exposed `localStorage` keys and DOM inspection
> 3. Use `window.alea` (the PRNG, which IS global) for seed-based determinism
> 4. Run their own `requestAnimationFrame` loops or `setInterval` polling
> 5. Intercept keyboard events before they reach the game

---

### Feature 1 — Discoverable Landmarks ✅ FEASIBLE

**Approach**: Landmarks don't need to exist in 3D world space. They are **distance-based triggers** on the road path.

- Use `window.alea(seed + "landmarks")` to generate landmark positions as road distances (e.g., every 2–8 km, randomly spaced)
- Poll distance from the game's DOM speed/distance display
- When player's distance crosses a landmark trigger distance → show discovery overlay
- Persist discovered landmarks in `localStorage['fastroads_landmarks']`

**Limitation**: Landmarks are distance-markers only — no 3D objects placed in world. Visual representation = HUD notification + subtle environmental hint text.

**Risk Level**: 🟢 Low

---

### Feature 2 — Seed-Based Challenges ✅ FEASIBLE

**Approach**: 
- Generate daily seed using `new window.alea(todayDateString)` for reproducible daily challenges
- Challenges are distance-based goals (drive X km, survive storm mode, visit N landmarks)
- Track progress via polling distance/time/weather values from DOM
- Store completion in `localStorage['fastroads_challenges']`

**Risk Level**: 🟢 Low

---

### Feature 3 — Economy & Progression ✅ FEASIBLE

**Approach**:
- Credits/XP are computed from: distance driven, landmarks found, challenges complete, time played
- Stored entirely in `localStorage['fastroads_progression']`
- Cosmetic unlocks: vehicle color changes via CSS filter injection on the canvas (limited) OR localStorage-driven skin selection
- Vehicle unlocks: already exist in game — we can gate them behind progression by controlling which vehicle options appear in our custom UI

**Risk Level**: 🟢 Low (no engine changes needed)

---

### Feature 4 — Procedural Missions ✅ FEASIBLE

**Approach**:
- Missions are overlaid objectives: "Drive 5km without braking", "Reach distance marker X before sunset"
- Generated from seed + current time using `window.alea`
- Tracked via distance/time polling

**Risk Level**: 🟡 Medium (weather/time detection is heuristic, not precise)

---

### Feature 5 — Multiplayer Ghost System ❌ SKIPPED / CANCELLED

**Decision**: Cancelled based on user feedback ("Don't implement high risk"). We will not build this system.

**Risk Level**: None (Skipped)

---

### Feature 6 — Photo Mode ✅ PARTIALLY FEASIBLE

**Approach**:
- **Pause**: Send `Escape` or `P` keypress programmatically to pause game
- **Hide UI**: `document.getElementById('game-ui').style.display = 'none'`
- **Screenshot**: Canvas API on the render canvas (`document.querySelector('.render-canvas')`)
- **FOV/Camera**: ❌ Cannot control without engine access
- **Time-of-day / Weather control**: ❌ Cannot directly control
- **Share card**: ✅ Generate canvas image with overlaid seed/stats text

**Risk Level**: 🟡 Medium (limited camera/weather control)

---

### Feature 7 — Dynamic Wildlife ✅ FEASIBLE (As 2D Animals Overlay)

**Approach**:
- Implement wildlife as **2D CSS/Canvas overlay elements** that appear on screen edges or cross the view (e.g. birds flying by, deer or rabbit silhouettes running at the screen borders).
- Triggered by seeded distance milestones.
- Coupled with ambient sound effects and HUD notification alerts.

**Risk Level**: 🟢 Low

---

### Feature 8 — Procedural Towns ✅ FEASIBLE (As Low-UI Overlay)

**Approach**:
- Towns as **UI discovery markers** — show a clean, minimal "town sign" road indicator overlay when player reaches the town distance milestone.
- Provide simple overlay buttons for town services (e.g. Refuel or Rest) on the screen to interact with progression/fatigue systems.
- Completely UI-driven, zero impact on the WebGL scene.

**Risk Level**: 🟢 Low

---

### Feature 9 — Vehicle Variety ✅ ALREADY EXISTS (Partially)

The game already has: `Roadster`, `Bike`, `Coach`(Bus), `Lambo`, `Supercar`, `Rover`(disabled).

**What we can add**:
- Re-enable `Rover` by patching `enabled: !1` → `enabled: !0` in the JS (safe single-character edit)
- Add new vehicle definitions by **patching the vehicle definitions object** in the JS — requires careful surgery on the minified file
- Vehicle stats UI panel: 🟢 Easy overlay
- Vehicle color picker: Inject CSS or modify skins via JS eval

**Risk Level**: 🟡 Medium (JS patching required for new vehicles)

---

### Feature 10 — Radio System ✅ FEASIBLE

**Approach**:
- Inject an `<audio>` element with ambient/lofi tracks
- Build a radio UI overlay with station switcher
- Web Speech API for procedural radio host announcements (zero asset size, browser TTS)
- Detect weather/time from DOM state to generate contextual announcements

**Risk Level**: 🟢 Low

---

## 3. Risk Analysis

| Risk | Severity | Mitigation |
|------|----------|-----------|
| Minified JS — no source access | 🔴 Critical | All features as external overlays; no engine modification |
| DOM element IDs may not be stable | 🟡 Medium | Use MutationObserver + resilient selectors |
| `Sr.dist` / `z.position` not directly accessible | 🟡 Medium | Parse distance/speed from DOM text content of game UI elements |
| JS file patching breaks the game | 🟡 Medium | Backup original JS before any edits |
| Performance — polling loops | 🟡 Medium | Use 2 Hz polling for state; 60 Hz only for visual HUD elements |
| Browser autoplay blocked | 🟢 Low | Gate all audio behind user gesture |
| localStorage key collision | 🟢 Low | Namespace all new keys with `fastroads_` prefix |
| Ghost system — no backend | 🟡 Medium | Firebase free tier or localStorage-only local ghosts |

> [!WARNING]
> The single highest risk is **JS file patching** for new vehicles. We will create a `.backup` copy of the original JS before touching anything.

---

## 4. Recommended Implementation Order

```
Phase 1 — Foundation (No JS patching, pure overlay)
  1. mod-core.js        — Master injector, game state poller, seed reader, event bus
  2. mod-hud.js         — Speedometer HUD, top bar, distance tracker
  3. mod-progression.js — Credits, XP, level system
  4. mod-radio.js       — Radio stations, Web Speech API host

Phase 2 — Content Systems
  5. mod-landmarks.js   — Seeded landmark discovery
  6. mod-challenges.js  — Daily challenges + procedural missions
  7. mod-towns.js       — Town/settlement discovery markers + services

Phase 4 — Polish
  10. mod-photo.js       — Screenshot + share card
  11. mod-vehicles-ui.js — Vehicle cards, stats panel, color picker
```

---

## 5. Required File Changes

### New Files
```
fastroads/
└── mods/
    ├── mod-core.js          [NEW] Core poller, seed reader, event bus, save manager
    ├── mod-hud.js           [NEW] Speedometer, top bar, stats panel
    ├── mod-progression.js   [NEW] Credits, XP, unlocks system
    ├── mod-radio.js         [NEW] Radio + Web Speech host
    ├── mod-landmarks.js     [NEW] Landmark discovery
    ├── mod-challenges.js    [NEW] Daily challenges + missions
    ├── mod-towns.js         [NEW] Town markers + services
    ├── mod-photo.js         [NEW] Photo mode + share card
    ├── mod-vehicles-ui.js   [NEW] Vehicle cards + color picker
    └── mod-styles.css       [NEW] All mod overlay CSS
```

### Modified Files
```
index.html   — Add <script> and <link> tags for all mods at end of <body>
```

### Optionally Modified (Phase 3, with backup)
```
static/js/main.e7a33c55.chunk.js — Rover enable flag, vehicle color patches
```

---

## 6. New Systems Architecture

```
┌─────────────────────────────────────────────────────────┐
│                GAME ENGINE (Untouched)                   │
│  Three.js | Road Gen | Physics | Weather | Audio        │
└────────────────────┬───────────────────────────────────┘
                     │ renders to
              ┌──────▼──────┐
              │render-canvas│  ← game canvas (WebGL)
              └──────┬──────┘
                     │ overlaid by HTML elements

┌────────────────────▼───────────────────────────────────┐
│                  MOD CORE LAYER                         │
│                                                         │
│  ModCore (mod-core.js)                                  │
│  ├── GameStatePoller   polls DOM + localStorage @ 2Hz   │
│  ├── EventBus          publish/subscribe across mods    │
│  ├── SeedManager       reads seed, creates window.alea  │
│  └── SaveManager       namespaced localStorage r/w      │
│                                                         │
│  ┌──────────┬────────────┬──────────┬────────────────┐  │
│  │  HUD     │ Landmarks  │Progress  │  Radio         │  │
│  │  mod-hud │ mod-land   │ mod-prog │  mod-radio     │  │
│  ├──────────┼────────────┼──────────┼────────────────┤  │
│  │Challenges│  Towns     │ Photo    │  Vehicles UI   │  │
│  │ mod-chal │ mod-towns  │ mod-phot │  mod-veh-ui    │  │
│  └──────────┴────────────┴──────────┴────────────────┘  │
└───────────────────────────────────────────────────────┘
```

### GameStatePoller Strategy
```javascript
// The game renders speed/distance to DOM elements.
// We read those DOM text values to get state.
state.seed         = localStorage.getItem('seed')
state.vehicle      = localStorage.getItem('config-vehicle-type')
state.topography   = localStorage.getItem('config-scene-topography')
state.speedText    = document.querySelector('.speed-readout')?.textContent
state.distText     = document.querySelector('.dist-readout')?.textContent
state.isPaused     = getComputedStyle(document.getElementById('game-paused')).display !== 'none'
```

---

## 7. Save-Data Schema

All keys prefixed `fastroads_`:

```javascript
fastroads_progression = {
  credits: 0, xp: 0, level: 1,
  unlockedVehicles: ['Roadster'],
  unlockedSkins: ['basic']
}
fastroads_landmarks = {
  discovered: [],   // landmark IDs (seed + distance-based)
  totalFound: 0
}
fastroads_challenges = {
  dailySeed: '',    // today's date string
  completed: [],
  streak: 0
}
fastroads_ghosts = []   // local ghost records
```

---

## 8. Backend Requirements

| Feature | Backend | Option |
|---------|---------|--------|
| Landmarks | ❌ No | localStorage |
| Challenges | ❌ No | Seed-based + localStorage |
| Progression | ❌ No | localStorage |
| Missions | ❌ No | localStorage |
| Ghost System | ✅ Optional | Firebase Realtime DB (free tier) |
| Radio | ❌ No | Local audio files or CDN |
| Photo Mode | ❌ No | Canvas download API |

---

## 9. Performance Impact

All mod systems are HTML overlays — zero impact on the Three.js render loop.

| System | Cost |
|--------|------|
| GameStatePoller (2Hz) | ~0.1ms total per tick |
| HUD SVG speedometer (RAF) | ~0.3ms/frame |
| All other systems (event-driven) | Near zero |
| Radio audio element | Browser-native, no JS cost |
| Photo screenshot (one-shot) | ~200ms, blocks once |

**Total added frame time: < 0.5ms. FPS impact: negligible.**

---

## 10. Open Questions Resolved

- **Q1 — New Vehicles**: We will enable the `Rover` via a careful patch to the minified JS chunk, and add custom stats/UI selection cards. To avoid high risk, we won't add complex custom 3D models but will provide skin/color customization.
- **Q2 — Ghost System**: Cancelled/skipped as it is high risk.
- **Q3 — Radio Audio**: We will use Web Speech API for the procedural radio host, combined with royalty-free music links or small local files.
- **Q4 — Wildlife/Towns**: Resolved. We will implement 2D animals overlay for wildlife, and a low UI (minimal overlay) for procedural towns.

**Please review and approve this plan (or answer the open questions) before I begin coding.**