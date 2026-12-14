// One-time mechanical extraction from the supplied standalone HTML.
const fs = require('node:fs');
const input = fs.readFileSync(process.argv[2], 'utf8');
const styles = [...input.matchAll(/<style>([\s\S]*?)<\/style>/g)].map(match => match[1]);
const dataMatch = input.match(/<script type="application\/json" id="offline-data">([\s\S]*?)<\/script>/);
const markupMatch = input.match(/<body>([\s\S]*?)<script type="application\/json" id="offline-data">/);
const scriptMatch = input.match(/<script>\s*([\s\S]*?)<\/script>\s*<\/body>/);
if (styles.length !== 2 || !dataMatch || !markupMatch || !scriptMatch) throw new Error('Unexpected source format');
const data = JSON.parse(dataMatch[1]);
if (!Array.isArray(data) || data.length !== 1019) throw new Error('Unexpected question data');
const source = scriptMatch[1].replace("const rows=JSON.parse($('offline-data').textContent);", 'const rows=questions;');
if (source === scriptMatch[1]) throw new Error('Data initialization not found');
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/style.css', styles.join('\n'));
fs.writeFileSync('src/data/questions.json', JSON.stringify(data, null, 2) + '\n');
fs.writeFileSync('src/original-markup.html', markupMatch[1].trim() + '\n');
fs.writeFileSync('src/original-app.js', 'export function initializeStudyApp(questions) {\n' + source + '\n}\n');
console.log(`Extracted ${data.length} questions`);
