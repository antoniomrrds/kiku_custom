import { join } from "node:path";

const TOOLS_DIR = import.meta.dirname;
const ROOT = join(TOOLS_DIR, "..");

const p = (path: string) => join(ROOT, path);

/**
 * Common paths used in the note package.
 * Keys starting with "@" represent the package root.
 * Directories end with "/", files do not.
 */
// oxfmt-ignore
export const paths = {
  "@/": `${ROOT}/`,
  "@/.env": p(".env"),
  "@/package.json": p("package.json"),

  "@/src/": p("src/"),
  "@/plugins/": p("plugins/"),
  "@/dist/": p("dist/"),
  "@/preprocess/": p("preprocess/"),
  "@/script/": p("script/"),
  "@/tools/": p("tools/"),
  "@/.anki-build/": p(".anki-build/"),

  "@/src/index.tsx": p("src/index.tsx"),

  "@/template/": p("template/"),
  "@/template/front.html": p("template/front.html"),
  "@/template/back.html": p("template/back.html"),
  "@/template/error.html": p("template/error.html"),
  "@/template/style.css": p("template/style.css"),
  "@/template/_kiku_plugin.js": p("template/_kiku_plugin.js"),
  "@/template/_kiku_plugin.css": p("template/_kiku_plugin.css"),

  "@/dist/_kiku.js": p("dist/_kiku.js"),
  "@/dist/_kiku_lazy.js": p("dist/_kiku_lazy.js"),
  "@/dist/_kiku_libs.js": p("dist/_kiku_libs.js"),
  "@/dist/_kiku_shared.js": p("dist/_kiku_shared.js"),
  "@/dist/_kiku.css": p("dist/_kiku.css"),

  "@/.anki-build/_kiku_front.html": p(".anki-build/_kiku_front.html"),
  "@/.anki-build/_kiku_back.html": p(".anki-build/_kiku_back.html"),
  "@/.anki-build/_kiku_style.css": p(".anki-build/_kiku_style.css"),
  "@/.anki-build/_kiku.css": p(".anki-build/_kiku.css"),
  "@/.anki-build/_kiku_plugin.js": p(".anki-build/_kiku_plugin.js"),
  "@/.anki-build/_kiku_plugin.css": p(".anki-build/_kiku_plugin.css"),

  "@/.anki-build/_kiku.js": p(".anki-build/_kiku.js"),
  "@/.anki-build/_kiku_lazy.js": p(".anki-build/_kiku_lazy.js"),
  "@/.anki-build/_kiku_libs.js": p(".anki-build/_kiku_libs.js"),
  "@/.anki-build/_kiku_shared.js": p(".anki-build/_kiku_shared.js"),

  "@/.collection.media/": p(".collection.media/"),

  "@/.dicts/": p(".dicts/"),
  "@/.release/": p(".release/"),
} as const;
