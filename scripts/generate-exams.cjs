// Deterministic category-balanced partition. Existing generated files should not
// be regenerated after publishing without considering saved exam identities.
const fs = require('node:fs');
const rows = JSON.parse(fs.readFileSync('src/data/questions.json', 'utf8'));
let seed = 20261207;
function random() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 2 ** 32; }
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
const categories = [...new Set(rows.map(q => q.category))];
const pools = new Map(categories.map(category => [category, shuffle(rows.filter(q => q.category === category).map(q => q.id))]));
const all = new Map(categories.map(category => [category, [...pools.get(category)]]));
const sets = [];
for (let number = 1; number <= 16; number++) {
  const ids = [];
  const counts = new Map(categories.map(category => [category, 0]));
  // Keep each topic's share near its share of the original bank. For the final
  // set exhaust all unseen questions first; then fill from earlier sets.
  while (ids.length < 65) {
    const available = categories.filter(category => pools.get(category).length);
    const candidates = available.length ? available : categories.filter(category => all.get(category).some(id => !ids.includes(id)));
    candidates.sort((a, b) => (counts.get(a) / all.get(a).length) - (counts.get(b) / all.get(b).length));
    const category = candidates[0];
    const id = available.length ? pools.get(category).pop() : all.get(category).find(id => !ids.includes(id));
    ids.push(id);
    counts.set(category, counts.get(category) + 1);
  }
  sets.push({ number, ids: shuffle(ids) });
}
if (new Set(sets.flatMap(set => set.ids)).size !== rows.length) throw Error('Question coverage mismatch');
fs.writeFileSync('src/data/exam-sets.json', JSON.stringify(sets, null, 2) + '\n');
console.log(`Generated ${sets.length} fixed exams with ${sets.length * 65 - rows.length} repeated questions`);
