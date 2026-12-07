const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const read = file => readFileSync(join(__dirname, '..', file), 'utf8');
const {
  LESSONS, BUILTIN_FLASHCARDS, makeFlashcards, isCardId, studyDay, shiftStudyDay, dueStatus, cardTotals,
  scheduleCard, recordCardReview, makeReviewQueue, remainingNewCards, emptyFlashcards, flashcardHistoryStats,
  duplicateQuestion, validateStudyState, readLessonImport
} = vm.runInNewContext(['content.js','lesson-data.js','flashcard-content.js','flashcard-data.js'].map(read).join('\n') + `
  ;({LESSONS, BUILTIN_FLASHCARDS, makeFlashcards, isCardId, studyDay, shiftStudyDay, dueStatus, cardTotals,
  scheduleCard, recordCardReview, makeReviewQueue, remainingNewCards, emptyFlashcards, flashcardHistoryStats,
  duplicateQuestion, validateStudyState, readLessonImport})`);
const plain = value => JSON.parse(JSON.stringify(value));
const local = (y,m,d,h=12,min=0) => new Date(y,m-1,d,h,min);
const deck = makeFlashcards(LESSONS, []);
const first = deck[0].id;
const priorState = {version: 1, theme: 'dark', bookmarks: ['plato'], completed: ['aristotle'],
  notes: {plato:'Previously saved'}, quizzes: {aristotle:{correct:1,total:2}}, last: 'plato'};

test('built-in decks cover all 46 original lesson IDs with five distinct cards each', () => {
  assert.equal(LESSONS.length,46);
  assert.equal(deck.length,230);
  assert.equal(new Set(deck.map(card => card.id)).size, deck.length);
  assert.equal(new Set(deck.map(card => card.question)).size, deck.length);
  for (const lesson of LESSONS) {
    assert.equal(BUILTIN_FLASHCARDS[lesson.id].length,5);
    assert(deck.filter(card => card.lessonId === lesson.id).every(card => isCardId(card.id) && card.id.startsWith(lesson.id + ':builtin:') &&
      card.question.endsWith('?') && card.answer.length > 30 && card.answer.length < 300));
  }
});

test('imported cards use the correct answer and explanation; duplicate prompts and reordering keep stable IDs', () => {
  const [record] = readLessonImport(read('lesson-import-template.json'));
  const newQuestion = ['What is distinctive here?', ['A', 'B'], 0, 'This is the explanation.'];
  const imported = {...record, id:'user-study', quiz:[...record.quiz, newQuestion, ['What is distinctive here!', ...newQuestion.slice(1)]]};
  const result = makeFlashcards([imported],[]);
  assert.equal(result.length,2);
  assert.match(result.find(card=>card.question === newQuestion[0]).answer,/^A\n\nThis/);
  assert(result[0].answer.includes(record.quiz[0][1][record.quiz[0][2]]));
  const reversed = makeFlashcards([{...imported, quiz:[newQuestion, ...record.quiz]}],[]);
  assert.deepEqual(plain(result.map(card=>card.id).sort()),plain(reversed.map(card=>card.id).sort()));
  assert(duplicateQuestion(result,imported.id,'WHAT is distinctive HERE!'));
  assert(!duplicateQuestion(result,'other-lesson','What is distinctive here?'));
  assert(!duplicateQuestion(result,imported.id,newQuestion[0],reversed[0].id));
  assert.equal(makeFlashcards([{...record, quiz:[]}],[]).length,0);
  const personal = {id:'user-study:custom:one', lessonId:imported.id, question:newQuestion[0], answer:'Answer in my own words.'};
  const combined = makeFlashcards([imported],[personal]);
  assert.equal(combined.length,2);
  assert.equal(combined.find(card=>card.question === personal.question).id,personal.id);
});

test('all four ratings, relearning, growth and ease bounds follow the documented intervals', () => {
  const now = local(2026,12,7);
  const good = scheduleCard(undefined,'good',now);
  assert.equal(good.day,'2026-12-08');
  assert.equal(good.phase,'review');
  assert.equal(scheduleCard(good,'good',local(2026,12,8)).interval,6);
  const long = scheduleCard(scheduleCard(good,'good',local(2026,12,8)),'good',local(2026,12,14));
  assert.equal(long.interval,15);
  const hard = scheduleCard(undefined,'hard',now);
  assert.equal(hard.phase,'learning');
  assert.equal(hard.interval,1);
  assert.equal(hard.successes,0);
  assert.equal(scheduleCard(long,'hard',now).interval,18);
  assert.equal(scheduleCard(undefined,'easy',now).interval,4);
  assert(scheduleCard(long,'easy',now).interval > scheduleCard(long,'good',now).interval);
  const again = scheduleCard(long,'again',now);
  assert.equal(again.at, +now+600000);
  assert.equal(again.lapses,1);
  assert.equal(again.phase,'learning');
  assert.equal(again.successes,0);
  assert.equal(scheduleCard(again,'good',now).interval,1);
  assert.equal(scheduleCard({...long,ease:1.3},'hard',now).ease,1.3);
  assert.equal(scheduleCard({...long,ease:3.5,interval:36500},'easy',now).interval,36500);
});

