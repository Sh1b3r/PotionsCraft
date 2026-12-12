# PotionsCraft

Interactive **Minecraft Brewing Guide & Simulator** with an authentic pixel-art Brewing Stand, 3×3 Crafting Table, Advancements tracker for all **135 potion variants**, Light & **Sculk Echo** dark themes, sound effects, PWA offline mode, and **12-language** localization.

## Features

- **Interactive Brewing Stand & Crafting Table** — Full brewing mechanics (including Minecraft 1.21 Trial Chambers potions: Oozing, Weaving, Infestation, Wind Charging), Redstone/Glowstone modifiers, Fermented Spider Eye inversions, Splash & Lingering conversions, and mobile Pocket UI.
- **Advancements & 135-Variant Checklist** — Track every Regular, Splash, Lingering, Extended, and Level II/IV potion with JSON Export, Import, and Reset.
- **12 Languages** — `ru`, `uk`, `en`, `de`, `fr`, `es`, `pl`, `pt`, `it`, `zh`, `ja`, `ko` (auto-detected from browser or `?lang=<code>`).
- **Fast Search & Deep Links** — Press `/` or `Ctrl+K` to search, `Esc` to clear, or share direct links like `?potion=swiftness`.
- **Day & Sculk Echo Themes + Sound Mute** — Authentic Minecraft lever theme switch and pixel-art audio mute toggle.
- **PWA Offline Support & Vercel Analytics** — Lightweight service worker for offline access and edge caching via `vercel.json`.

## Development

```bash
npm install
npm run dev      # Start Vite dev server on http://localhost:5174
npm test         # Run Vitest suite (brewing/crafting engine + 12-lang i18n checks)
npm run build    # Production build into dist/
```
