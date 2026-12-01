# Shri Devi Shilpakala – Website

React + Vite website. Owner: P Ganesh · Mob: 9980898260
Sri Devi Kripa, Surekha Nagara, Jodukatte, Karkala – 574107

## Run on your computer
Install Node.js 18+ from nodejs.org, then in this folder:

    npm install
    npm run dev        # opens http://localhost:5173

## Build for hosting
    npm run build

This creates a `dist/` folder. Upload the **contents of `dist/`** to your host.
The site uses #hash links (#home, #about, #gallery, #contact), so no server redirect rules are needed.

## Where to host
- **Netlify / Cloudflare Pages / Vercel:** import the project (build command `npm run build`, output `dist`) or drag-drop the `dist` folder (Netlify Drop).
- **cPanel / GoDaddy / Hostinger:** upload the contents of `dist/` into `public_html/` using File Manager.

## No Node? Use the static copy
`static-site/index.html` is a ready single file with all photos built in. Upload it to `public_html/` as `index.html`. (It loads React from a CDN, so visitors need internet, which is normal.)

## Edit content
- Text, phone, address: `src/App.jsx` (top: PHONE, WA, ADDR)
- Photos: `src/assets/` (keep the same file names, or update the imports and the GAL list in App.jsx)
- Colours and fonts: `src/index.css` (variables at the top)
