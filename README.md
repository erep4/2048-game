2048 Game + Music Player 🎮🎵

A modern, responsive web version of the classic 2048 game, featuring an integrated audio player and full gamepad support. Built with Vanilla JS, ES Modules, and SASS.

🔴 Live Demo | 🐛 Report Bug | ✨ Request Feature

https://ibb.co/0pLfdYqs screenshot 

https://erep4.github.io/2048-game/ game on githubPages

📖 About The Project

This project goes beyond the standard 2048 clone. It was built to practice clean architecture, modern CSS preprocessing, and API integrations.

Key Features:

    Classic 2048 Logic: Fully playable with win/lose states, score tracking, and smooth animations.

    Gamepad Support: Play using a controller (D-Pad and Left Stick) via the Gamepad API.

    Integrated Music Player: Listen to music while playing, with a custom playlist, volume control, and seek bar.

    Responsive Design: Works seamlessly on desktop, tablet, and mobile screens.

    Accessibility: Includes :focus-visible rings, aria-live regions for screen readers, and respects prefers-reduced-motion.

🛠️ Tech Stack

    HTML5: Semantic markup, ARIA attributes.

    CSS3 / SASS: 7-1 architecture, CSS variables, @each loops for tile generation, mixins for responsiveness.

    JavaScript (ES6+): Modular architecture (ES Modules), Gamepad API, HTML5 Audio API.

    Tooling: NPM, Dart Sass, GitHub Actions (CI/CD).

📂 Project Structure

The code is organized for maintainability and scalability:
text

├── .github/workflows/   # CI/CD for GitHub Pages deployment
├── src/
│   ├── scss/            # SASS 7-1 structure
│   │   ├── abstract/    # Variables, mixins, functions
│   │   ├── base/        # Reset, typography
│   │   ├── components/  # UI components (buttons, grid, player)
│   │   ├── layout/      # Containers
│   │   └── main.scss    # Entry point
│   └── js/
│       ├── game/        # Board logic, moves, state, controls
│       ├── player/      # Audio player and playlist logic
│       └── main.js      # App entry point
├── index.html
├── package.json
└── README.md

🚀 Getting Started

To get a local copy up and running, follow these simple steps.
Prerequisites

    Node.js (for building SASS)

Installation

    Clone the repo:
    bash

    git clone https://github.com/erep4/2048-game.git

    Install NPM packages:
    bash

    npm install

    Compile SASS to CSS (or use npm run sass for watch mode):
    bash

    npm run sass:build

    Open index.html in your browser. (Or use VS Code Live Server).

💡 What I Learned

    SASS Architecture: Migrated a flat CSS file into a modular 7-1 structure. Used @each to generate 11 tile colors from a single map, reducing code duplication.

    ES Modules: Refactored a monolithic app.js into clean, testable modules (separating game logic, state, and DOM manipulation).

    Gamepad API: Learned how to poll controller inputs using requestAnimationFrame and handle button state changes (only triggering on pressed state, not continuously).

    CI/CD: Set up GitHub Actions to automatically compile SASS and deploy the static site to GitHub Pages on every push to main.

🔮 Future Improvements

    □

    Add touch/swipe support for mobile devices.
    □

    Implement an "Undo" feature.
    □

    Add unit tests for the pure game logic functions (using Vitest).
    □

    Migrate the UI to React or Svelte for comparison.

📄 License

Distributed under the MIT License. See LICENSE for more information.
📫 Contact

Oleg Ponomarjov - www.linkedin.com/in/oleg-p-98643939b

Project Link: https://github.com/erep4/2048-game