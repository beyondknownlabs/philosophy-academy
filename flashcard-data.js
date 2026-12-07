'use strict';

const CARD_RATINGS = ['again', 'hard', 'good', 'easy'];
const MINUTE = 60_000;
const DAY = 86_400_000;
const MAX_CARD_INTERVAL = 36_500;
const emptyFlashcards = () => ({newLimit: 10, custom: [], schedule: {}, history: []});
const questionKey = question => (normalize(question).replace(/[’']/g, '').match(/[\p{L}\p{N}]+/gu) || []).join(' ');
const isCardId = id => typeof id === 'string' && /^[a-z][a-z0-9-]{0,79}:(?:builtin|quiz|custom):[a-z0-9-]{1,80}$/.test(id);

const branchNames = new Map([
  ['knowledge', 'Epistemology'], ['epistemology', 'Epistemology'], ['reality', 'Metaphysics'], ['metaphysics', 'Metaphysics'],
  ['mind', 'Philosophy of Mind'], ['philosophy of mind', 'Philosophy of Mind'], ['language', 'Philosophy of Language'],
  ['philosophy of language', 'Philosophy of Language'], ['politics', 'Political Philosophy'], ['political philosophy', 'Political Philosophy'],
  ['existence', 'Existentialism'], ['existentialism', 'Existentialism'], ['ethics', 'Ethics'], ['logic', 'Logic']
]);
const branchFor = lesson => branchNames.get(normalize(lesson.theme)) || lesson.theme;

function makeFlashcards(lessons, custom) {
  const activeIds = new Set(lessons.map(lesson => lesson.id));
  const personal = custom.filter(card => activeIds.has(card.lessonId));
  const customQuestions = new Set(personal.map(card => card.lessonId + ':' + questionKey(card.question)));
  const cards = lessons.flatMap(lesson => {
    if (Object.hasOwn(BUILTIN_FLASHCARDS, lesson.id)) {
      return BUILTIN_FLASHCARDS[lesson.id].map(([key, question, answer]) => ({
        id: lesson.id + ':builtin:' + key, lessonId: lesson.id, question, answer, source: 'built-in'
      }));
    }
    if (builtInIds.has(lesson.id)) return [];
    return quizFlashcards(lesson).filter(card => !customQuestions.has(card.lessonId + ':' + questionKey(card.question)));
  });
  return [...cards, ...personal.map(card => ({...card, source: 'custom'}))];
}

function quizFlashcards(lesson) {
  const seen = new Set();
  const used = new Set();
  return lesson.quiz.flatMap(([question, options, correct, explanation]) => {
    const key = questionKey(question);
    if (!key || seen.has(key)) return [];
    seen.add(key);
    // FNV-1a 64-bit keeps history compact. The suffix handles distinct prompts with a hash collision.
    let hash = 0xcbf29ce484222325n;
    for (const char of key) hash = BigInt.asUintN(64, (hash ^ BigInt(char.codePointAt(0))) * 0x100000001b3n);
    const signature = hash.toString(16).padStart(16, '0');
    let part = signature;
    for (let suffix = 2; used.has(part); suffix++) part = signature + '-' + suffix;
    used.add(part);
    const choice = options[correct];
    const answer = questionKey(explanation).startsWith(questionKey('Correct: ' + choice)) ||
      questionKey(explanation) === questionKey(choice) ? explanation : choice + '\n\n' + explanation;
    return [{id: lesson.id + ':quiz:' + part, lessonId: lesson.id, question, answer, source: 'quiz'}];
  });
}

function duplicateQuestion(cards, lessonId, question, exceptId) {
  const key = questionKey(question);
  return cards.some(card => card.lessonId === lessonId && card.id !== exceptId && questionKey(card.question) === key);
}

function studyDay(date) {
  return [String(date.getFullYear()).padStart(4, '0'), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

function dayOrdinal(day) {
  const date = new Date(day + 'T00:00:00.000Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === day ? date.getTime() / DAY : NaN;
}

function shiftStudyDay(day, count) {
  return new Date((dayOrdinal(day) + count) * DAY).toISOString().slice(0, 10);
}

function dueStatus(progress, now) {
  if (!progress) return {phase: 'new', now: false, today: false, overdue: false};
  const today = studyDay(now);
  const due = progress.day || studyDay(new Date(progress.at));
  return {phase: progress.phase, today: due <= today, overdue: due < today,
    now: progress.day ? due <= today : progress.at <= now.getTime()};
}

function scheduleCard(previous, rating, now) {
  const base = previous || {phase: 'learning', ease: 2.5, interval: 0, successes: 0, lapses: 0};
  const isReview = base.phase === 'review';
  const {ease, interval, successes, lapses} = base;
  if (rating === 'again') {
    return {phase: 'learning', ease: Math.max(1.3, ease - (isReview ? 0.2 : 0)), interval: 0, successes: 0,
      lapses: lapses + Number(isReview), day: null, at: now.getTime() + 10 * MINUTE, last: rating};
  }

  let nextEase = ease;
  let days;
  if (rating === 'hard') {
    nextEase = Math.max(1.3, ease - 0.15);
    days = isReview ? Math.max(interval + 1, Math.round(interval * 1.2)) : 1;
  } else if (rating === 'easy') {
    nextEase = Math.min(3.5, ease + 0.15);
    days = isReview ? Math.max(interval + 1, Math.round(interval * nextEase * 1.3)) : 4;
  } else {
    days = successes === 0 ? 1 : successes === 1 ? Math.max(6, interval + 1) : Math.max(interval + 1, Math.round(interval * ease));
  }
  days = Math.min(MAX_CARD_INTERVAL, days);
  return {phase: rating === 'hard' && !isReview ? 'learning' : 'review', ease: nextEase, interval: days,
    successes: successes + Number(rating !== 'hard'), lapses, day: shiftStudyDay(studyDay(now), days), at: null, last: rating};
}

function isDifficult(progress) {
  return progress?.last === 'again' || progress?.last === 'hard';
}

function remainingNewCards(flashcards, now) {
  const day = studyDay(now);
  const introduced = new Set(flashcards.history.filter(entry => entry[2] === day && entry[4] === 'new').map(entry => entry[0]));
  return Math.max(0, flashcards.newLimit - introduced.size);
}

function makeReviewQueue(cards, flashcards, mode, now) {
  const {schedule} = flashcards;
  if (mode === 'difficult') return cards.filter(card => isDifficult(schedule[card.id]));
  if (mode === 'practice') return cards.filter(card => schedule[card.id]);
  const dueKey = card => {
    const progress = schedule[card.id];
    // A calendar due date is treated as the start of that local day for sorting.
    return progress.day ? new Date(progress.day + 'T00:00:00').getTime() : progress.at;
  };
  const due = cards.filter(card => dueStatus(schedule[card.id], now).now).sort((a, b) => dueKey(a) - dueKey(b));
  const fresh = cards.filter(card => !schedule[card.id]).slice(0, remainingNewCards(flashcards, now));
  return [...due, ...fresh];
}

function recordCardReview(flashcards, cardId, rating, mode, now) {
  const prior = flashcards.schedule[cardId];
  const kind = mode !== 'daily' ? 'practice' : prior ? 'review' : 'new';
  return {
    ...flashcards,
    schedule: kind === 'practice' ? flashcards.schedule : {...flashcards.schedule, [cardId]: scheduleCard(prior, rating, now)},
    history: [...flashcards.history, [cardId, now.getTime(), studyDay(now), rating, kind]]
  };
}

function cardTotals(cards, schedule, now) {
  const totals = {new: 0, learning: 0, review: 0, overdue: 0, dueToday: 0, dueNow: 0, difficult: 0};
  for (const card of cards) {
    const progress = schedule[card.id];
    const due = dueStatus(progress, now);
    totals[due.phase]++;
    totals.overdue += Number(due.overdue);
    totals.dueToday += Number(due.today);
    totals.dueNow += Number(due.now);
    totals.difficult += Number(isDifficult(progress));
  }
  return totals;
}

function flashcardHistoryStats(history, now) {
  const days = [...new Set(history.map(entry => dayOrdinal(entry[2])))].sort((a, b) => a - b);
  const today = dayOrdinal(studyDay(now));
  let longest = 0;
  let consecutive = 0;
  let priorDay = -Infinity;
  for (const day of days) {
    if (day > today) break;
    consecutive = day === priorDay + 1 ? consecutive + 1 : 1;
    longest = Math.max(longest, consecutive);
    priorDay = day;
  }
  const reviewed = history.filter(entry => entry[4] === 'review');
  const recalled = reviewed.filter(entry => entry[3] !== 'again').length;
  return {current: priorDay >= today - 1 ? consecutive : 0, longest,
    accuracy: reviewed.length ? Math.round(recalled / reviewed.length * 100) : null};
}

function validateFlashcardState(raw) {
  const invalid = () => { throw new Error('The backup contains invalid flashcard data.'); };
  const whole = (value, top) => Number.isSafeInteger(value) && value >= 0 && value <= top;
  const validDay = day => typeof day === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(dayOrdinal(day));
  const validTime = timestamp => whole(timestamp, 8.64e15);
  if (!isRecord(raw) || !whole(raw.newLimit, 100) || !Array.isArray(raw.custom) || !isRecord(raw.schedule) || !Array.isArray(raw.history)) invalid();
  const customIds = new Set();
  const custom = raw.custom.map(card => {
    if (!isRecord(card) || !isStudyId(card.lessonId) || !isCardId(card.id) || !card.id.startsWith(card.lessonId + ':custom:') ||
      customIds.has(card.id) || typeof card.question !== 'string' || !questionKey(card.question) || card.question.length > 1500 ||
      typeof card.answer !== 'string' || !card.answer.trim() || card.answer.length > 6000) invalid();
    customIds.add(card.id);
    return {id: card.id, lessonId: card.lessonId, question: card.question, answer: card.answer};
  });
  for (const [id, progress] of Object.entries(raw.schedule)) {
    if (!isCardId(id) || !isRecord(progress) || !['learning', 'review'].includes(progress.phase) || !CARD_RATINGS.includes(progress.last) ||
      !Number.isFinite(progress.ease) || progress.ease < 1.3 || progress.ease > 3.5 ||
      !whole(progress.interval, MAX_CARD_INTERVAL) || !whole(progress.successes, Number.MAX_SAFE_INTEGER) || !whole(progress.lapses, Number.MAX_SAFE_INTEGER) ||
      !(progress.interval > 0 ? validDay(progress.day) && progress.at === null : progress.phase === 'learning' && progress.day === null && validTime(progress.at))) invalid();
  }
  for (const entry of raw.history) {
    if (!Array.isArray(entry) || entry.length !== 5 || !isCardId(entry[0]) || !validTime(entry[1]) || !validDay(entry[2]) ||
      !CARD_RATINGS.includes(entry[3]) || !['new', 'review', 'practice'].includes(entry[4])) invalid();
  }
  return {newLimit: raw.newLimit, custom, schedule: raw.schedule, history: raw.history};
}

function validateStudyState(data) {
  const current = data?.version === 3;
  return {
    ...validateBackup(current ? {...data, version: 2} : data),
    version: 3,
    flashcards: current ? validateFlashcardState(data.flashcards) : emptyFlashcards()
  };
}
