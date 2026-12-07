const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const { LESSONS, readLessonImport, validateBackup, planLessonImport, restoreLegacyStudy } = vm.runInNewContext(
  read('content.js') + '\n' + read('lesson-data.js') + '\n;({LESSONS,readLessonImport,validateBackup,planLessonImport,restoreLegacyStudy})'
);
const json = value => JSON.parse(JSON.stringify(value));
const template = JSON.parse(read('lesson-import-template.json')).lessons[0];
const parse = value => readLessonImport(JSON.stringify(value));
const legacy = {version:1, theme:'light', bookmarks:['plato'], completed:['plato'], notes:{plato:'Legacy note'}, quizzes:{plato:{correct:1,total:2}}, last:'plato'};

test('the example, individual records, arrays, and full library exports can be reimported', () => {
  assert.equal(parse(template)[0].id, template.id);
  assert.equal(parse([template, {...template, id:'another-lesson'}]).length, 2);
  assert.equal(readLessonImport(read('lesson-import-template.json')).length, 1);
  const library = parse({lessons:LESSONS});
  assert.equal(library.length, LESSONS.length);
  for (const [index, source] of LESSONS.entries()) {
    for (const [field, value] of Object.entries(source)) assert.deepEqual(json(library[index][field]), json(value));
  }
});

test('invalid imports identify the first bad record and field', () => {
  const invalid = [
    [{id:'BAD ID'}, /Lesson 2 · ID/],
    [{id:'constructor'}, /reserved names/],
    [{level:['Advanced']}, /Lesson 2 · Level/],
    [{year:0}, /Lesson 2 · Year/],
    [{name:'🧠'}, /Lesson 2 · Philosopher name/],
    [{sections:[]}, /Lesson 2 · Sections/],
    [{quiz:[['Question', ['A','B'], 2, 'Explanation']]}, /starting at 0/],
    [{quiz:[['Question', ['A','a'], 0, 'Explanation']]}, /distinct choices/]
  ];
  for (const [fields, error] of invalid) assert.throws(() => parse([template, {...template, ...fields}]), error);
  assert.throws(() => parse({lessons:'invalid'}), /array/);
  assert.throws(() => readLessonImport('{'), /valid JSON/);
});

test('same IDs and similar titles are flagged, with safe choices for built-in lessons', () => {
  const source = LESSONS.find(lesson => lesson.id === 'plato');
  const [sameId] = parse({...template, id:source.id});
  const [similar] = parse({...template, id:'plato-extra', title:source.title.toLowerCase() + '!'});
  const {plan} = planLessonImport([sameId, similar], []);
  assert(plan[0].candidates.some(entry => entry.builtIn && entry.exactId));
  assert(plan[1].candidates.some(entry => entry.builtIn && !entry.exactId));
  assert(plan.every(entry => entry.action === 'skip'));
  const blocked = planLessonImport([sameId], [], [{action:'replace',target:source.id}]);
  assert.equal(blocked.plan[0].action, 'skip');
  const separate = planLessonImport([sameId], [], [{action:'copy'}]);
  assert.equal(separate.imported[0].id, 'plato-2');
});

test('bulk planning finds earlier matches, keeps target IDs, and merges content without duplicating sections', () => {
  const incoming = parse([
    template,
    {...template, id:'second-version', title:'Forms & the Problem of Explanation', sections:[...template.sections,['A reply','An additional section.']]}
  ]);
  const preview = planLessonImport(incoming, []);
  assert.equal(preview.plan[0].action, 'add');
  assert.equal(preview.plan[1].action, 'skip');
  assert(preview.plan[1].candidates.some(entry => entry.lesson.id === template.id));
  const [merged] = planLessonImport(incoming, [], [, {action:'merge', target:template.id}]).imported;
  assert.equal(merged.id, template.id);
  assert.equal(merged.title, template.title);
  assert.equal(merged.sections.length, template.sections.length + 1);
  assert.equal(merged.quiz.length, template.quiz.length);
  const [replaced] = planLessonImport(incoming.slice(1), [merged], [{action:'replace', target:template.id}]).imported;
  assert.equal(replaced.id, template.id);
  assert.equal(replaced.title, incoming[1].title);
});

test('repeated IDs are visible even when the first matching row is skipped', () => {
  const inlet = parse([
    {...template, title:LESSONS.find(lesson => lesson.id === 'plato').title},
    {...template, title:'A new claim about explanation'}
  ]);
  const {plan} = planLessonImport(inlet, []);
  assert.equal(plan[0].action, 'skip');
  assert.equal(plan[1].action, 'skip');
  assert(plan[1].candidates.some(candidate => candidate.exactId && candidate.skipped));
  assert.equal(planLessonImport(inlet, [], [, {action:'copy'}]).imported[0].id, template.id);
});

test('legacy and current backups preserve their data and reject invalid personal libraries', () => {
  const migrated = validateBackup(legacy);
  assert.deepEqual(json(migrated), {...legacy, version:2, importedLessons:[]});
  const current = validateBackup({...migrated, completed:[template.id], notes:{[template.id]:'Personal note'}, importedLessons:[template]});
  const roundTrip = validateBackup(json(current));
  assert.deepEqual(json(roundTrip), json(current));
  const restored = restoreLegacyStudy(migrated, current);
  assert.deepEqual(json(restored.completed), ['plato', template.id]);
  assert.equal(restored.notes.plato, 'Legacy note');
  assert.equal(restored.notes[template.id], 'Personal note');
  assert.equal(restored.importedLessons[0].id, template.id);
  assert.throws(() => validateBackup({...current, importedLessons:[template, template]}), /conflicting lesson ID/);
  assert.throws(() => validateBackup({...current, importedLessons:[{...template,id:'plato'}]}), /conflicting lesson ID/);
});