test('local day calculation handles month/year/leap boundaries and both daylight-saving transitions', () => {
  assert.equal(shiftStudyDay('2026-12-31',1),'2027-01-01');
  assert.equal(shiftStudyDay('2028-02-28',1),'2028-02-29');
  assert.equal(shiftStudyDay('2028-03-01',-1),'2028-02-29');
  assert.equal(shiftStudyDay('2026-03-08',1),'2026-03-09');
  assert.equal(shiftStudyDay('2026-11-01',1),'2026-11-02');
  const date = local(2026,3,7,23,55);
  assert.equal(studyDay(date),'2026-03-07');
  const midnight = local(2026,3,8,0);
  const again = scheduleCard(undefined,'again',date);
  assert.deepEqual(plain(dueStatus(again,date)),{phase:'learning',now:false,today:false,overdue:false});
  assert.deepEqual(plain(dueStatus(again,midnight)),{phase:'learning',now:false,today:true,overdue:false});
  assert(dueStatus(again,local(2026,3,8,0,5)).now);
  assert(dueStatus(again,local(2026,3,9)).overdue);
  assert(dueStatus(scheduleCard(undefined,'good',date),midnight).now);
});

test('daily quota is shared across filters and applies only to new cards', () => {
  const now = local(2026,12,7);
  let data = emptyFlashcards();
  assert.equal(makeReviewQueue(deck,data,'daily',now).length,10);
  for (const card of deck.slice(0,10)) data = recordCardReview(data,card.id,'good','daily',local(2026,12,6));
  data = recordCardReview(data,deck[10].id,'again','daily',now);
  const due = makeReviewQueue(deck,data,'daily',now);
  assert.deepEqual(plain(due.slice(0,10).map(card=>card.id)),plain(deck.slice(0,10).map(card=>card.id)));
  assert.equal(due.length,19);
  assert.equal(makeReviewQueue(deck.slice(30),data,'daily',now).length,9);
  assert.equal(makeReviewQueue(deck,data,'difficult',now)[0].id,deck[10].id);
  assert.equal(makeReviewQueue(deck,data,'practice',now).length,11);
  const practice = recordCardReview(data,deck[10].id,'easy','difficult',now);
  assert.equal(practice.schedule,data.schedule);
  assert.equal(remainingNewCards(practice,now),9);
  assert.equal(remainingNewCards(practice,local(2026,12,8)),10);
  assert.equal(makeReviewQueue(deck,{...data,newLimit:0},'daily',now).length,10);
  assert.deepEqual(plain(cardTotals(deck,data.schedule,now)),{new:219,learning:1,review:10,overdue:0,dueToday:11,dueNow:10,difficult:1});
});

test('recall and streaks separate initial ratings, practice and spaced reviews', () => {
  let cards = emptyFlashcards();
  cards = recordCardReview(cards,first,'good','daily',local(2026,12,5));
  cards = recordCardReview(cards,first,'again','daily',local(2026,12,6));
  cards = recordCardReview(cards,first,'easy','difficult',local(2026,12,6));
  cards = recordCardReview(cards,first,'hard','daily',local(2026,12,7));
  assert.deepEqual(plain(flashcardHistoryStats(cards.history,local(2026,12,8))),{current:3,longest:3,accuracy:50});
  assert.equal(flashcardHistoryStats(cards.history,local(2026,12,9)).current,0);
});

test('old backups migrate and version 3 round-trips custom cards, schedules, settings and history', () => {
  const state = validateStudyState(priorState);
  assert.equal(state.version,3);
  assert.deepEqual(plain(state.notes),priorState.notes);
  const [imported] = readLessonImport(read('lesson-import-template.json'));
  const v2 = validateStudyState({...priorState,version:2,importedLessons:[imported]});
  assert.equal(v2.importedLessons[0].id,imported.id);
  assert.equal(v2.flashcards.history.length,0);
  const custom = {id: imported.id+':custom:abcd', lessonId: imported.id, question:'When is the form invoked?', answer:'When explaining equality.'};
  let cards = {...v2.flashcards,newLimit:5,custom:[custom]};
  cards = recordCardReview(cards,first,'hard','daily',local(2026,12,8));
  const backup = plain({...v2,flashcards:cards});
  assert.deepEqual(plain(validateStudyState(backup)),backup);
  assert.throws(()=>validateStudyState({...backup,flashcards:{...cards,custom:[custom,custom]}}),/invalid flashcard/);
  assert.throws(()=>validateStudyState({...backup,flashcards:{...cards,history:[[first,0,'2027-02-29','easy','new']]}}),/invalid flashcard/);
  assert.throws(()=>readLessonImport(JSON.stringify(backup)),/Settings & backup/);
});
