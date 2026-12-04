# Andrew Liu’s desk

This portfolio opens at a seated, first-person view of Andrew’s desk, with Andrew’s introduction and interests on the monitor. The sidebar opens Projects, Skills, Contact, and More. Music, Sports, and Games open from cards on Home and More. Inside those three pages, the sidebar has a direct tab for each one. The instant camera and paper résumé open from the desk. In portrait and compact landscape layouts, the portfolio apps open from the iPhone. Each app supports keyboard navigation, and closing it returns focus to its launcher.

## Run

Use `npm ci` followed by `npm run dev`. The development server defaults to http://localhost:3000. Use `npm run build` and `npm start` to run the production version.

## Edit the desk in Blender

Open `blender/first-person-desk.blend` in Blender 5.3. The packed scene includes a left hand resting on the keyboard, a separate right-hand mouse rig, and the lights and materials for the walnut desk, woven mat, ceramic mug and keyboard. The 3344 × 1882 Cycles render uses the original 1672 × 941 camera framing.

The desktop scene uses a single Cycles room render. Moving the pointer or dragging a finger animates the WebGL hand and mouse rig and its contact shadow. With a mouse or trackpad, the view also pans slightly toward the cursor. Reduced motion disables the pan and uses a still image for the hand and mouse. An image fallback is available when WebGL is unavailable. The phone scene uses `phone-room.webp` and a transparent `phone-grip.webp` from the same asset directory. The WebGL rig loads only in the desktop layout.

To rebuild the original procedural scene and web assets from the project root:

```powershell
node blender/prepare_plate.mjs
& "$env:ProgramFiles/Blender Foundation/Blender 5.3/blender.exe" --background --python-exit-code 1 --python blender/build_first_person.py
node blender/export_web.mjs
```

This regenerates the .blend file. Save manual modeling changes in a separate copy before rebuilding. Both hand poses and the mouse use the original grip meshes and painted finishes in `blender/mouse_rig.py`. The keyboard is in `blender/keyboard.py`. The web assets are in `public/scene/first-person`.

Run `node blender/desktop_wallpaper.mjs` to regenerate the iPhone launcher wallpaper and `node blender/desktop_sprites.mjs` to regenerate the illustrated app icons. The monitor backdrop is styled in `src/components/monitor.css`.

## Edit portfolio content

`src/data/content.ts` stores project details, photos, skills and contact links. Replace `public/Andrew-Liu-Resume.pdf` and its preview together. `src/components/MonitorDesktop.tsx` implements the computer apps, and `src/components/DeskViewport.tsx` positions the interactive objects in the scene.

The Technical Skills badges use published logos stored in `public/images/skills`. Sources include [Devicon v2.16.0](https://github.com/devicons/devicon/tree/v2.16.0), [Celery’s documentation](https://docs.celeryq.dev/en/stable/), [LangChain’s documentation assets](https://github.com/langchain-ai/docs/tree/main/src/images/brand), and [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:WebSocket_colored_logo.svg). The [Lua logo](https://www.lua.org/images/) was designed by Alexandre Nakonechnyj.
