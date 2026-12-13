import { copyFileSync } from "node:fs";

// GitHub Pages has no SPA rewrite. Serving the app from 404.html
// keeps client-side routes working on refresh and deep links.
copyFileSync("dist/index.html", "dist/404.html");
