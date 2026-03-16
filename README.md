# Digital Clock

A modern and responsive digital clock built with React, TypeScript, and Vite.  
It features real-time time updates, full date display, smooth transitions, and a light/dark theme toggle.

## Features

- Real-time digital clock (updates every second)
- 12-hour format with AM/PM indicator
- Full formatted date display
- Light and dark theme toggle
- Glassmorphism-inspired visual card layout
- Responsive UI for desktop and mobile

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS (via CDN)

## Project Structure

```text
Digital_Clock/
|- components/
|  |- Clock.tsx
|  |- ThemeToggle.tsx
|- App.tsx
|- index.tsx
|- index.html
|- types.ts
|- package.json
|- vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Installation

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

App runs at: `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm run preview` - Preview production build locally

## Notes

- The project currently includes environment variable wiring in `vite.config.ts` for `GEMINI_API_KEY`, but this clock app does not require an API key to run.

## License

This project is open source and available under the MIT License.
