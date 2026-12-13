// Generates the static JSON API served by GitHub Pages under /api from content.js.
// Each resource is written twice:
//   api/<name>       extensionless, the canonical REST path (curl https://<domain>/api/me)
//   api/<name>.json  same body; GitHub Pages serves it as application/json, so browsers display it
// GitHub Pages picks the Content-Type from the file extension and can't be configured, so the
// extensionless copy is served as application/octet-stream.
// Usage: node gen_api.js <out-dir>
const fs = require("fs"), path = require("path"), vm = require("vm");
const out = path.resolve(process.argv[2] || "../api");
const sandbox = { window: {}, navigator: { language: "en" }, document: { documentElement: { setAttribute() {} } } };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname, "content.js"), "utf8"), sandbox);
const { resources } = sandbox.window.buildApi(sandbox.window.CONTENT);

fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) fs.unlinkSync(path.join(out, f)); // drop resources that no longer exist
for (const [p, body] of Object.entries(resources)) {
  const name = p.slice(1), text = JSON.stringify(body, null, 2) + "\n";
  fs.writeFileSync(path.join(out, name), text);
  fs.writeFileSync(path.join(out, name + ".json"), text);
}
console.log("api:", Object.keys(resources).join(" "));
