# WHAT IF?

An interactive playground of first-person simulations and sandboxes. Built with React, Vite, Tailwind CSS, and Framer Motion.

## Experiences

- **The Concert**: perform at an arena. Pick a role and venue, go backstage, play the set, then the encore.
- **The Anchor**: host a live TV broadcast with a teleprompter and camera switching.
- **The Final Over**: bat the last over of a cricket World Cup final.
- **The Final Kick**: sudden-death penalty shootout in a football World Cup final.
- **Digital Chaos**: generative art and particle physics sandbox.
- **What If Earth?**: change gravity, moons, and other planetary constants.

Sound effects are generated procedurally in `src/sound/audioEngine.js`, so there are no audio files.

## Stack

React, Vite, Tailwind CSS, Framer Motion, React Router, Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Structure

```
src/
  App.jsx          routes
  pages/           HomePage and one folder per experience
  components/      Navbar, Footer, AboutModal, HeroInteractiveElement
  sound/           audioEngine.js
```