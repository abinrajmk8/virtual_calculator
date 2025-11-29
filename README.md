# Scientific Calculator

A responsive, accessible, scientific calculator built with Vite, React, and Tailwind CSS.

## Features

- **Scientific Functions**: Trigonometry (sin, cos, tan), logarithms (ln, log), roots (sqrt), powers (^), factorial (!), constants (π, e).
- **Angle Modes**: Toggle between Degrees (DEG) and Radians (RAD).
- **History**: Keeps track of last 50 calculations. View, delete, clear, or export as CSV.
- **Memory**: Standard memory functions (MS, MR, MC, M+).
- **Graphing (Beta)**: Placeholder for graphing functionality using Plotly.
- **Theme**: Light and Dark mode support.
- **Keyboard Support**: Full keyboard support for numbers, operators, and shortcuts.
- **Responsive**: Mobile-first design.

## Tech Stack

- **Framework**: React + Vite
- **Styling**: Tailwind CSS
- **Math Engine**: math.js
- **Testing**: Vitest + React Testing Library
- **Linting**: ESLint + Prettier

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/scientific-calculator.git
   cd scientific-calculator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

5. Run tests:
   ```bash
   npm test
   ```

## Keyboard Shortcuts

- **Numbers**: 0-9
- **Operators**: +, -, *, /, ^
- **Enter**: Evaluate
- **Backspace**: Delete last character
- **Esc**: Clear (C)
- **Shift + Esc**: All Clear (AC)
- **m**: Memory Store (MS)
- **r**: Memory Recall (MR)

## Deployment

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` to deploy.
3. Follow the prompts.

### GitHub Pages

1. Update `vite.config.js` with `base: '/repo-name/'`.
2. Run `npm run build`.
3. Deploy the `dist` folder.

## Demo

[Live Demo](https://<your-app>.vercel.app)
