'use strict';

const icons = {
  temple: '<path d="M2 9h20L12 3 2 9ZM4 21h16M3 18h18M6 12v3m4-3v3m4-3v3m4-3v3"/>',
  home: '<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-7h6v7"/>',
  book: '<path d="M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2Zm0 0v15"/>',
  people: '<circle cx="10" cy="8" r="3"/><path d="M3 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2m0-15a3 3 0 0 1 0 6m2 3a4 4 0 0 1 3 4v2"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z"/>',
  quiz: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2m6 2V2m-6 12 2 2 4-5"/>',
  bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>',
  note: '<path d="M14 21H4V3h16v12m-6 6v-6h6l-6 6ZM8 8h8m-8 4h7"/>',
  chart: '<path d="M4 4v16h16M8 16v-3m4 3V9m4 7V6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/>',
  moon: '<path d="M20.5 14A8.8 8.8 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  right: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  left: '<path d="M20 12H5m6 6-6-6 6-6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  check: '<path d="m5 12 5 5L19 7"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  settings: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M5 17v4h14v-4"/>',
  upload: '<path d="M12 15V3m-4 4 4-4 4 4M5 17v4h14v-4"/>',
  quote: '<path d="M10 7C6 7 4 10 4 14v3h6v-6H6m14-4c-4 0-6 3-6 7v3h6v-6h-4"/>'
};
const icon = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const slug = value => value.toLowerCase().replaceAll(' ', '-');
const lessonById = Object.fromEntries(LESSONS.map(lesson => [lesson.id, lesson]));
const timeline = [...LESSONS, ...EXTRA_EVENTS].sort((a, b) => a.year - b.year);
const chronological = timeline.filter(entry => entry.id);
const themes = [...new Set(LESSONS.map(lesson => lesson.theme))].sort();
const main = document.querySelector('#main');
const overlay = document.querySelector('#overlay');
const key = 'philosophy-academy.study.v1';
const emptyState = () => ({version: 1, theme: 'dark', bookmarks: [], completed: [], notes: {}, quizzes: {}, last: null});

function validateBackup(data) {
  const isObject = value => value && typeof value === 'object' && !Array.isArray(value);
  const validId = value => typeof value === 'string' && /^[a-z][a-z0-9-]{0,79}$/.test(value);
  if (!isObject(data) || data.version !== 1 || !['light', 'dark'].includes(data.theme)) throw new Error('This file is not a Philosophy Academy backup.');
  const {bookmarks, completed, notes, quizzes, last} = data;
  if (![bookmarks, completed].every(list => Array.isArray(list) && list.every(validId)) ||
      !isObject(notes) || !Object.entries(notes).every(([id, note]) => validId(id) && typeof note === 'string' && note.length <= 6000) ||
      !isObject(quizzes) || !Object.entries(quizzes).every(([id, score]) =>
        validId(id) && isObject(score) && Number.isInteger(score.correct) && Number.isInteger(score.total) &&
        score.total > 0 && score.correct >= 0 && score.correct <= score.total) ||
      (last !== null && !validId(last))) throw new Error('The backup contains invalid study data.');
  return {version: 1, theme: data.theme, bookmarks: [...new Set(bookmarks)], completed: [...new Set(completed)], notes, quizzes, last};
}

let state = emptyState();
let storageIssue = false;
try {
  const existing = localStorage.getItem(key);
  if (existing) state = validateBackup(JSON.parse(existing));
} catch {
  storageIssue = true;
}

function save(next) {
  try {
    localStorage.setItem(key, JSON.stringify(next));
    state = next;
    storageIssue = false;
    return true;
  } catch {
    storageIssue = true;
    notify('This browser could not save your changes. Your previous study data is still in memory.');
    return false;
  }
}

const sections = [
  ['Study space', [['home','home','Dashboard'],['philosophers','people','Philosophers'],['schools','layers','Schools & movements'],['timeline','clock','Historical timeline'],['concepts','spark','Concepts & arguments']]],
  ['My learning', [['library','book','Lesson library'],['quizzes','quiz','Quizzes'],['bookmarks','bookmark','Bookmarks'],['notes','note','Personal notes'],['progress','chart','Learning progress']]]
];
const labels = Object.fromEntries(sections.flatMap(([, links]) => links.map(([page,, label]) => [page,label])));
Object.assign(labels, {settings: 'Settings & backup', lesson: 'Lesson library', philosopher: 'Philosophers', school: 'Schools & movements', concept: 'Concepts & arguments', quiz: 'Quizzes'});
const parentPage = {lesson:'library', philosopher:'philosophers', school:'schools', concept:'concepts', quiz:'quizzes'};
const brand = `<span class="brand-mark">${icon('temple', 23)}</span><span>Philosophy<span class="brand-subtitle">Academy</span></span>`;
document.querySelector('#brand').innerHTML = brand;
document.querySelector('#mobile-brand').innerHTML = brand;
document.querySelector('#search-trigger').innerHTML = `${icon('search', 18)}<span>Search the academy</span><kbd>⌘ K</kbd>`;
document.querySelector('#search-trigger').setAttribute('aria-label', 'Search the academy');

