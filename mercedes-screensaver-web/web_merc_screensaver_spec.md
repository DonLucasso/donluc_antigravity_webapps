# Project Specification: Mercedes-Benz 3D Metallic Screensaver (Web Application)

> **Target IDE:** Google Antigravity IDE (Agentic Workflow)
>
> **Target Platform:** Modern Web Browsers (Desktop & Mobile, WebGL2)
>
> **Tech Stack:** React 19 + Vite + TypeScript + Tailwind CSS + Three.js (`three`)
>
> **3D Asset:** `public/models/mercedes_benz_logo.glb`

## 1. Objective & Visual Direction

Build a sleek, all-dark-mode web application that recreates the classic rotating metallic Mercedes-Benz 3D screensaver in the browser. The app renders a full-viewport 3D animation canvas on pure black (`#000000`) and provides a refined, macOS-inspired dark-mode **Options Panel** for adjusting the rotating star's lighting, scale, speed, direction, and sparkle effects in real time.

### Visual Requirements

* **Pure Dark Mode:**
  * The 3D viewport background is pure black (`#000000`) to maximize metallic contrast.
  * The Options Panel uses a polished dark surface (`bg-[#1c1c1e]/90`, `backdrop-blur-xl`, subtle `border-white/10`, rounded `14px` corners, soft elevation shadow) with crisp system-blue (`#0A84FF`) active states and `tabular-nums` value readouts.

* **3D Model:**
  * Load `public/models/mercedes_benz_logo.glb` via `GLTFLoader`.
  * Auto-center and normalize the bounding box scale so `1.00×` fills a balanced ~60% of the viewport height, and scale dynamically using the **Logo Size** multiplier.
  * Preserve sharp split normals on the three-pointed star and smooth normals on the beveled outer ring.

* **Material (PBR Chrome):**
  * Enhance the loaded mesh material with `THREE.MeshStandardMaterial` (or `THREE.MeshPhysicalMaterial`):
    * `metalness`: `1.0`
    * `roughness`: `0.14` (modulated slightly by the active **Lighting Motif**)
    * `envMapIntensity`: driven by the active **Lighting Motif** and **Light Intensity** multiplier.

* **Lighting & Dark Studio Environment:**
  * **Procedural Dark Studio IBL:** Generate a custom `PMREMGenerator` environment map from a dark mini-scene containing soft emissive light panels on a pure black background. Switching the **Lighting Motif** updates the panel colors, positions, and key/rim light tints.
  * **Distant Toned-Down Key Light:** One `THREE.DirectionalLight` positioned off-axis (top-right, e.g., `[5, 6, 4]`) so facets transition cleanly from deep shadow to bright silver as the emblem rotates.
  * **Subtle Rim Light:** A low-intensity back/rim `THREE.DirectionalLight` (`[-4, -2, -5]`) to outline the beveled outer ring.

* **Sparkle / Shine Post-Processing:**
  * Use `EffectComposer` with `RenderPass`, `UnrealBloomPass` (high luminance threshold so only peak specular glints bloom), and `OutputPass` with `ACESFilmicToneMapping`.
  * Scale the bloom/glint strength directly via the **Sparkle Intensity** slider.

## 2. Recommended Project Structure

```text
mercedes-screensaver-web/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/
│   └── models/
│       └── mercedes_benz_logo.glb
└── src/
    ├── main.tsx
    ├── index.css                   # Tailwind CSS + custom tick-marked blue slider styles
    ├── types/
    │   └── settings.ts             # Settings interface, defaults, and Lighting Motif presets
    ├── components/
    │   ├── ScreensaverCanvas.tsx   # Full-viewport Three.js canvas & ResizeObserver
    │   ├── OptionsPanel.tsx        # Dark-mode modal/popover matching the reference layout
    │   ├── TickSlider.tsx          # Custom dark-mode slider with tick marks & multiplier readout
    │   └── TopBar.tsx              # Minimal floating controls (Options, Play/Pause, Fullscreen)
    └── three/
        ├── createStudioEnv.ts      # Procedural dark studio PMREM generator per Lighting Motif
        └── SceneManager.ts         # Three.js scene, GLTFLoader, lighting, & EffectComposer
```

