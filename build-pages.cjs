const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

let html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
for (const name of ["SEED", "MATRIZ_DELEG"]) {
  const declaration = new RegExp("^const " + name + "=(.+);$", "m");
  const match = html.match(declaration);
  if (!match) throw new Error("No se encontró " + name);
  JSON.parse(match[1]);
  html = html.replace(declaration, "const " + name + "=null;");
}

const script = html.match(/<script>([\s\S]+?)<\/script>/);
new vm.Script(script[1]);

const destination = path.join(__dirname, "docs");
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, "index.html"), html);
fs.copyFileSync(path.join(__dirname, "firebase-config.js"), path.join(destination, "firebase-config.js"));
fs.copyFileSync(path.join(__dirname, "favicon.png"), path.join(destination, "favicon.png"));
fs.writeFileSync(path.join(destination, ".nojekyll"), "");