let route = [];
let quizSession;
let filters = {era: '', theme: '', status: ''};
let searchCategory = 'all';
let focusBeforeDialog;
let toastTimer;
const offlineStatus = document.querySelector('#offline-status');
let offlineReady = false;

function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('shown'), 4000);
}

function updateOfflineStatus() {
  offlineStatus.textContent = navigator.onLine ? (offlineReady ? 'Available offline' : 'Offline setup pending') : 'Offline';
}
window.addEventListener('online', updateOfflineStatus);
window.addEventListener('offline', updateOfflineStatus);
updateOfflineStatus();

function updateTheme() {
  document.documentElement.dataset.theme = state.theme;
  document.querySelector('meta[name="theme-color"]').content = state.theme === 'dark' ? '#151412' : '#f6f3ec';
  const other = state.theme === 'dark' ? 'light' : 'dark';
  document.querySelectorAll('[data-action="theme"]').forEach(button => {
    button.innerHTML = icon(other === 'light' ? 'sun' : 'moon', 18) + (button.classList.contains('theme-button') ? `<span>${other === 'light' ? 'Light' : 'Dark'} mode</span>` : '');
    button.setAttribute('aria-label', `Switch to ${other} mode`);
  });
}

function renderNavigation(page) {
  const active = parentPage[page] || page;
  document.querySelector('#navigation').innerHTML = sections.map(([label, links]) => `<div class="nav-group"><div class="nav-label">${label}</div>${links.map(([id, symbol, text]) => `<a class="nav-link${active === id ? ' active' : ''}" ${active === id ? 'aria-current="page"' : ''} href="#${id}">${icon(symbol, 18)}<span>${text}</span></a>`).join('')}</div>`).join('') +
    `<a class="nav-link settings-link${page === 'settings' ? ' active' : ''}" ${page === 'settings' ? 'aria-current="page"' : ''} href="#settings">${icon('settings', 18)}<span>Settings & backup</span></a>`;
  const mobile = [['home','home','Home'],['philosophers','people','Explore'],['library','book','Library'],['progress','chart','Progress']];
  document.querySelector('#mobile-nav').innerHTML = mobile.map(([id,symbol,text]) => {
    const selected = active === id || (id === 'philosophers' && ['schools','timeline','concepts'].includes(active));
    return `<a href="#${id}" ${selected ? 'aria-current="page"' : ''}>${icon(symbol)}<span>${text}</span></a>`;
  }).join('') + `<button data-action="more">${icon('more')}<span>More</span></button>`;
  document.querySelector('#breadcrumb').innerHTML = `<span>Study space</span>${icon('chevron', 13)}<strong>${labels[page] || 'Dashboard'}</strong>`;
}

const pageHeading = (label,title,description) => `<section class="page-heading"><p class="eyebrow">${label}</p><h1>${title}</h1><p>${description}</p></section>`;
const link = (href, text, primary = false) => `<a class="button ${primary ? 'primary' : 'secondary'}" href="#${href}">${text}${icon('right',17)}</a>`;
const empty = message => `<div class="empty">${message}</div>`;
const knownCompleted = () => LESSONS.filter(lesson => state.completed.includes(lesson.id)).length;
const progressPercent = () => Math.round(knownCompleted() / LESSONS.length * 100);
const knownQuizScores = () => LESSONS.map(lesson => state.quizzes[lesson.id]).filter(Boolean);
const knownNotes = () => LESSONS.filter(lesson => state.notes[lesson.id]);

