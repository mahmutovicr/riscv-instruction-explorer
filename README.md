# RISC-V Instruction Set Explorer

A JavaScript tool that parses, cross-references and visualizes RISC-V instruction set extensions.

## What it does

- **Tier 1** — Parses `instr_dict.json` and groups all instructions by extension tag. Prints a summary table and lists instructions that belong to multiple extensions.
- **Tier 2** — Fetches the official RISC-V ISA manual from GitHub, scans AsciiDoc source files for extension names and cross-references them against the JSON data.
- **Tier 3** — Generates a text-based graph showing which extensions share instructions.

## Prerequisites

- Node.js 18+
- npm

## Installation

```bash
git clone https://github.com/YOUR_USERNAME/riscv-instruction-explorer.git
cd riscv-instruction-explorer
npm install
```

## Usage

```bash
npm start
```

## Run Tests

```bash
npm test
```

## Sample Output

```
╔════════════════════════════════════╗
║   RISC-V INSTRUCTION SET EXPLORER  ║
╚════════════════════════════════════╝

TIER 1 — INSTRUCTION SET PARSING

┌─────────────┬───────────────────┬──────────────────┐
│ Extension   │ Instruction Count │ Example Mnemonic │
├─────────────┼───────────────────┼──────────────────┤
│ rv_i        │ 47                │ ADD              │
│ rv_m        │ 8                 │ MUL              │
│ rv_zba      │ 4                 │ SH1ADD           │
└─────────────┴───────────────────┴──────────────────┘

SUMMARY: 42 matched, 3 in JSON only, 5 in manual only
```

## Design Decisions

- Used GitHub API instead of cloning the ISA manual repo — faster and no local storage needed
- Normalization handles: `rv_zba` → `zba`, `Zba` → `zba`, `RV32I` → `i`
- Graph is text-based adjacency list for terminal compatibility
- All tiers run sequentially from a single `npm start` command