## 3. Options Panel Specification (Reference Design Adapted for Web)

The **Options Panel** (`OptionsPanel.tsx`) is a clean, floating dark-mode dialog (width `~460px` on desktop, responsive `92vw` on mobile) that opens from a subtle gear/sliders button in the top bar. Changes apply **live** to the 3D scene behind the panel so the user gets immediate visual feedback.

### Layout & Controls (Grid: Right-Aligned Labels | Control | Value Readout)

1. **Lighting Motif** *(Dropdown / Select with chevron-up-down icon)*
   * **`Classic Silver Studio`** *(Default)* — Cool silver-blue tint (`#E0EBFA`), crisp top-right studio softbox, balanced dark shadows.
   * **`Midnight Obsidian`** — Deep moody contrast, narrow rim-only reflections, subtle steel-blue key light.
   * **`Warm Platinum`** — Soft champagne/warm-white key light (`#FFF0DC`) with gentle studio fill.
   * **`Ice Blue Chrome`** — Crisp electric-ice reflection panels (`#A8D0FF`) for high-contrast cold glints.
   * **`Showroom Spotlight`** — Brighter overhead directional key with sharper specular contrast.

2. **Logo Size** *(Tick-marked range slider)*
   * Range: `0.25×` to `1.50×` (step `0.05`, default `0.50×`).
   * Right-aligned monospace/tabular readout formatted as `0.50×`.
   * Uniformly scales the 3D logo group smoothly.

3. **Rotation Speed** *(Tick-marked range slider)*
   * Range: `0.00×` to `2.00×` (step `0.05`, default `0.60×`).
   * Right-aligned readout formatted as `0.60×`.
   * Multiplies the base Y-axis angular velocity (`1.0 rad/s` at `1.00×`).

4. **Rotation Direction** *(2-segment pill toggle)*
   * Options: **`Clockwise`** | **`Anti-Clockwise`** *(Default: `Anti-Clockwise`)*.
   * Active segment uses solid accent blue (`#0A84FF`) with crisp white text; inactive segment uses dark elevated fill (`#2c2c2e`) with light gray text.

5. **Light Intensity** *(Tick-marked range slider)*
   * Range: `0.00×` to `2.50×` (step `0.05`, default `1.25×`).
   * Right-aligned readout formatted as `1.25×`.
   * Scales both the directional key/rim lights and the studio environment map intensity proportionally.

6. **Sparkle Intensity** *(Tick-marked range slider)*
   * Range: `0.00×` to `2.00×` (step `0.05`, default `0.75×`).
   * Right-aligned readout formatted as `0.75×`.
   * Controls `UnrealBloomPass.strength` (and optional subtle starburst glare intensity) so `0.00×` disables sparkle completely and higher values amplify specular glints.

### Footer Action Bar
* **Bottom Left:** **`Reset`** (secondary dark button `#2c2c2e`) — Immediately restores all 6 controls to their factory defaults (`Classic Silver Studio`, `0.50×`, `0.60×`, `Anti-Clockwise`, `1.25×`, `0.75×`) and previews them live.
* **Bottom Right:**
  * **`Cancel`** (secondary dark button `#2c2c2e`) — Reverts the 3D scene back to the snapshot of settings captured when the panel was opened, then closes the panel.
  * **`OK`** (primary blue button `#0A84FF`) — Commits the current settings, persists them to `localStorage`, and closes the panel.

## 4. Implementation Instructions for Antigravity Agent

### Step 1: Scaffold the Project
1. Initialize a Vite + React + TypeScript project.
2. Install dependencies:
   ```bash
   npm install three lucide-react
   npm install -D @types/three tailwindcss @tailwindcss/vite
   ```
3. Configure dark mode globally in `index.html` (`class="dark bg-black text-zinc-100 overflow-hidden select-none"`) and add custom range input styling in `src/index.css` so sliders feature:
   * A thin dark track (`4px` height, `#3a3a3c`) with a blue filled progress portion (`#0A84FF`).
   * A crisp white circular thumb (`18px` diameter) with subtle drop shadow.
   * Subtle dot tick marks rendered underneath the track (`10` evenly spaced dots).