function dashboard() {
  const featured = lessonById[state.last] || lessonById.epicurus;
  const topics = [
    ['philosophers','people','Philosophers','Meet the thinkers who shaped the Western tradition.'],
    ['schools','layers','Schools & movements','Follow the traditions and debates that connect them.'],
    ['timeline','clock','Historical timeline','Trace the history of ideas across the centuries.'],
    ['concepts','spark','Concepts & arguments','Work through the ideas at the heart of philosophy.']
  ];
  return `${pageHeading('Your philosophy study space','The Life of the Mind','Read the thinkers, follow their debates, and make the ideas your own.')}
    <div class="dashboard-grid">
      <section class="hero ${featured.id === 'epicurus' ? 'has-bust' : ''}" aria-labelledby="featured-title">
        <div class="hero-orbit" aria-hidden="true"></div>
        ${featured.id === 'epicurus' ? '<img class="hero-art" width="530" height="828" src="./assets/epicurus.webp" alt="">' : `<div class="hero-symbol">${icon('temple',164)}</div>`}
        <div class="hero-body"><p class="eyebrow"><span class="dot"></span>${state.last ? 'Continue learning' : 'Featured lesson'}</p>
          <p class="hero-meta">${featured.era} philosophy <span>•</span> ${featured.minutes} min</p>
          <h2 id="featured-title">${featured.title}</h2><p class="hero-description">${featured.summary}</p>
          ${link('lesson/' + featured.id, state.completed.includes(featured.id) ? 'Revisit lesson' : state.last ? 'Continue lesson' : 'Start lesson', true)}
        </div>
      </section>
      <section class="progress-card panel" aria-labelledby="progress-card-title">
        <div class="progress-heading"><span class="tile-icon">${icon('chart', 19)}</span><h2 id="progress-card-title">Your progress</h2></div>
        <div class="progress-count"><strong>${knownCompleted()}</strong><span> / ${LESSONS.length} lessons</span></div>
        <progress value="${knownCompleted()}" max="${LESSONS.length}" aria-label="Lessons complete"></progress>
        <p class="progress-caption"><span>Lessons completed</span><strong>${progressPercent()}%</strong></p>
        <div class="progress-mini"><span>${icon('quiz', 16)} Quizzes taken</span><strong>${knownQuizScores().length}</strong></div>
        <div class="progress-mini"><span>${icon('bookmark', 16)} Bookmarks</span><strong>${LESSONS.filter(l => state.bookmarks.includes(l.id)).length}</strong></div>
        <a class="text-link" href="#progress">View progress ${icon('right',16)}</a>
      </section>
    </div>
    <section class="explore"><div class="section-heading"><div><h2>Explore the academy</h2><p>Four ways into the history of philosophy.</p></div><a class="text-link" href="#library">Lesson library ${icon('right',16)}</a></div>
      <div class="explore-grid">${topics.map(([id,symbol,title,description]) => `<a class="panel explore-card" href="#${id}"><div class="explore-top"><span class="tile-icon">${icon(symbol, 21)}</span>${icon('chevron',16)}</div><h3>${title}</h3><p>${description}</p></a>`).join('')}</div>
    </section>
    <section class="quote-strip"><span class="tile-icon">${icon('quote', 20)}</span><div><p>“The unexamined life is not worth living.”</p><small>Socrates in Plato’s <i>Apology</i>, 38a</small></div></section>`;
}

function optionPills(values, key, allLabel) {
  return `<div class="pills" aria-label="Filter by ${key}">${['', ...values].map(value => `<button data-action="filter" data-filter="${key}" data-value="${value}" aria-pressed="${filters[key] === value}">${value || allLabel}</button>`).join('')}</div>`;
}

function lessonCard(lesson) {
  const saved = state.bookmarks.includes(lesson.id);
  return `<article class="panel content-card"><div class="card-meta"><span class="tag">${lesson.theme}</span><button class="icon-button bookmark-button" data-action="bookmark" data-id="${lesson.id}" aria-label="Bookmark ${lesson.name} lesson" aria-pressed="${saved}">${icon('bookmark',19)}</button></div>
    <h2><a href="#lesson/${lesson.id}">${lesson.title}</a></h2><p>${lesson.summary}</p>
    <div class="card-footer"><span>${lesson.era} · ${lesson.minutes} min</span>${state.completed.includes(lesson.id) ? `<span class="done">${icon('check',15)} Complete</span>` : ''}</div></article>`;
}

function library(page) {
  const bookmarks = page === 'bookmarks';
  const visible = chronological.filter(lesson => bookmarks ? state.bookmarks.includes(lesson.id) :
    (!filters.era || lesson.era === filters.era) && (!filters.theme || lesson.theme === filters.theme) &&
    (!filters.status || state.completed.includes(lesson.id) === (filters.status === 'Completed')));
  return `${bookmarks ? pageHeading('My learning','Bookmarks','Return to the lessons you’ve saved.') : pageHeading('My learning','Lesson library','Read in historical order or choose a topic to follow across eras.')}
    ${bookmarks ? '' : `<div class="filter-bar">${optionPills(ERAS,'era','All eras')}<div class="selects"><label>Topic <select data-filter="theme">${['',...themes].map(value => `<option value="${value}" ${value === filters.theme ? 'selected' : ''}>${value || 'All topics'}</option>`).join('')}</select></label><label>Status <select data-filter="status">${['','To read','Completed'].map(value => `<option value="${value}" ${value === filters.status ? 'selected' : ''}>${value || 'All lessons'}</option>`).join('')}</select></label></div></div>`}
    <div class="card-grid">${visible.map(lessonCard).join('')}</div>${visible.length ? '' : empty(bookmarks ? 'Save a lesson with its bookmark button to find it here.' : 'No lessons match those filters.')}`;
}

