import { defineConfig } from "tinacms";
const branch = process.env.NEXT_PUBLIC_TINA_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || "main";
const s = (name: string, label: string, area = false): any => ({ type: "string", name, label, ...(area ? { ui: { component: "textarea" } } : {}) });
const img = (name: string, label: string): any => ({ type: "image", name, label });
const strList = (name: string, label: string): any => ({ type: "string", name, label, list: true });
const obj = (name: string, label: string, fields: any[], list = false, titleKey?: string): any => ({
  type: "object", name, label, list, fields,
  ...(titleKey ? { ui: { itemProps: (i: any) => ({ label: i?.[titleKey] || label }) } } : {}),
});
const color = (name: string, label: string): any => ({ type: "string", name, label, ui: { component: "color", colorFormat: "hex", widget: "sketch" } });
const pick = (name: string, label: string, options: string[]): any => ({ type: "string", name, label, options });
const numf = (name: string, label: string): any => ({ type: "number", name, label });
const flag = (name: string, label: string): any => ({ type: "boolean", name, label });
const single = (name: string, label: string, fields: any[]): any => ({
  name, label, path: "content", format: "json", match: { include: name },
  ui: { allowedActions: { create: false, delete: false } }, fields,
});
export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: { outputFolder: "admin", publicFolder: "public" },
  media: { tina: { mediaRoot: "uploads", publicFolder: "public" } },
  schema: {
    collections: [
      single("site", "Site text", [
        s("title", "Browser tab title"), s("announcement", "Top announcement bar"),
        s("brand", "Studio name (logo text)"), s("footer", "Footer text"),
        obj("theme", "Look and feel (colors, fonts, images)", [
          color("background", "Page background color"), color("peach", "Soft accent (top bar, footer, hover)"),
          color("sage", "Band color (middle section)"), color("mustard", "Highlight (buttons, active menu)"),
          color("teal", "Headings and links"), color("ink", "Body text color"),
          color("card", "Cards and menu bar"), color("onmustard", "Text on highlight buttons"),
          pick("headingFont", "Heading font", ["Chicle", "Lobster", "Pacifico", "Playfair Display", "Fredoka", "Abril Fatface", "Shrikhand", "Baloo 2", "Caveat", "Dancing Script"]),
          pick("bodyFont", "Body font", ["Poppins", "Montserrat", "Quicksand", "Nunito", "DM Sans", "Lora", "Inter"]),
          numf("bodySize", "Body text size in px (12 to 24, normal is 16)"),
          numf("headingScale", "Heading size (0.6 to 1.6, normal is 1, 1.2 is 20% bigger)"),
          img("logo", "Logo (replaces the studio name in the menu)"), numf("logoHeight", "Logo height in px"),
          img("flower", "Flower image (replaces the daisy shapes)"), img("bgImage", "Background image"),
          flag("showShapes", "Show the colored blobs at the top of pages"),
          flag("followDark", "Use dark colors when the visitor's device is in dark mode"),
        ]),
        obj("about", "About page", [
          s("greeting", "Small greeting"), s("headline", "Big headline", true), s("intro", "Intro sentence", true),
          s("heroButton", "Hero button text"), img("photo", "Main photo"),
          s("storyLabel", "Small label above story"), s("storyTitle", "Story title"),
          s("story", "Story (leave a blank line between paragraphs)", true),
          s("resumeUrl", "Resume link (paste a URL, leave empty to hide)"),
          s("knownTitle", "Known for: title"), strList("known", "Known for: items"), s("knownText", "Known for: extra line", true),
          s("workTitle", "Work together: title"), s("workText", "Work together: text", true),
          s("workButton", "Work together: button text"), img("photo2", "Second photo"),
        ]),
        obj("contact", "Contact page", [
          s("greeting", "Small greeting"), s("headline", "Big headline"), s("intro", "Intro", true),
          s("email", "Email where messages go"), s("instagram", "Instagram link"), s("tiktok", "TikTok link"), s("youtube", "YouTube link"),
        ]),
      ]),
      single("portfolio", "Portfolio", [
        s("greeting", "Small label"), s("headline", "Big headline"), s("intro", "Intro", true),
        obj("categories", "Categories", [
          s("name", "Tab name"), s("intro", "Category intro", true),
          { type: "string", name: "layout", label: "Image shape", options: ["tall", "square", "wide"] },
          obj("items", "Projects", [s("title", "Project name"), s("description", "Short description"), img("image", "Image or thumbnail"), s("link", "Link (optional)")], true, "title"),
        ], true, "name"),
      ]),
    ],
  },
});