### Step 2: Define Settings & Lighting Motifs (`src/types/settings.ts`)
* Export `ScreensaverSettings` interface, `DEFAULT_SETTINGS`, and `LIGHTING_MOTIFS` configuration map (defining `keyColor`, `rimColor`, `baseMetalColor`, `panelColors`, `roughness`, and `baseIntensity` for each motif).
* Add helper functions to load/save `ScreensaverSettings` in `localStorage`.

### Step 3: Build the Procedural Studio Environment (`src/three/createStudioEnv.ts`)
* Create `createStudioEnvironment(renderer: THREE.WebGLRenderer, motif: LightingMotifConfig): THREE.Texture`.
* Build a temporary dark `THREE.Scene` with pure black background and 2–3 emissive `MeshBasicMaterial` softbox planes tinted according to the selected motif.
* Bake the environment texture via `THREE.PMREMGenerator`, dispose of temporary resources, and return the texture.

### Step 4: Implement `SceneManager` (`src/three/SceneManager.ts`)
* Initialize `THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })` with `ACESFilmicToneMapping` and `setPixelRatio(Math.min(window.devicePixelRatio, 2))`.
* Set up `EffectComposer` with `RenderPass`, `UnrealBloomPass` (high threshold `~0.90`, radius `0.35`), and `OutputPass`.
* Load `/models/mercedes_benz_logo.glb` via `GLTFLoader`, center its pivot, and apply the chrome PBR material.
* Run a framerate-independent `requestAnimationFrame` loop using `THREE.Clock`:
  * Rotate the logo around the Y-axis using `delta * baseSpeed * settings.rotationSpeed * (settings.rotationDirection === 'clockwise' ? -1 : 1)`.
  * Smoothly lerp logo scale toward `settings.logoSize` so dragging the **Logo Size** slider feels fluid.
* Expose `updateSettings(settings: ScreensaverSettings)` to update scale, rotation, lighting intensity, bloom strength, and (only when changed) regenerate the PMREM environment for the new **Lighting Motif**.
* Properly clean up geometries, materials, textures, and the renderer in `dispose()`.

### Step 5: Build the UI Components (`src/components/`)
* **`TickSlider.tsx`:** Reusable dark-mode slider component displaying the filled blue track, subtle bottom tick dots, white circular thumb, and right-aligned `tabular-nums` readout (e.g., `0.50×`).
* **`OptionsPanel.tsx`:** Implements the exact two-column label/control layout + value readouts + footer (`Reset`, `Cancel`, `OK`). Supports closing/canceling with `Escape` and confirming with `Enter`.
* **`TopBar.tsx`:** Minimal, translucent floating buttons in the top-right corner (`Options`, `Play/Pause`, `Fullscreen`).
* **Screensaver Fullscreen Mode:** Clicking `Fullscreen` enters browser fullscreen (`requestFullscreen()`), closes the Options Panel if open, and auto-hides `TopBar` and the mouse cursor (`cursor-none`) after 2.5 seconds of inactivity; moving the mouse reveals the controls again.

## 5. Verification Checklist

1. Place `mercedes_benz_logo.glb` into `public/models/mercedes_benz_logo.glb`.
2. Run `npm run dev` and verify:
   * The emblem renders centered on `#000000` with crisp metallic facets and beveled ring highlights.
   * Opening the **Options Panel** displays all 6 controls (`Lighting Motif`, `Logo Size`, `Rotation Speed`, `Rotation Direction`, `Light Intensity`, `Sparkle Intensity`) and the `Reset`, `Cancel`, `OK` footer matching the reference design.
   * Adjusting any slider or toggling `Clockwise` / `Anti-Clockwise` updates the 3D animation smoothly in real time at 60 FPS.
   * Clicking `Cancel` cleanly reverts unsaved changes; clicking `OK` persists them across page reloads; clicking `Reset` restores defaults.
   * Fullscreen mode hides UI and cursor after inactivity and exits cleanly with `Esc`.
3. Run `npm run build` to confirm zero TypeScript or Vite bundling errors.