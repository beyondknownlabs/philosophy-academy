'use strict';

const LEVELS = ['Introductory', 'Advanced'];
const DATA_FILE_LIMIT = 10_000_000;
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isStudyId = value => typeof value === 'string' && /^[a-z][a-z0-9-]{0,79}$/.test(value);
const normalize = value => String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const nameKey = value => normalize(value).replace(/[^\p{L}\p{N}]+/gu, '');
const lessonLevel = lesson => lesson.level ?? LEVELS[0];
const builtInIds = new Set(LESSONS.map(lesson => lesson.id));

function validateLesson(raw, label) {
  const fail = (field, message) => { throw new Error(`${label} · ${field}: ${message}`); };
  if (!isRecord(raw)) fail('Lesson', 'Use an object with named fields.');
  const text = (value, field, max, required = true) => {
    if (value === undefined && !required) return '';
    if (typeof value !== 'string' || (required && !value.trim()) || value.length > max)
      fail(field, `Enter ${required ? 'nonempty text' : 'text'} up to ${max.toLocaleString()} characters.`);
    return value.trim();
  };
  const list = (value, field, read, required = false) => {
    if (value === undefined && !required) return [];
    if (!Array.isArray(value) || (required && !value.length)) fail(field, `Use ${required ? 'a nonempty' : 'an'} array.`);
    return value.map((item, index) => read(item, `${field} item ${index + 1}`));
  };
  const texts = (value, field, limit) => list(value, field, (item, name) => text(item, name, limit));
  const id = raw.id;
  if (!isStudyId(id) || Object.hasOwn(Object.prototype, id)) fail('ID', 'Use 1–80 lowercase letters, numbers, or hyphens, starting with a letter. Avoid reserved names such as constructor.');
  const level = raw.level === undefined ? LEVELS[0] : LEVELS.find(value => typeof raw.level === 'string' && normalize(value) === normalize(raw.level.trim()));
  if (!level) fail('Level', 'Use Introductory or Advanced.');
  if (!ERAS.includes(raw.era)) fail('Era', `Use one of: ${ERAS.join(', ')}.`);
  const minutes = raw.minutes === undefined ? 8 : raw.minutes;
  if (!Number.isSafeInteger(minutes) || minutes < 1) fail('Minutes', 'Use a positive whole number.');
  const year = raw.year;
  if (year !== undefined && (!Number.isSafeInteger(year) || year === 0)) fail('Year', 'Use a nonzero whole number, with negative years for BCE.');
  const date = text(raw.date, 'Timeline date', 100, false);
  const event = text(raw.event, 'Timeline event', 600, false);
  if (year === undefined && (date || event)) fail('Year', 'Provide a year for a timeline date or event.');
  if (year !== undefined && !event) fail('Timeline event', 'Describe the event associated with this year.');

  const philosopherId = text(raw.philosopherId, 'Philosopher profile ID', 80, false);
  if (philosopherId && !builtInIds.has(philosopherId)) fail('Philosopher profile ID', 'Use a built-in lesson ID, or leave it blank to match by name.');
  const name = text(raw.name, 'Philosopher name', 160);
  if (!nameKey(name)) fail('Philosopher name', 'Include at least one letter or number.');
  return {
    id, title: text(raw.title, 'Title', 240), name, ...(philosopherId ? {philosopherId} : {}),
    era: raw.era, theme: text(raw.theme, 'Topic', 100), level, minutes,
    ...(year === undefined ? {} : {year, date: date || (year < 0 ? `${-year} BCE` : String(year)), event}),
    dates: text(raw.dates, 'Philosopher dates', 100, false), place: text(raw.place, 'Philosopher place', 250, false),
    bio: text(raw.bio, 'Philosopher biography', 10000, false),
    summary: text(raw.summary, 'Summary', 4000),
    sections: list(raw.sections, 'Sections', (section, field) => {
      if (!Array.isArray(section) || section.length !== 2) fail(field, 'Use [heading, text].');
      return [text(section[0], `${field} heading`, 240), text(section[1], `${field} text`, 60000)];
    }, true),
    prompt: text(raw.prompt, 'Reflection prompt', 4000, false),
    reading: texts(raw.reading, 'Primary reading', 1500),
    related: list(raw.related, 'Related lesson IDs', (item, field) => {
      if (!isStudyId(item)) fail(field, 'Use a lesson ID.');
      return item;
    }),
    relatedPhilosophers: texts(raw.relatedPhilosophers, 'Related philosophers', 160),
    concepts: texts(raw.concepts, 'Concepts', 160),
    quiz: list(raw.quiz, 'Quiz', (question, field) => {
      if (!Array.isArray(question) || question.length !== 4)
        fail(field, 'Use [question, choices, correct answer index, explanation].');
      const [prompt, options, answer, explanation] = question;
      const choices = texts(options, `${field} choices`, 1500);
      if (choices.length < 2 || choices.length > 10 || new Set(choices.map(normalize)).size !== choices.length)
        fail(field, 'Provide 2–10 distinct choices.');
      if (!Number.isInteger(answer) || answer < 0 || answer >= choices.length)
        fail(field, 'Use the correct answer’s index, starting at 0.');
      return [text(prompt, `${field} question`, 1500), choices, answer, text(explanation, `${field} explanation`, 6000)];
    })
  };
}

