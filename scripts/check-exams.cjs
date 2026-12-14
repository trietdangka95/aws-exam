const assert = require('node:assert/strict');
const rows = require('../src/data/questions.json');
const exams = require('../src/data/exam-sets.json');
const explanations = require('../src/data/explanations.json');
const valid = new Set(rows.map(q => q.id));
if (process.argv.includes('--complete')) {
  assert.deepEqual(Object.keys(explanations).map(Number).sort((a, b) => a - b), rows.map(q => q.id).sort((a, b) => a - b), 'Every question must have option explanations');
}
assert.equal(exams.length, 16);
for (const [index, exam] of exams.entries()) {
  assert.equal(exam.number, index + 1);
  assert.equal(exam.ids.length, 65);
  assert.equal(new Set(exam.ids).size, 65);
  assert(exam.ids.every(id => valid.has(id)));
}
const first = exams.slice(0, 15).flatMap(exam => exam.ids);
assert.equal(new Set(first).size, 975);
assert.equal(new Set(exams.flatMap(exam => exam.ids)).size, rows.length);
assert.equal(exams[15].ids.filter(id => first.includes(id)).length, 21);
for (const [id, details] of Object.entries(explanations)) {
  const question = rows.find(row => row.id === Number(id));
  assert(question, `Unknown question ${id}`);
  assert.deepEqual(Object.keys(details).sort(), Object.keys(question.options).sort(), `Incomplete explanations for question ${id}`);
  assert(Object.values(details).every(value => typeof value === 'string' && value.trim()), `Empty explanation for question ${id}`);
}
console.log('16 fixed exams: 1,019 unique questions, 21 repeats in exam 16');
console.log(`${Object.keys(explanations).length}/${rows.length} questions have an explanation for each option`);
