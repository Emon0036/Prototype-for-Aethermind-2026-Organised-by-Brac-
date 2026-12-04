# EcoSim AI — Simulate Society. Understand the Economy.

Prototype for Aethermind 2026, organised by BRAC.

Nagar is a frontend-only interactive concept for exploring how economic events could affect fictional households in a virtual city. This polished prototype uses a miniature city, scripted scenario playback, example citizen profiles, and authored economic insights to make complex ideas easier to explore.

## The problem

Traditional economic statistics can describe broad trends while obscuring how the same change may affect households with different incomes, jobs, and financial buffers.

## Proposed solution

Nagar presents an explorable virtual society where a visitor can select a predefined economic event, view a static illustrative snapshot, inspect fictional citizen examples, and compare scenarios.

## Prototype features

- Cinematic landing page with product story, use cases, and future capability roadmap.
- Interactive city map with selectable locations, zoom, visualization layers, and decorative citizen and vehicle animations.
- Six predefined scenario fixtures, each with mild, moderate, and severe snapshots.
- Scripted six-stage event playback with play, pause, restart, step navigation, and playback speed.
- Six fictional citizen profiles with example financial details and scenario comparison drawer.
- Static analytics visualizations and side-by-side scenario comparison.
- Guided walkthrough, responsive layouts, keyboard-accessible controls, and reduced-motion support.
- Persistent labels explaining that all figures and insights are illustrative examples.

## Local development

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

## Production build and preview

```bash
npm run build
git fetch origin
git switch master
git merge origin/main --allow-unrelated-histories
# Resolve conflicts, then:
git add .
git commit
git push origin HEAD:main
```

The static production output is written to `dist`.

## Vercel deployment

Import the repository into Vercel and use:

- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm install`

No environment variables or server-side rewrite rules are required. The prototype uses client-side view state rather than URL routes.

## Planned future capabilities

The interface presents Agent-Based Simulation, A* Search, Constraint Satisfaction, Logistic Regression, and Explainable Economic Intelligence as planned ideas only. None of these algorithms or models is implemented.

## Hackathon compliance

This repository contains a frontend-only interactive UI prototype of Nagar. All citizens, economic scenarios, financial indicators, charts, animations, and insights are fictional, predefined demonstration content. No backend, database, external integration, trained AI model, pathfinding algorithm, constraint solver, or functional economic simulation engine is implemented in this repository. Core system development is planned for the official hackathon development period.

All figures are fictional examples and must not be interpreted as actual Bangladesh economic statistics or validated predictions. Interactions switch among static snapshots and control presentation; they do not calculate economic consequences.

## AI tool used

GitHub Copilot was used as an AI coding assistant during development. The prototype itself does not use an AI model.