function readLessonImport(source) {
  let data;
  try { data = JSON.parse(source.replace(/^\uFEFF/, '')); }
  catch { throw new Error('This is not valid JSON. Check commas, brackets, and double quotes.'); }
  if (isRecord(data) && [1, 2, 3].includes(data.version) && Array.isArray(data.bookmarks))
    throw new Error('Restore a study backup through Settings & backup.');
  const lessons = Array.isArray(data) ? data : isRecord(data) && Object.hasOwn(data, 'lessons') ? data.lessons : [data];
  if (!Array.isArray(lessons)) throw new Error('Use an array for the lessons field.');
  if (!lessons.length) throw new Error('There are no lessons in this file.');
  return lessons.map((lesson, index) => validateLesson(lesson, `Lesson ${index + 1}`));
}

function titleSignature(title) {
  const words = normalize(title).match(/[\p{L}\p{N}]+/gu) || [];
  const mainWords = words.filter(word => !['a', 'an', 'the'].includes(word));
  const text = (mainWords.length ? mainWords : words).join(' ');
  return {
    text,
    words: new Set(text.split(' ')),
    pairs: new Set(Array.from({length: Math.max(0, text.length - 1)}, (_, index) => text.slice(index, index + 2)))
  };
}

function similarity(a, b) {
  if (a.text === b.text && a.text) return 1;
  if (Math.min(a.text.length, b.text.length) < 6) return 0;
  const overlap = (left, right) => {
    const common = [...left].filter(item => right.has(item)).length;
    return 2 * common / (left.size + right.size);
  };
  return Math.max(overlap(a.words, b.words), overlap(a.pairs, b.pairs));
}

function mergeLesson(current, incoming) {
  const combine = (before, after) => [...new Map([...before, ...after].map(value => [JSON.stringify(value), value])).values()];
  return {
    ...current,
    ...Object.fromEntries(['dates', 'place', 'bio', 'prompt'].map(field => [field, current[field] || incoming[field]])),
    ...(!current.year && incoming.year ? {year: incoming.year, date: incoming.date, event: incoming.event} : {}),
    sections: combine(current.sections, incoming.sections),
    reading: combine(current.reading, incoming.reading),
    related: combine(current.related, incoming.related),
    relatedPhilosophers: combine(current.relatedPhilosophers, incoming.relatedPhilosophers),
    concepts: combine(current.concepts, incoming.concepts),
    quiz: combine(current.quiz, incoming.quiz)
  };
}