function philosopherIndex() {
  const visible = chronological.filter(lesson => !filters.era || filters.era === lesson.era);
  return `${pageHeading('Encyclopedia','Philosophers','Explore the lives and ideas of ten thinkers in the Western tradition.')}
    <div class="browse-links"><a href="#schools">Schools & movements ${icon('chevron',14)}</a><a href="#timeline">Historical timeline ${icon('chevron',14)}</a><a href="#concepts">Concepts & arguments ${icon('chevron',14)}</a></div>
    <div class="filter-bar">${optionPills(ERAS,'era','All eras')}</div>
    <div class="card-grid">${visible.map(lesson => `<article class="panel content-card"><span class="tag">${lesson.era}</span><h2><a href="#philosopher/${lesson.id}">${lesson.name}</a></h2><p class="metadata">${lesson.dates} · ${lesson.place}</p><p>${lesson.bio}</p><a class="text-link" href="#philosopher/${lesson.id}">Read profile ${icon('right',16)}</a></article>`).join('')}</div>
    ${visible.length ? '' : empty('Medieval thinkers appear in the historical timeline and the schools section. Go to the <a href="#timeline">timeline</a>.')}`;
}

function glossary(group) {
  const schools = group === 'schools';
  const collection = schools ? SCHOOLS : CONCEPTS;
  const filter = schools ? 'era' : 'theme';
  const visible = collection.filter(([,category]) => !filters[filter] || filters[filter] === category);
  return `${schools ? pageHeading('Encyclopedia','Schools & movements','Trace the traditions that connect philosophers across centuries.') : pageHeading('Encyclopedia','Concepts & arguments','Examine the claims, premises, and objections behind the lessons.')}
    <div class="filter-bar">${optionPills(schools ? ERAS : themes, filter, schools ? 'All eras' : 'All topics')}</div>
    <div class="card-grid">${visible.map(([title,category,description]) => `<article class="panel content-card"><span class="tag">${category}</span><h2><a href="#${schools ? 'school' : 'concept'}/${slug(title)}">${title}</a></h2><p>${description}</p><a class="text-link" href="#${schools ? 'school' : 'concept'}/${slug(title)}">Explore ${icon('right',16)}</a></article>`).join('')}</div>`;
}

function glossaryDetail(group,id) {
  const schools = group === 'school';
  const entry = (schools ? SCHOOLS : CONCEPTS).find(([title]) => slug(title) === id);
  if (!entry) return missing();
  const [title, category, description, related] = entry;
  return `<a class="text-link back" href="#${schools ? 'schools' : 'concepts'}">${icon('left',17)} ${labels[group]}</a>${pageHeading(category,title,description)}<section class="reading panel"><h2>Related lessons</h2>${relatedLinks(related)}</section>`;
}

function historicalTimeline() {
  const entries = timeline.filter(entry => !filters.era || entry.era === filters.era);
  return `${pageHeading('Encyclopedia','Historical timeline','Select an era and expand an event to see how it fits into the history of ideas.')}
    <div class="filter-bar">${optionPills(ERAS,'era','All eras')}</div>
    <ol class="timeline">${entries.map(entry => `<li><div class="timeline-date">${entry.date}</div><details class="panel"><summary><span><span class="tag">${entry.era}</span><strong>${entry.event}</strong></span>${icon('chevron',18)}</summary><div class="timeline-body"><p>${entry.summary || entry.detail}</p><a class="text-link" href="#${entry.id ? 'lesson/' + entry.id : entry.related}">${entry.id ? 'Read lesson' : 'Explore the connection'} ${icon('right',16)}</a></div></details></li>`).join('')}</ol>`;
}

function relatedLinks(ids) {
  return `<ul class="related-list">${ids.map(id => `<li><a href="#lesson/${id}">${lessonById[id].title}${icon('right',16)}</a></li>`).join('')}</ul>`;
}

function philosopher(lesson) {
  return `<a class="text-link back" href="#philosophers">${icon('left',17)} All philosophers</a>
    ${pageHeading(lesson.era,lesson.name,`${lesson.dates} · ${lesson.place}`)}
    <section class="panel reading"><h2>Life and work</h2><p>${lesson.bio}</p><h3>${lesson.event}</h3><p>${lesson.date} · ${lesson.summary}</p>${link('lesson/' + lesson.id,'Read the lesson',true)}</section>
    <section class="panel reading"><h2>Connections</h2>${relatedLinks(lesson.related)}</section>`;
}

