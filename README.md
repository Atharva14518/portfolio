# Atharv Bacchewar

A frontend-only portfolio built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion.

## Run locally

Use Node.js 22 or newer. Run `npm ci`, then `npm run dev`. Open http://localhost:3000. Use `npm run build` to export the production site into `out/`. Preview it with `python3 -m http.server 8080 --directory out`.

## Customize

Edit `src/content.ts` for the profile, skills, experience, projects, publications and contact links. The résumé download serves `public/resume.pdf`. Crease Clock and Pass Map launch from the desktop or Start menu.

## Navigation

The firmware screen checks the renderer, preview image and fonts, then displays **Start session**. Starting enables synthesized fan ambience and mechanical input sounds. Use **Sound** to mute or restore them. Opening `/console/` directly starts the same sequence.

Drag to orbit, scroll or pinch to zoom, and right-drag or use two fingers to pan around the workstation. The camera controls yield to the desktop when the CRT is focused. The Showcase window opens at startup with links to the sections.

Select **Approach workstation** or click the opening scene to move to the desk. Click the CRT or **Use the computer** to operate its desktop. **Back to desk** pulls the camera out and keeps open windows in place. Double-click an icon with a mouse or tap it on a phone. Drag a window by its title bar and restore minimized windows from the taskbar.

Choose **Text portfolio** for a direct reading view. **Shut down** resets the session and returns to the wide shot. Three.js renders the original geometry in `components/workstation/model.ts`. The live desktop at `/console/` occupies the monitor surface. Devices without WebGL get static views and the same desktop. Reduced-motion mode switches camera positions immediately.
