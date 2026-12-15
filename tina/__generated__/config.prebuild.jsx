// tina/config.ts
import { defineConfig } from "tinacms";
var branch = process.env.NEXT_PUBLIC_TINA_BRANCH || process.env.VERCEL_GIT_COMMIT_REF || process.env.HEAD || "main";
var s = (name, label, area = false) => ({ type: "string", name, label, ...area ? { ui: { component: "textarea" } } : {} });
var img = (name, label) => ({ type: "image", name, label });
var strList = (name, label) => ({ type: "string", name, label, list: true });
var obj = (name, label, fields, list = false, titleKey) => ({
  type: "object",
  name,
  label,
  list,
  fields,
  ...titleKey ? { ui: { itemProps: (i) => ({ label: i?.[titleKey] || label }) } } : {}
});
var single = (name, label, fields) => ({
  name,
  label,
  path: "content",
  format: "json",
  match: { include: name },
  ui: { allowedActions: { create: false, delete: false } },
  fields
});
var config_default = defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: { outputFolder: "admin", publicFolder: "public" },
  media: { tina: { mediaRoot: "uploads", publicFolder: "public" } },
  schema: {
    collections: [
      single("site", "Site text", [
        s("title", "Browser tab title"),
        s("announcement", "Top announcement bar"),
        s("brand", "Studio name (logo text)"),
        s("footer", "Footer text"),
        obj("about", "About page", [
          s("greeting", "Small greeting"),
          s("headline", "Big headline", true),
          s("intro", "Intro sentence", true),
          s("heroButton", "Hero button text"),
          img("photo", "Main photo"),
          s("storyLabel", "Small label above story"),
          s("storyTitle", "Story title"),
          s("story", "Story (leave a blank line between paragraphs)", true),
          s("resumeUrl", "Resume link (paste a URL, leave empty to hide)"),
          s("knownTitle", "Known for: title"),
          strList("known", "Known for: items"),
          s("knownText", "Known for: extra line", true),
          s("workTitle", "Work together: title"),
          s("workText", "Work together: text", true),
          s("workButton", "Work together: button text"),
          img("photo2", "Second photo")
        ]),
        obj("contact", "Contact page", [
          s("greeting", "Small greeting"),
          s("headline", "Big headline"),
          s("intro", "Intro", true),
          s("email", "Email where messages go"),
          s("instagram", "Instagram link"),
          s("tiktok", "TikTok link"),
          s("youtube", "YouTube link")
        ])
      ]),
      single("portfolio", "Portfolio", [
        s("greeting", "Small label"),
        s("headline", "Big headline"),
        s("intro", "Intro", true),
        obj("categories", "Categories", [
          s("name", "Tab name"),
          s("intro", "Category intro", true),
          { type: "string", name: "layout", label: "Image shape", options: ["tall", "square", "wide"] },
          obj("items", "Projects", [s("title", "Project name"), s("description", "Short description"), img("image", "Image or thumbnail"), s("link", "Link (optional)")], true, "title")
        ], true, "name")
      ])
    ]
  }
});
export {
  config_default as default
};
