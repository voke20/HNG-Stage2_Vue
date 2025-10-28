# HNG Stage - Vue version

This repository is a converted Vue 3 + Vite version of the original HNG Stage2 static site. The legacy static pages were converted into Vue Single File Components and wired up with Vue Router.

Repository: https://github.com/voke20/HNG-Stage2_Vue

Key points
- Vue: 3.x
- Bundler: Vite
- Language: JavaScript (plain)

Quick start (Windows PowerShell)

```powershell
cd "c:\Users\hp\Downloads\HNG_Stage_vue"
npm install
npm run dev
```

Open the dev server (usually): http://localhost:5173/

Build for production

```powershell
npm run build
npm run preview
```

Demo credentials
- Email: demo@ticketflow.com
- Password: demo123

Notes about behavior
- Authentication and users are stored client-side in `localStorage` for this demo. Creating an account on the Sign Up page stores users under the `users` key. Logging in stores a demo session as `ticketapp_session`.
- The dashboard and tickets pages require a session. Visiting them without a session redirects to `/login`.
- Ticket data is also persisted to `localStorage` under the `tickets` key and supports create/edit/delete via the Tickets page.

Routes
- `/` → Home (converted from `index.html`)
- `/login` → Login page
- `/signup` → Sign up page
- `/dashboard` → Dashboard (protected by session check)
- `/tickets` → Tickets (CRUD + modal)
- `/testing` → Small landing/test page

Deployment
- You can deploy this project to Netlify, Vercel, or GitHub Pages. For Netlify/Vercel, just point the service to this repo and set the build command to `npm run build` and publish directory to `dist`.

Notes & next steps
- I kept component styles scoped where appropriate and moved shared rules and the Google font to `src/assets/legacy.css`.
- I removed a nested `.git` that was copied with the legacy files to avoid nested repositories.
- If you'd like, I can:
	- Extract shared `Header`/`Footer` components to DRY up markup.
	- Add a simple CI workflow (GitHub Actions) to run lint/build on push.
	- Add a deploy integration (Netlify/Vercel) with an auto-deploy config.

If anything here needs to be changed (TypeScript, Vue 2, different router structure, or additional features), tell me and I'll update the repo and push the changes.
