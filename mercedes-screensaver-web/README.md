# Mercedes-Benz 3D Metallic Screensaver

A sleek, all-dark-mode WebGL2 web application that recreates the classic rotating metallic Mercedes-Benz 3D screensaver in the browser. Built with **React 19**, **TypeScript**, **Three.js**, **Tailwind CSS v4**, and **Vite**, featuring procedural dark-studio IBL reflections, ACES Filmic bloom post-processing, a macOS-inspired live Options panel, and an optional real-time telemetry HUD.

## Features

- **Pure Dark-Mode 3D Viewport (`#000000`)**: Full-viewport WebGL canvas loading `public/models/mercedes_benz_logo.glb` via `GLTFLoader`, auto-centered and normalized so `1.00×` fills ~60% of the viewport height.
- **PBR Chrome & Procedural Studio IBL**: Generates a custom `PMREMGenerator` environment map from emissive studio softbox panels per lighting motif, paired with directional key (`[5, 6, 4]`) and rim (`[-4, -2, -5]`) lights.
- **Specular Sparkle & Edge-Softened Post-Processing**: `EffectComposer` pipeline using a 4× MSAA `HalfFloatType` `WebGLRenderTarget`, `RenderPass`, `UnrealBloomPass` (high-threshold specular glints), `OutputPass` (`ACESFilmicToneMapping`), and `ShaderPass(FXAAShader)` for smooth silhouette edges during rotation, paired with softened `PMREMGenerator` studio reflections (`sigma: 0.05`).
- **12 Luxury Automotive Lighting Motifs**:
  - `Classic Silver Studio` *(Default)*
  - `Midnight Obsidian`
  - `Warm Platinum`
  - `Ice Blue Chrome`
  - `Showroom Spotlight`
  - `Maybach Champagne Gold`
  - `AMG Night Studio`
  - `EQ Electric Horizon`
  - `Concours d'Elegance`
  - `Emerald Racing Satin`
  - `Bespoke Rose Bronze`
  - `Selenite Magno Graphite`
- **Live Options Panel**: Floating dark-glass dialog (`backdrop-blur-xl`) with instant real-time 3D preview, `localStorage` persistence (`OK`), snapshot revert (`Cancel` / `Esc`), and factory restore (`Reset`).
- **Top-Left Real-Time Telemetry HUD** *(Optional)*: Tiny-font (`10px`) monospace overlay displaying live `FPS`, frame time (`ms`), JS heap memory (`MB`, on supported Chromium browsers), viewport resolution & DPR, playback state, rotation direction/speed, live Y-axis angle (`000°–359°`), interpolated scale, active lighting motif, light/sparkle multipliers, and WebGL draw calls / triangle counts.
- **Fullscreen Screensaver Mode**: Closes the Options panel and auto-hides the top-bar controls, telemetry HUD, and mouse cursor after `2.5s` of inactivity; moving the mouse reveals them again.

## Controls & Defaults

| Control | Range / Options | Step | Default |
| --- | --- | --- | --- |
| **Lighting Motif** | 12 studio presets | — | `Classic Silver Studio` |
| **Logo Size** | `0.25×` – `1.50×` | `0.05` | `0.50×` |
| **Rotation Speed** | `0.00×` – `2.00×` | `0.05` | `0.60×` |
| **Rotation Direction** | `Clockwise` \| `Anti-Clockwise` | — | `Anti-Clockwise` |
| **Light Intensity** | `0.00×` – `2.50×` | `0.05` | `1.25×` |
| **Sparkle Intensity** | `0.00×` – `1.00×` | `0.05` | `0.75×` |
| **Telemetry HUD** | `Off` \| `On` (`Top-Left`) | — | `Off` |

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **3D & Post-Processing:** Three.js (`three`, `GLTFLoader`, `PMREMGenerator`, `EffectComposer`, `UnrealBloomPass`, `OutputPass`, `ShaderPass`, `FXAAShader`)
- **Styling & Icons:** Tailwind CSS v4 (`@tailwindcss/vite`) + `lucide-react`
- **Testing:** Vitest + `jsdom`

## Project Structure

```text
mercedes-screensaver-web/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts                  # Uses base: './' for static / LiveServer hosting
├── public/
│   └── models/
│       └── mercedes_benz_logo.glb
└── src/
    ├── main.tsx
    ├── App.tsx                     # State, snapshot/cancel/OK persistence, fullscreen inactivity
    ├── index.css                   # Tailwind v4 + custom tick-marked blue slider styles
    ├── types/
    │   ├── settings.ts             # Settings types, defaults, 12 motifs, localStorage helpers
    │   └── settings.test.ts        # Unit tests for defaults, motifs, and persistence
    ├── components/
    │   ├── ScreensaverCanvas.tsx   # Full-viewport Three.js host & ResizeObserver
    │   ├── TopBar.tsx              # Floating top-right Options, Play/Pause, Fullscreen buttons
    │   ├── TelemetryHud.tsx        # Top-left real-time FPS, animation, & WebGL HUD
    │   ├── OptionsPanel.tsx        # Floating dark-mode settings dialog
    │   └── TickSlider.tsx          # Custom slider with tick dots & tabular-nums readout
    └── three/
        ├── createStudioEnv.ts      # Procedural dark-studio PMREM environment generator
        └── SceneManager.ts         # WebGLRenderer, GLTFLoader, lighting, bloom, & telemetry
```

## Getting Started

### Prerequisites

- Node.js (v20+ recommended) and npm

### Installation & Development

```bash
cd mercedes-screensaver-web
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Type-check with `tsc -b` and build the production bundle to `dist/`
- `npm run preview` — Preview the production build via Vite
- `npm test` — Run unit tests with Vitest

### Static / LiveServer Testing

`vite.config.ts` is configured with `base: './'` and assets are resolved via `import.meta.env.BASE_URL`, so after running `npm run build`, the `dist/` folder can be served from any static server (such as VS Code / Antigravity LiveServer on `http://localhost:5501/mercedes-screensaver-web/dist/`).

## License

This project is provided for personal and educational use. Mercedes-Benz and the three-pointed star are trademarks of Mercedes-Benz Group AG.

## Web-app Screenshots - Mercedes-Benz the 3D Metallic Star Logo Screensaver
<img width="1483" height="998" alt="mercedes_web_screen_1" src="https://github.com/user-attachments/assets/ae6ae965-ff51-48e5-8552-a3c58ad8f44f" />
<img width="1479" height="1003" alt="mercedes_web_screen_2" src="https://github.com/user-attachments/assets/d7c11d56-92ad-440b-9437-0c11f8ca1331" />
<img width="1480" height="1001" alt="mercedes_web_screen_3" src="https://github.com/user-attachments/assets/9494a564-e51e-4b57-bf82-1277ee323b47" />
<img width="1486" height="1004" alt="mercedes_web_screen_4" src="https://github.com/user-attachments/assets/14f0864b-e7ea-46e2-b306-264066a52ada" />

