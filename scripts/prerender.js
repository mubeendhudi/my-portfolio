/* Writes the About and Contact panel content from js/data.js into index.html, so search engines,
   AI tools and link previews can read it without running JavaScript.

   Run after editing js/data.js:   node scripts/prerender.js
   Netlify also runs it on every deploy (see netlify.toml). No dependencies. */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const P = require(path.join(root, 'js/data.js'));
const Panels = require(path.join(root, 'js/panels.js'));
const file = path.join(root, 'index.html');

let html = fs.readFileSync(file, 'utf8');
const missing = [];

/* slots look like: <tag id="x"><!--#x-->...<!--/#x--></tag> */
for (const [id, content] of Object.entries(Panels.slots(P))) {
  const slot = new RegExp(`<!--#${id}-->[\\s\\S]*?<!--/#${id}-->`);
  if (!slot.test(html)) { missing.push(id); continue; }
  html = html.replace(slot, () => `<!--#${id}-->${content}<!--/#${id}-->`);
}

fs.writeFileSync(file, html);
if (missing.length) {
  console.error(`prerender: slots not found in index.html: ${missing.join(', ')}`);
  process.exit(1);
}
console.log('prerender: index.html updated from js/data.js');
