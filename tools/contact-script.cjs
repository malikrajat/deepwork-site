/**
 * Points the contact document at the built Angular bundle.
 *
 * `/contact/` is a static document with an Angular form mounted on it. It ships
 * from `public/`, so its script tag has to name a file that exists: in
 * development that is `/main.js`, which `ng serve` serves; in a build the entry
 * is hashed (`main-XXXXXXXX.js`), and a static file cannot know the hash.
 *
 * This step copies the entry's real name from the built `index.html` into the
 * contact page. It refuses to ship a page whose script would 404, because a
 * contact form that never upgrades to Angular looks exactly like a working one
 * until somebody presses Send.
 */

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const BROWSER = path.join(ROOT, 'dist', 'deepwork-site', 'browser');
const HOME = path.join(BROWSER, 'index.html');
const CONTACT = path.join(BROWSER, 'contact', 'index.html');

for (const file of [HOME, CONTACT]) {
  if (!fs.existsSync(file)) {
    throw new Error(`Missing ${file}. Run \`npm run build\` from a clean tree.`);
  }
}

const home = fs.readFileSync(HOME, 'utf8');
const entry = /<script[^>]*src="((?:\.\/)?main[^"]*\.js)"[^>]*><\/script>/i.exec(home);

if (!entry) {
  throw new Error('Could not find the Angular entry script in the built index.html.');
}

const entryPath = entry[1].replace(/^\.\//, '');
let contact = fs.readFileSync(CONTACT, 'utf8');

if (!contact.includes('data-contact-root')) {
  throw new Error(
    'The contact document has no [data-contact-root] element for Angular to mount on.',
  );
}

if (!contact.includes('src="/main.js"')) {
  throw new Error('The contact document has no /main.js placeholder to replace.');
}

contact = contact.replace('src="/main.js"', `src="/${entryPath}"`);

fs.writeFileSync(CONTACT, contact, 'utf8');

console.log(`contact document: Angular entry is /${entryPath}`);
