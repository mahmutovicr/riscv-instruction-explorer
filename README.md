# RISC-V Instruction Set Explorer

## About

A JavaScript tool that parses, cross-references and visualizes RISC-V instruction set extensions

## Features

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
TIER 1 — INSTRUCTION SET PARSING
┌─────────────────┬───────────────────┬──────────────────┐
│ Extension       │ Instruction Count │ Example Mnemonic │
├─────────────────┼───────────────────┼──────────────────┤
│ rv_i            │ 37                │ ADD              │
│ rv_m            │ 8                 │ DIV              │
│ rv_zba          │ 3                 │ SH1ADD           │
│ rv_v            │ 627               │ VAADD_VV         │
└─────────────────┴───────────────────┴──────────────────┘
Total extensions: 114  |  Total instructions: 1,188
Multi-extension instructions: 73

TIER 2 — CROSS-REFERENCE ISA MANUAL
✓ Matched: 16    ✗ JSON only: 69    ✗ Manual only: 12
SUMMARY: 16 matched, 69 in JSON only, 12 in manual only

TIER 3 — EXTENSION SHARING GRAPH
rv_zk
  └─ rv_zbb (via ANDN)
  └─ rv_zkn (via ANDN)
  └─ rv_zknh (via SHA256SIG0)
Graph has 32 nodes and 277 edges.

✓ Program completed successfully!
```

## Design Decisions

- Used GitHub API instead of cloning the ISA manual repo — faster and no local storage needed
- Normalization handles: `rv_zba` → `zba`, `Zba` → `zba`, `RV32I` → `i`
- Graph is text-based adjacency list for terminal compatibility
- All tiers run sequentially from a single `npm start` command
