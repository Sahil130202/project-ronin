# PROJECT RONIN

**Live Portfolio:** [https://project-ronin.pages.dev](https://project-ronin.pages.dev)

An interactive, cinematic portfolio built for an Applied AI & Systems Engineer. 

Designed to be a high-conversion experience for recruiters and founders, Project Ronin abandons traditional scrolling in favor of a narrative journey through a 3D WebGL environment.

## Tech Stack
* **Framework:** Next.js 16 (App Router)
* **3D Engine:** Three.js / React Three Fiber
* **Styling:** Tailwind CSS v4
* **Animation:** GSAP (ScrollTrigger)
* **State Management:** Zustand
* **Deployment:** Cloudflare Pages (Static HTML Export)

## Architecture
The application is built on a decoupled architecture:
1. **The WebGL Layer:** A highly optimized procedural 3D environment running in the background.
2. **The DOM Layer:** A glassmorphic HTML/React UI overlay that handles content and accessibility.
3. **The Bridge:** GSAP ScrollTrigger reads the user's scroll position on the DOM layer and updates a global Zustand store. The WebGL camera reads this store in real-time, dynamically flying through the 3D environment to match the exact narrative beat of the HTML content.

## Local Development
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
