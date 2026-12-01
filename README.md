# Namrata — Signature IT Portfolio

A visually distinctive, responsive **IT Support / Networking portfolio**, powered by a real **React + Vite frontend** and **Node.js + Express + MongoDB-capable backend**. V6 uses a bright blush, lilac, buttercream and sage design with an unfiltered original portrait. The Interactive Studio and Additional Learning section have been removed. IT Infrastructure appears once in the study timeline; internships are shown separately. No quiz appears on the public portfolio. The supplied resume PDF is kept unchanged. The internship dates on the website use the previously clarified Jan–May and Jan–Jul 2026 dates; the supplied PDF uses older dates.

## What is included

- **Frontend (React JSX)**: editorial landing page, portrait hero, skills, practical labs, timeline, portfolio case-study overlays, responsive layouts, download-resume CTA and contact form.
- **Backend (Express/MVC)**: controllers, models, routes, admin middleware, mail service and storage service.
- **Private admin**: password-only login, page views, approximate unique visitors, link clicks, historical demo events (if present), 14-day chart, messages, delete messages, CSV export and test-email button.
- **Your assets**: user's supplied portrait in `client/public/namrata-portrait.jpg` and uploaded CV in `client/public/Namrata_Chougule_Resume.pdf`.
- **Storage**: MongoDB if configured/running, else *local JSON fallback* for development (set by `DATA_MODE=auto`).

> React projects require a small `client/index.html` mount file. **All website sections, components and behavior are in `client/src/*.jsx`, not in the HTML file.**

## Start on Windows / VS Code

Open **two terminals**, from the main extracted project folder.

**Terminal A: backend**

```powershell
cd server
copy .env.example .env
notepad .env
npm install
npm run dev
```

The `.env` file is private and NOT included in the ZIP. Change `ADMIN_PASSWORD` and `ADMIN_TOKEN` to your own private values before logging in. Example values are intentionally not functional. Do **not** reuse credentials previously shared in a chat.

**Terminal B: frontend**

```powershell
cd client
npm install
npm run dev
```

- Website: `http://localhost:5173`
- Admin login: `http://localhost:5173/admin`
- Backend health: `http://localhost:5000/api/health`

No `client/.env` is required for local use. Vite proxies `/api` to port 5000 automatically.

## Admin login

Enter the **`ADMIN_PASSWORD`** set in `server/.env`. **There is no admin email / username.** Security throttling temporarily blocks repeated incorrect attempts. Admin session is kept only in browser session storage, and all admin API endpoints require a signed session token.

Generate a secure random `ADMIN_TOKEN` (run in your terminal):

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the output into `ADMIN_TOKEN=`. Keep it private. Do not commit `.env` to GitHub.

## MongoDB (local)

For local MongoDB Server, use:

```env
DATA_MODE=auto
MONGODB_URI=mongodb://127.0.0.1:27017/namrata_signature_portfolio
```

MongoDB **Compass alone is not the database service**: MongoDB Server (or a reachable MongoDB Atlas cluster) must be running. If no server is available, `DATA_MODE=auto` uses `server/data/portfolio-data.json`, shows the fallback status in Admin, and still saves local test visitor events and contact messages. For real hosting, use MongoDB and `DATA_MODE=mongo`; local JSON does not survive some cloud hosting restarts.

## Gmail notifications

The contact form always attempts to save a message first. Gmail notification is optional.

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=youraddress@gmail.com
SMTP_PASS=YOUR_NEW_16_CHARACTER_APP_PASSWORD
CONTACT_TO=youraddress@gmail.com
```

`SMTP_PASS` must be your Google **App Password**, *not* your normal Gmail password. Enable 2-Step Verification and generate a new App Password. Write the 16 characters with **no spaces**. Do not share credentials or upload `.env` publicly. **Revoke any App Password previously shared online.** Check email delivery via Admin → *Send test email*. A saved message can still show email failed until SMTP is fixed.

The *direct email button* opens a visitor's default email client using `mailto:`, while the *contact form* uses the backend mail service.

## Visitors / analytics

- A view is logged when the public portfolio loads. A browser-level visitor ID saved in local storage is hashed server-side; **unique visitors are approximate distinct browsers, not verified people**.
- Buttons and interactive demos log events; **counts are not guaranteed to represent completed email sends or completed file transfers**.
- Analytics is accessible through the private admin route. Health route shows configuration status but no secrets.

## Customization

- Edit name, links, profile text: `client/src/data/content.js`
- Edit site sections: `client/src/pages/Home.jsx`
- Edit admin: `client/src/pages/Admin.jsx`
- Edit style: `client/src/styles.css`
- Backend routes: `server/src/routes/*`
- Controllers: `server/src/controllers/*`
- MongoDB models: `server/src/models/*`
- Change resume: replace the PDF in `client/public/`
- Change photo: replace `client/public/namrata-portrait.jpg`

## Deployment notes

For production, use HTTPS, configured `CLIENT_URL`, a persistent MongoDB instance, unique secrets and SMTP credentials stored in hosting environment variables. Change `VITE_API_URL` to your backend base URL only when the frontend and backend are deployed separately, and enable suitable CORS configuration. Deploy the frontend build from `client/dist` and backend from `server/` with `npm start`.

## Checks performed

Backend JavaScript syntax check and React JSX parser check, and ZIP integrity check. A complete frontend build / live MongoDB / SMTP integration test could not be performed here because the npm package registry was not reachable. All required source files and setup instructions are included.
