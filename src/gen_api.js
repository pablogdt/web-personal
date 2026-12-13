// Generates the static JSON "API" served by GitHub Pages at /api/*.json from content.js.
// Usage: node gen_api.js <out-dir>
const fs = require("fs"), path = require("path"), vm = require("vm");
const out = path.resolve(process.argv[2] || "../dist/api");
const sandbox = { window: {}, navigator: { language: "en" }, document: { documentElement: { setAttribute() {} } } };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname, "content.js"), "utf8"), sandbox);
const C = sandbox.window.CONTENT;
const en = (v) => (v && typeof v === "object" && !Array.isArray(v) && "en" in v ? v.en : v);

const api = {
  me: {
    name: C.name, role: en(C.role), location: C.location, building_since: C.since,
    focus: C.lines.map((l) => en(l.title)),
    current: { company: en(C.experience[0].company), role: en(C.role), client: C.experience[0].client },
    links: { github: C.links.github, linkedin: C.links.linkedin }, email: C.email
  },
  experience: C.experience.map((x) => ({
    company: en(x.company), role: x.role || null, client: x.client || null, from: x.from, to: x.to, domain: en(x.domain), focus: x.tags, highlights: en(x.bullets)
  })),
  projects: C.projects.map((p) => ({ id: p.id, title: en(p.title), description: en(p.text), url: p.link, focus: p.tag })),
  skills: Object.fromEntries(C.tools.map((g) => [en(g.title), g.items.map(en)])),
  education: { degrees: C.education.map((e) => ({ title: en(e.title), institution: en(e.where), years: e.years })), languages: en(C.languages) },
  contact: { email: C.email, linkedin: C.links.linkedin, github: C.links.github }
};

fs.mkdirSync(out, { recursive: true });
for (const [name, body] of Object.entries(api)) fs.writeFileSync(path.join(out, name + ".json"), JSON.stringify(body, null, 2) + "\n");
console.log("api:", Object.keys(api).map((k) => k + ".json").join(", "));
