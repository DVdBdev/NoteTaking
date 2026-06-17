# Learning Workspace

## Project Purpose

Learning Workspace is a desktop-first study application foundation built with Tauri, React, TypeScript, and Vite. The current goal is to establish a clean, maintainable shell before introducing product features.

## Current Project Status

PR 1 is focused on platform setup and quality baseline only:

- Desktop shell layout with sidebar and routed pages
- Library empty state, Settings placeholder, and Not Found page
- Linting, formatting, type checking, tests, and CI
- No persistence or product data workflows yet

## Tech Stack

- Tauri 2
- React 19
- TypeScript
- Vite
- Tailwind CSS (base styling)
- React Router
- Vitest + React Testing Library
- ESLint + Prettier
- pnpm

## Required Local Tools

- Node.js 22+
- pnpm 11+
- Rust toolchain (rustup, cargo)
- Tauri Linux system dependencies when developing on Linux

## Installation

1. Clone the repository.
2. Install dependencies:

   pnpm install

## Development Commands

### Browser development

pnpm dev

### Tauri desktop development

pnpm tauri dev

## Testing Commands

- Watch mode:

  pnpm test

- Run once:

  pnpm test:run

## Linting and Formatting Commands

- Lint:

  pnpm lint

- Format files:

  pnpm format

- Format check:

  pnpm format:check

## Type Checking

pnpm typecheck

## Production Build Command

pnpm build

## Folder Structure (Current)

- src: React application source
  - components: shell and shared UI components
  - pages: routed page components
  - test: test setup
- src-tauri: Rust and Tauri desktop runtime code
- .github/workflows: CI workflows

## PR 1 Scope Note

PR 1 includes only the initial application shell and quality/tooling baseline. Product features such as books, notes, flashcards, exams, AI, sync, and data storage are intentionally out of scope for this phase.