function lessonPage(lesson) {
  const saved = state.bookmarks.includes(lesson.id);
  const completed = state.completed.includes(lesson.id);
  return `<a class="text-link back" href="#library">${icon('left',17)} Lesson library</a>
    ${pageHeading(`${lesson.era} · ${lesson.theme} · ${lesson.minutes} min`, lesson.title, lesson.summary)}
    <div class="reading-actions"><a class="button secondary" href="#philosopher/${lesson.id}">${icon('people',17)} About ${lesson.name}</a>
    <button class="button secondary" data-action="bookmark" data-id="${lesson.id}" aria-pressed="${saved}" aria-label="Bookmark lesson">${icon('bookmark',18)} ${saved ? 'Bookmarked' : 'Bookmark'}</button></div>
    <article class="panel reading">
      ${lesson.sections.map(([title,body]) => `<section><h2>${title}</h2><p>${body}</p></section>`).join('')}
      <div class="reflection"><h3>Pause and reflect</h3><p>${lesson.prompt}</p></div>
      <h3>Primary reading</h3><ul>${lesson.reading.map(item => `<li>${item}</li>`).join('')}</ul>
      <div class="reading-actions"><button class="button ${completed ? 'secondary' : 'primary'}" data-action="complete" data-id="${lesson.id}" aria-pressed="${completed}">${icon('check',18)} ${completed ? 'Completed · Undo' : 'Mark as complete'}</button>${link('quiz/' + lesson.id,'Take the quiz')}</div>
    </article>
    <section class="panel reading"><h2 id="note-title">Personal note</h2><p>Use the reflection question or capture an idea in your own words.</p><form id="note-form" data-id="${lesson.id}"><textarea maxlength="6000" rows="5" aria-labelledby="note-title" placeholder="Write a note…">${escapeHTML(state.notes[lesson.id] || '')}</textarea><button class="button secondary" type="submit">${icon('note',17)} Save note</button><p class="form-status" aria-live="polite"></p></form></section>
    <section class="panel reading"><h2>Continue the conversation</h2>${relatedLinks(lesson.related)}</section>`;
}

function notesPage() {
  const lessons = knownNotes();
  return `${pageHeading('My learning','Personal notes','Your reflections, saved on this device.')}
    <div class="card-grid">${lessons.map(lesson => `<article class="panel content-card"><span class="tag">${lesson.theme}</span><h2><a href="#lesson/${lesson.id}">${lesson.title}</a></h2><p class="note-preview">${escapeHTML(state.notes[lesson.id])}</p><a class="text-link" href="#lesson/${lesson.id}">Open lesson to edit ${icon('right',16)}</a></article>`).join('')}</div>
    ${lessons.length ? '' : empty('Open a lesson to write your first note.')}`;
}

function quizzes() {
  return `${pageHeading('My learning','Knowledge quizzes','Test your understanding and read the reasoning behind each answer.')}
    <div class="card-grid">${chronological.map(lesson => {
      const score = state.quizzes[lesson.id];
      return `<article class="panel content-card"><span class="tag">${lesson.theme}</span><h2><a href="#quiz/${lesson.id}">${lesson.name}</a></h2><p>${lesson.quiz.length} questions${score ? ` · Latest score ${score.correct}/${score.total}` : ''}</p><a class="text-link" href="#quiz/${lesson.id}">${score ? 'Retake quiz' : 'Start quiz'} ${icon('right',16)}</a></article>`;
    }).join('')}</div>`;
}

function quizPage(lesson) {
  const session = quizSession;
  const [question, answers, correct, explanation] = lesson.quiz[session.index];
  const last = session.index === lesson.quiz.length - 1;
  return `<a class="text-link back" href="#quizzes">${icon('left',17)} All quizzes</a>
    ${pageHeading('Knowledge quiz',lesson.name,lesson.title)}
    <div class="panel reading quiz-panel">${session.finished ? `<h2 tabindex="-1" id="quiz-step">You scored ${session.score} out of ${lesson.quiz.length}</h2><p>${session.saved ? 'Your latest score is recorded in Learning Progress.' : 'This attempt could not be saved on this device.'}</p><div class="reading-actions"><button class="button secondary" data-action="retry-quiz">Try again</button>${link('lesson/' + lesson.id,'Review lesson')}</div>` : `
      <p class="eyebrow">Question ${session.index + 1} of ${lesson.quiz.length}</p><h2 tabindex="-1" id="quiz-step">${question}</h2>
      <div class="quiz-answers">${answers.map((answer,index) => `<button class="answer ${session.selected !== null ? (index === correct ? 'correct' : index === session.selected ? 'incorrect' : '') : ''}" data-action="answer" data-index="${index}" ${session.selected !== null ? 'disabled' : ''}><span>${String.fromCharCode(65 + index)}</span>${answer}</button>`).join('')}</div>
      ${session.selected === null ? '' : `<div class="reflection" aria-live="polite" tabindex="-1" id="quiz-feedback"><h3>${session.selected === correct ? 'Correct' : 'Review the answer'}</h3><p>${explanation}</p></div><button class="button primary" data-action="next-question">${last ? 'See score' : 'Next question'} ${icon('right',17)}</button>`}
    `}</div>`;
}

