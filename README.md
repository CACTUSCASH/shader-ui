# shader-ui

Drop-in WebGL background components for React. Every one is a single JSX tag. Zero dependencies. Runs on WebGL 1 & 2. MIT.

```bash
npm install shader-ui
```

## Components

| Component            | Vibe                                    |
|----------------------|-----------------------------------------|
| `<NebulaBackground/>` | Slow fractal noise, deep colour wash    |
| `<AuroraBackground/>` | Vertical light bands, three-colour mix  |
| `<FlowField/>`        | Vector-field driven noise, warm/cool    |
| `<LiquidMetal/>`      | Volumetric noise with metallic hits     |

## Usage

```tsx
import { AuroraBackground } from "shader-ui";

export default function Page() {
  return (
    <>
      <AuroraBackground colorA="#22C55E" colorB="#3B82F6" colorC="#A855F7" speed={1} />
      <main style={{ position: "relative", zIndex: 1 }}>
        <h1>Your hero copy goes here</h1>
      </main>
    </>
  );
}
```

Every component is `position: fixed`, `inset: 0`, `z-index: -1` by default — sit above with normal DOM. Each accepts `className` and `style` overrides.

## Design notes

- **No dependencies.** Uses browser WebGL directly, no three.js or R3F.
- **DPR clamped to 2** to prevent Retina fry.
- **Single fullscreen triangle** for the geometry — cheapest possible fill.
- **Every component ships one shader file + one wrapper**. Fork the shader, ship your own variant in an hour.

## Author

Sa'ood Williams — [github.com/CACTUSCASH](https://github.com/CACTUSCASH) · full-stack + WebGL · available for contract.

## Licence

MIT.
