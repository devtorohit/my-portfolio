Rohit — Software Engineering Portfolio

A minimalist web application built with React, Vite, React Router DOM, and custom CSS. Engineered around viewport-locked layouts, custom typography (Nohemi), lightweight CSS/JS motion primitives, and full-stack system architecture.

Overview

I am Rohit, a Full Stack Developer (MERN) pursuing a BCA at Amity University Online (2026–Present), building upon a 1.5-year Full Stack Development diploma. My engineering work focuses on responsive frontend interfaces paired with resilient backend coordination, data integrity, and distributed systems trade-offs.

Architecture & Views

• Home (/): Minimalist navigation header, engineering overview, and an interactive fanned card deck routing to core modules.
• About (/about): Engineering background, technical focus areas, and core stack overview.
• Education (/education): Vertical timeline detailing academic milestones and ongoing backend systems work, featuring an automated spotlight cycle with pause-on-hover state management.
• Projects (/projects): A viewport-locked, pointer-draggable horizontal showcase engineered with zero page overflow:
	• 01 — Category Management Dashboard: Hierarchical administrative interface supporting overview, creation, mutation, and deletion workflows.
	• 02 — AudioM: Interactive audio and vocal web application featuring responsive playback controls and browsing layouts.
• Backend Architecture (/backend/info): Technical deep-dive anchored to the Category Management module—detailing Redis distributed locking for cache-miss stampede prevention across multi-instance deployments, atomic Lua-script lock releases, TTL/retry bounds, and source repository links.
• Core UI Primitives:
	• Preloader (Preloader.jsx): Portal-mounted splash screen cycling through multilingual greetings before transitioning cleanly into the main application tree.
	• Scroll Nudge (ScrollNudge.jsx): Reusable viewport indicator triggered on scroll attempts within single-screen routes.

Tech Stack

• Frontend: React, Vite, React Router DOM, Remix Icon
• Styling & Layout: Custom CSS (clamp(), CSS Grid/Flexbox, @font-face for Nohemi)
• Backend Systems (Category Module): Node.js, MongoDB, Redis (Distributed Locks & Atomic Lua Scripts)

Local Setup

1. Clone the repository and install dependencies:bash
npm install
Use code with caution.
2. Start the local development server:bash
npm run dev
Use code with caution.