function progressPage() {
  const scores = knownQuizScores();
  const total = scores.reduce((sum, score) => sum + score.total, 0);
  const correct = scores.reduce((sum, score) => sum + score.correct, 0);
  return `${pageHeading('My learning','Learning progress','See what you’ve finished and where to pick up your studies.')}
    <div class="stat-grid">${[['book',knownCompleted() + ' / ' + LESSONS.length,'Lessons complete'],['quiz',scores.length,'Quizzes taken'],['chart',total ? Math.round(correct / total * 100) + '%' : '—','Latest quiz accuracy'],['note',knownNotes().length,'Personal notes']].map(([symbol,value,label]) => `<article class="panel stat"><span class="tile-icon">${icon(symbol)}</span><strong>${value}</strong><span>${label}</span></article>`).join('')}</div>
    <section class="panel reading"><h2>Study by era</h2>${ERAS.map(era => {
      const group = LESSONS.filter(lesson => lesson.era === era);
      const count = group.filter(lesson => state.completed.includes(lesson.id)).length;
      return group.length ? `<div class="era-progress"><span>${era}</span><progress value="${count}" max="${group.length}" aria-label="${era} lesson progress"></progress><strong>${count}/${group.length}</strong></div>` : '';
    }).join('')}</section>
    <section class="panel reading"><h2>Completed lessons</h2>${knownCompleted() ? relatedLinks(chronological.filter(lesson => state.completed.includes(lesson.id)).map(lesson => lesson.id)) : '<p>Completed lessons will appear here.</p>'}</section>`;
}

function settingsPage() {
  return `${pageHeading('My learning','Settings & backup','Manage your appearance and keep a copy of your study data.')}
    <section class="panel reading"><h2>Appearance</h2><p>Choose the mode you prefer for reading.</p><button class="button secondary theme-button" data-action="theme"></button></section>
    <section class="panel reading"><h2>Back up your studies</h2><p>Notes, bookmarks, quiz scores, and progress stay in this app on this device. Export a JSON backup to Files before changing devices or clearing website data.</p>
    <p>Restoring a backup replaces the study data currently in this app. Export a copy first if you want to keep it.</p>
    <div class="reading-actions"><button class="button primary" data-action="export">${icon('download',17)} Export backup</button><button class="button secondary" data-action="choose-backup">${icon('upload',17)} Restore backup</button><input type="file" id="backup-file" accept=".json,application/json" hidden></div>
    <p id="backup-status" class="form-status" aria-live="polite"></p>${storageIssue ? '<p class="form-status">The app had trouble reading or writing browser storage.</p>' : ''}</section>
    <section class="panel reading"><h2>Install on iPhone</h2><p>Open the published site in Safari. Tap Share, then Add to Home Screen. Turn on Open as Web App if that switch appears, then tap Add. Open the Home Screen app once while you’re online and wait for “Available offline” in the footer.</p></section>`;
}

function missing() {
  return `${pageHeading('Study space','Page unavailable','Choose another entry from the academy.')} ${link('home','Return to dashboard')}`;
}

function render() {
  const [page,id] = route;
  const lesson = Object.hasOwn(lessonById,id) ? lessonById[id] : null;
  const views = {
    home: dashboard, library: () => library(page), bookmarks: () => library(page),
    philosophers: philosopherIndex, schools: () => glossary(page), concepts: () => glossary(page),
    school: () => glossaryDetail(page,id), concept: () => glossaryDetail(page,id), timeline: historicalTimeline,
    philosopher: () => lesson ? philosopher(lesson) : missing(), lesson: () => lesson ? lessonPage(lesson) : missing(),
    quizzes, quiz: () => lesson ? quizPage(lesson) : missing(), notes: notesPage, progress: progressPage, settings: settingsPage
  };
  renderNavigation(page);
  main.innerHTML = Object.hasOwn(views,page) ? views[page]() : missing();
  updateTheme();
  document.title = page === 'home' ? 'Philosophy Academy' : `${main.querySelector('h1').textContent} · Philosophy Academy`;
}

