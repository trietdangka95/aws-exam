// Merge independently authored batches only when the full question bank is covered.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const questions = require('../src/data/questions.json');
const sources = [
  ['src/data/explanations.json', 1, 60],
  ['src/data/explanations-61-380.json', 61, 360],
  ['src/data/explanations-361-380.json', 361, 380],
  ['src/data/explanations-381-700.json', 381, 700],
  ['src/data/explanations-701-1019.json', 701, 1019]
];
const merged = {};
for (const [path, first, last] of sources) {
  const batch = JSON.parse(fs.readFileSync(path, 'utf8'));
  for (let id = first; id <= last; id++) {
    assert(Object.hasOwn(batch, id), `Missing question ${id} in ${path}`);
    merged[id] = batch[id];
  }
}
for (const question of questions) {
  const explanations = merged[question.id];
  assert.deepEqual(Object.keys(explanations).sort(), Object.keys(question.options).sort(), `Option mismatch at ${question.id}`);
  for (const [letter, text] of Object.entries(explanations)) {
    assert(typeof text === 'string' && text.trim().length > 25, `Empty/short explanation at ${question.id}.${letter}`);
  }
}
assert.equal(Object.keys(merged).length, questions.length);
fs.writeFileSync('src/data/explanations.json', JSON.stringify(merged, null, 2) + '\n');
console.log(`Merged ${questions.length} questions and ${Object.values(merged).reduce((sum, options) => sum + Object.keys(options).length, 0)} option explanations`);
