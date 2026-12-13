import { build } from "esbuild";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const out = await build({
  entryPoints: ["preview/main.tsx"], bundle: true, minify: true, write: false, format: "iife", jsx: "automatic", charset: "utf8",
  define: { "process.env.NODE_ENV": '"production"' }, logLevel: "error", tsconfig: "tsconfig.json",
  alias: { "next/link": "./preview/router.tsx", "next/navigation": "./preview/router.tsx" },
});
const fonts = await build({
  stdin: { contents: '@import "@fontsource-variable/dm-sans"; @import "@fontsource-variable/manrope";', resolveDir: ".", loader: "css" },
  bundle: true, write: false, minify: true, loader: { ".woff2": "dataurl" },
});
const css = await postcss([tailwind()]).process(readFileSync("app/globals.css", "utf8"), { from: path.resolve("app/globals.css") });
const js = out.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
writeFileSync(process.argv[2], `<title>Business Hub preview</title>
<meta name="claude:search" content="Clickable prototype of a business management SaaS for Nigerian small businesses: marketing site, sign-up, dashboard, website builder, graphics studio, inbox, customers, analytics, billing and admin. All data is demonstration data.">
<style>${fonts.outputFiles[0].text}\n${css.css}</style>
<div id="root"></div>
<script>${js}</script>
`);