function navigate(initial = false) {
  const raw = location.hash === '#main' ? '' : location.hash.slice(1);
  const next = (raw || 'home').split('/');
  if (route[0] !== next[0]) filters = {era: '', theme: '', status: ''};
  route = next;
  if (overlay.open) overlay.close();
  if (next[0] === 'quiz') quizSession = {index: 0, selected: null, score: 0, finished: false, saved: false};
  if (next[0] === 'lesson' && Object.hasOwn(lessonById,next[1]) && state.last !== next[1]) save({...state,last: next[1]});
  render();
  if (!initial) {
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }
}

const searchItems = [
  ...LESSONS.flatMap(lesson => [
    {category:'Lessons', title:lesson.title, description:lesson.summary, url:'lesson/' + lesson.id, terms:[lesson.name,lesson.era,lesson.theme,lesson.sections,lesson.reading]},
    {category:'Philosophers', title:lesson.name, description:lesson.bio, url:'philosopher/' + lesson.id, terms:[lesson.era,lesson.place,lesson.dates]}
  ]),
  ...SCHOOLS.map(([title,era,description]) => ({category:'Schools', title, description, url:'school/' + slug(title), terms:[era]})),
  ...CONCEPTS.map(([title,theme,description]) => ({category:'Concepts', title, description, url:'concept/' + slug(title), terms:[theme]}))
];
const normalize = value => String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function showDialog(content) {
  focusBeforeDialog = document.activeElement;
  overlay.innerHTML = content;
  overlay.setAttribute('aria-labelledby','dialog-title');
  overlay.showModal();
}

function dialogHeader(title) {
  return `<header class="dialog-header"><h2 id="dialog-title">${title}</h2><button class="icon-button" data-action="close" aria-label="Close dialog">${icon('close')}</button></header>`;
}

function showSearch() {
  if (overlay.open) return;
  searchCategory = 'all';
  showDialog(`${dialogHeader('Search the academy')}<label class="search-field">${icon('search')}<input type="search" id="search-input" placeholder="Try “virtue” or “Kant”" aria-label="Search terms" autofocus></label><div class="pills" id="search-categories" aria-label="Filter search results"></div><p class="search-count" id="search-count" aria-live="polite"></p><div id="search-results"></div>`);
  updateSearch();
  document.querySelector('#search-input').focus();
}

function updateSearch() {
  const query = normalize(document.querySelector('#search-input').value).trim();
  const terms = query.split(/\s+/).filter(Boolean);
  const matches = searchItems.filter(item => (searchCategory === 'all' || searchCategory === item.category) &&
    terms.every(term => normalize([item.title,item.description,item.terms]).includes(term)));
  document.querySelector('#search-categories').innerHTML = ['all','Lessons','Philosophers','Schools','Concepts'].map(category => `<button data-action="search-filter" data-value="${category}" aria-pressed="${category === searchCategory}">${category === 'all' ? 'All' : category}</button>`).join('');
  document.querySelector('#search-count').textContent = `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`;
  document.querySelector('#search-results').innerHTML = matches.map(item => `<a href="#${item.url}" class="search-result"><div><span class="tag">${item.category}</span><strong>${item.title}</strong><span>${item.description}</span></div>${icon('chevron',17)}</a>`).join('');
}

function showMore() {
  showDialog(`${dialogHeader('Study space')}<div class="more-links">${[...sections.flatMap(([, links]) => links), ['settings','settings','Settings & backup']].map(([id,symbol,label]) => `<a href="#${id}">${icon(symbol,19)}${label}${icon('chevron',16)}</a>`).join('')}</div>`);
}

function exportBackup() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'philosophy-academy-backup.json';
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url),15000);
  document.querySelector('#backup-status').textContent = 'Backup prepared. Check your browser’s Downloads or the Files app.';
}

async function prepareBackup(file,status) {
  if (!file) return;
  try {
    if (file.size > 2000000) throw new Error('Choose a backup file smaller than 2 MB.');
    let data;
    try { data = JSON.parse(await file.text()); }
    catch { throw new Error('This file is not valid JSON.'); }
    const backup = validateBackup(data);
    if (!status.isConnected) return;
    showDialog(`${dialogHeader('Restore this backup?')}<p>This will replace the notes, bookmarks, scores, and progress currently on this device.</p><div class="reading-actions"><button class="button secondary" data-action="close">Cancel</button><button class="button primary" id="restore-confirm">Restore backup</button></div>`);
    document.querySelector('#restore-confirm').addEventListener('click', () => {
      if (!save(backup)) return;
      overlay.close();
      render();
      document.querySelector('#backup-status').textContent = 'Backup restored.';
    });
  } catch (error) {
    status.textContent = error.message;
  }
}

function toggleItem(list,id) {
  return list.includes(id) ? list.filter(item => item !== id) : [...list,id];
}