function planLessonImport(incoming, imported, selections = []) {
  const pending = new Map(imported.map(lesson => [lesson.id, lesson]));
  const catalog = new Map([...LESSONS, ...imported].map(lesson => [lesson.id, {lesson, title: titleSignature(lesson.title)}]));
  const reserved = new Set([...catalog.keys(), ...incoming.map(lesson => lesson.id)]);
  const previousRows = new Map();
  const plan = incoming.map((lesson, index) => {
    const title = titleSignature(lesson.title);
    const candidates = [...catalog.values()].flatMap(entry => {
      const exactId = lesson.id === entry.lesson.id;
      const score = exactId ? 2 : similarity(title, entry.title);
      return score >= 0.78 ? [{lesson: entry.lesson, exactId, score, builtIn: builtInIds.has(entry.lesson.id)}] : [];
    }).sort((a, b) => b.score - a.score);
    if (!catalog.has(lesson.id) && previousRows.has(lesson.id)) {
      candidates.unshift({lesson: previousRows.get(lesson.id), exactId: true, skipped: true});
    }
    previousRows.set(lesson.id, lesson);
    const selection = selections[index];
    const target = candidates.find(entry => entry.lesson.id === selection?.target && !entry.builtIn && !entry.skipped);
    const action = !candidates.length ? 'add' : selection?.action === 'copy' ? 'copy' :
      target && ['merge', 'replace'].includes(selection.action) ? selection.action : 'skip';
    let result;
    if (action === 'merge') result = mergeLesson(target.lesson, lesson);
    if (action === 'replace') result = {...lesson, id: target.lesson.id};
    if (action === 'add' || action === 'copy') {
      let id = lesson.id;
      let suffix = 2;
      while (catalog.has(id) || (id !== lesson.id && reserved.has(id))) {
        const ending = '-' + suffix++;
        id = lesson.id.slice(0, 80 - ending.length).replace(/-+$/, '') + ending;
      }
      result = {...lesson, id};
    }
    if (result) {
      pending.set(result.id, result);
      catalog.set(result.id, {lesson: result, title: titleSignature(result.title)});
    }
    return {lesson, candidates, action, result, target: target?.lesson.id};
  });
  return {plan, imported: [...pending.values()]};
}

function validateBackup(data) {
  if (!isRecord(data) || ![1, 2].includes(data.version) || !['light', 'dark'].includes(data.theme))
    throw new Error('This file is not a Philosophy Academy backup.');
  const {bookmarks, completed, notes, quizzes, last} = data;
  if (![bookmarks, completed].every(list => Array.isArray(list) && list.every(isStudyId)) ||
      !isRecord(notes) || !Object.entries(notes).every(([id, note]) => isStudyId(id) && typeof note === 'string' && note.length <= 6000) ||
      !isRecord(quizzes) || !Object.entries(quizzes).every(([id, score]) =>
        isStudyId(id) && isRecord(score) && Number.isInteger(score.correct) && Number.isInteger(score.total) &&
        score.total > 0 && score.correct >= 0 && score.correct <= score.total) ||
      (last !== null && !isStudyId(last))) throw new Error('The backup contains invalid study data.');
  if (data.version === 2 && !Array.isArray(data.importedLessons)) throw new Error('The backup is missing its imported lesson library.');
  const seenIds = new Set(builtInIds);
  const importedLessons = (data.version === 1 ? [] : data.importedLessons).map((raw, index) => {
    const lesson = validateLesson(raw, `Backup lesson ${index + 1}`);
    if (seenIds.has(lesson.id)) throw new Error(`The backup contains a conflicting lesson ID: ${lesson.id}.`);
    seenIds.add(lesson.id);
    return lesson;
  });
  return {version: 2, theme: data.theme, bookmarks: [...new Set(bookmarks)], completed: [...new Set(completed)], notes, quizzes, last, importedLessons};
}

function restoreLegacyStudy(backup, current) {
  const appendIds = (restored, previous) => [...new Set([...restored, ...previous.filter(id => !builtInIds.has(id))])];
  const keepPersonal = (restored, previous) => ({
    ...restored,
    ...Object.fromEntries(Object.entries(previous).filter(([id]) => !builtInIds.has(id)))
  });
  return {
    ...backup,
    bookmarks: appendIds(backup.bookmarks, current.bookmarks),
    completed: appendIds(backup.completed, current.completed),
    notes: keepPersonal(backup.notes, current.notes),
    quizzes: keepPersonal(backup.quizzes, current.quizzes),
    importedLessons: current.importedLessons
  };
}
