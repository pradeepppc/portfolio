# Pradeep Pallikila — AI Systems, LLM Inference & Robotics Portfolio

Rebuilt from legacy Gatsby 2 into a high-performance **Vite + React 19 + TypeScript + Tailwind CSS v4 + Motion + HTML5 Canvas** interactive engineering portfolio.

## Highlights
- **Interactive AI & Robotics Labs**:
  1. **Gemma 4 E2B Single-Pass VLA (21.3 Hz)** — Real-time analytical inverse kinematics robotic arm simulator with Pick & Place, Stacking, and manual workspace teleop.
  2. **Prefix-Aware Distributed LLM Inference Router** — Live Radix-Tree KV-cache affinity simulator vs. Round-Robin baseline with streaming request packets and telemetry.
  3. **Google Symphony HITL Agent Orchestrator** — Interactive deterministic workflow DAG with RAG grounding and live Human-in-the-Loop approval gates.
- **Command Palette (`⌘K`) & Interactive CLI** — Navigate sections, launch labs, or run terminal commands (`whoami`, `experience`, `projects`, `papers`, `contact`).
- **Automated GitHub Pages Deployment** — Builds and deploys `dist/` via `.github/workflows/deploy.yml`.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```