document.addEventListener('click', event => {
  const anchor = event.target.closest('a');
  if (anchor?.classList.contains('skip')) {
    event.preventDefault();
    main.focus();
    return;
  }
  if (anchor && overlay.contains(anchor)) overlay.close();
  if (event.target === overlay) {
    const bounds = overlay.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) overlay.close();
  }
  const control = event.target.closest('button[data-action]');
  if (!control) return;
  const {action,id,value,filter,index} = control.dataset;
  switch (action) {
    case 'theme':
      if (save({...state, theme: state.theme === 'dark' ? 'light' : 'dark'})) updateTheme();
      break;
    case 'search': showSearch(); break;
    case 'more': showMore(); break;
    case 'close': overlay.close(); break;
    case 'filter':
      filters[filter] = value;
      render();
      main.querySelector(`button[data-filter="${filter}"][aria-pressed="true"]`).focus();
      break;
    case 'search-filter':
      searchCategory = value;
      updateSearch();
      overlay.querySelector('button[aria-pressed="true"]').focus();
      break;
    case 'bookmark': {
      if (!save({...state, bookmarks: toggleItem(state.bookmarks,id)})) break;
      const selected = state.bookmarks.includes(id);
      control.setAttribute('aria-pressed',selected);
      if (route[0] === 'lesson') control.innerHTML = `${icon('bookmark',18)} ${selected ? 'Bookmarked' : 'Bookmark'}`;
      if (route[0] === 'bookmarks') {
        render();
        (main.querySelector('.bookmark-button') || main).focus();
      }
      notify(selected ? 'Lesson bookmarked' : 'Bookmark removed');
      break;
    }
    case 'complete': {
      if (!save({...state, completed: toggleItem(state.completed,id)})) break;
      const selected = state.completed.includes(id);
      control.classList.toggle('primary',!selected);
      control.classList.toggle('secondary',selected);
      control.setAttribute('aria-pressed',selected);
      control.innerHTML = `${icon('check',18)} ${selected ? 'Completed · Undo' : 'Mark as complete'}`;
      notify(selected ? 'Lesson completed' : 'Completion undone');
      break;
    }
    case 'answer': {
      if (quizSession.selected !== null) break;
      quizSession.selected = Number(index);
      const correct = lessonById[route[1]].quiz[quizSession.index][2];
      quizSession.score += Number(quizSession.selected === correct);
      render();
      document.querySelector('#quiz-feedback').focus();
      break;
    }
    case 'next-question': {
      const lesson = lessonById[route[1]];
      if (quizSession.index + 1 === lesson.quiz.length) {
        quizSession.finished = true;
        quizSession.saved = save({...state, quizzes: {...state.quizzes,[lesson.id]: {correct: quizSession.score,total: lesson.quiz.length}}});
      } else {
        quizSession.index += 1;
        quizSession.selected = null;
      }
      render();
      document.querySelector('#quiz-step').focus();
      break;
    }
    case 'retry-quiz':
      quizSession = {index: 0, selected: null, score: 0, finished: false, saved: false};
      render();
      document.querySelector('#quiz-step').focus();
      break;
    case 'export': exportBackup(); break;
    case 'choose-backup': document.querySelector('#backup-file').click(); break;
  }
});

document.addEventListener('input', event => {
  if (event.target.id === 'search-input') updateSearch();
});

document.addEventListener('change', event => {
  const input = event.target;
  if (input.id === 'backup-file') {
    prepareBackup(input.files[0],document.querySelector('#backup-status'));
    input.value = '';
  } else if (input.matches('select[data-filter]')) {
    const filter = input.dataset.filter;
    filters[filter] = input.value;
    render();
    main.querySelector(`select[data-filter="${filter}"]`).focus();
  }
});

document.addEventListener('submit', event => {
  const form = event.target;
  if (form.id !== 'note-form') return;
  event.preventDefault();
  const note = form.querySelector('textarea').value.trim();
  const notes = {...state.notes};
  if (note) notes[form.dataset.id] = note;
  else delete notes[form.dataset.id];
  if (save({...state,notes})) form.querySelector('.form-status').textContent = note ? 'Note saved on this device.' : 'Note cleared.';
});

document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    showSearch();
  }
});
overlay.addEventListener('close', () => {
  if (overlay.contains(document.activeElement) || document.activeElement === document.body || document.activeElement === focusBeforeDialog) {
    if (focusBeforeDialog?.isConnected) focusBeforeDialog.focus();
  }
});
window.addEventListener('hashchange', () => navigate());
navigate(true);

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then(() => navigator.serviceWorker.ready).then(() => {
    offlineReady = true;
    updateOfflineStatus();
  }).catch(() => {
    if (navigator.onLine) offlineStatus.textContent = 'Offline setup unavailable';
  });
} else if (navigator.onLine) {
  offlineStatus.textContent = 'Offline setup unavailable';
}
