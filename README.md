# Planner Presentation

React + Vite + GSAP presentation with 5 cinematic slide transition anomalies.

## Setup

```bash
npm install   # or bun install / yarn
npm run dev
```

## Transitions (auto-cycles per slide)

| Preset | Effect |
|--------|--------|
| `slide-up` | Slide flies up/down (expo easing) |
| `glitch` | Glitch skew effect |
| `zoom-rotate` | Zoom + rotate with spring |
| `warp` | Horizontal warp squish |
| `curtain` | Curtain clip-path wipe |

## Controls

- `→` / `Space` — next slide
- `←` — prev slide
- Mouse wheel — next/prev
- Touch swipe — next/prev
- Nav dots — jump to slide

## Stack

- React 18 + TypeScript
- Vite 5
- GSAP 3 (ScrollTrigger registered)
- CSS custom properties + Google Fonts
