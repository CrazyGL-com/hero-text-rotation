<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-text-rotation/banner-full.png" alt="Text Rotation" width="640">
</p>

# @crazygl/hero-text-rotation

A static prefix with a vertical slot-machine rotator behind it — each word slides up, settles, and the next one rises into place.

## Demo
[Text Rotation](https://crazygl.com/hero/text-rotation)

## Install

```bash
npm install @crazygl/hero-text-rotation
```

## Usage

```tsx
import TextRotation from '@crazygl/hero-text-rotation';

export default function Hero() {
  return (
    <TextRotation
      prefix="Built for"
      rotators={"designers.\nfounders.\nstorytellers.\nbuilders."}
      rotatorColor="#5b8def"
    />
  );
}
```

## Customise

- **Content** — `prefix`, `rotators` (one word per line), `suffix`.
- **Timing** — `holdDuration` (ms a word stays), `transitionDuration` (ms of the flip).
- **Typography** — `textColor`, `rotatorColor`, `fontSize`, `headingFontFamily`, `headingFontWeight`.
- **Backdrop** — `transparentBackground`, `bgColor`.

## Best for

- SaaS / product landing headlines with multiple audiences or value props.
- Agency and portfolio intros.
- Any "Built for X / Y / Z" rotating tagline.



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
