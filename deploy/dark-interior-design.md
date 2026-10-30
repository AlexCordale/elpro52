# Dark interior experiment

Branch: `design/dark-interior`.
Baseline preserved on `main`: `5119a99`.

The third interior-background concept selected on 2026-10-30 is implemented
with a fixed photographic backdrop, warm white typography, and translucent
dark panels. A dark overlay and text shadows protect contrast. The desktop
hero places branding and the existing wood switch beside the room image;
mobile retains the stacked composition. The room starts with the light on.
Its image is also a keyboard-accessible toggle. Lead dialogs stay opaque.

Background: `src/assets/interior-backdrop.jpg`, 1536 × 1024, 345771 bytes.
Generated using the built-in imagegen tool, then encoded as JPEG at quality 88.
The reference is the selected third mockup, not a screenshot embedded in the site.

## Generation prompt

Use case: photorealistic-natural. Asset type: production full-bleed website background photograph, landscape 3:2 composition. Supporting style reference: supplied website mockup. Reconstruct ONLY the background architectural interior seen behind the UI in that mockup, as a beautiful continuous real room photograph. REMOVE all UI including logo, letters, switch, the large inset framed photograph, cable curves, cards, borders. Show a spacious dark contemporary living room at blue hour, graphite textured stone wall on left, dark walnut vertical slats and warm recessed LED lines, refined taupe sofa, dark reflective stone coffee table at bottom right, panoramic window on right with blue dusk skyline, sculptural warm pendant rings at upper right. Left upper half visually quiet and darker for readable overlaid website text. Rich neutral charcoal, walnut, subtle warm lighting and cool dusk. Straight architectural photography, realistic materials and restrained luxury. Full continuous room with no occluded empty rectangle, no signage, no words, no watermark. This must be a clean background asset, NOT a screenshot or UI mockup.

## Validation

- Vitest routing test, TypeScript and production build.
- Browser checks at 390 × 844 and 1440 × 1000, no horizontal overflow.
- Background image loads; light toggles off/on; FAQ expands; lead dialog opens;
  navigation to the configurator works. No browser console errors observed.
- No deployment to the existing test server as part of this experiment.

Preview: `npm run dev -- --host 127.0.0.1 --port 5180`.
For the existing test-server target, build with
`NITRO_PRESET=node-server` and `npm run build -- --base=/elpro52/`.
