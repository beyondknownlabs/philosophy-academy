'use strict';

let cardFilters = {};
let reviewSession;
let historyLimit = 30;

function cardButton(action, label, extra = '', style = 'secondary') {
  return `<button type="button" class="button ${style}" data-action="${action}" ${extra}>${label}</button>`;
}

function flashcardNavigation(active) {
  const entries = [['flashcards','Review'],['card-library','Card library'],['card-stats','Statistics']];
  return `<nav class="browse-links" aria-label="Flashcard navigation">${entries.map(([page,label]) =>
    `<a href="#${page}" ${page === active ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>`;
}

function flashcardHeader(page, title, text) {
  return pageHeading('My learning', title, text) + flashcardNavigation(page);
}

function flashcardFilterBar() {
  const values = items => items.map(item => [item, item]);
  const choices = [
    ['person', 'Philosopher', profiles.map(profile => [profile.id, profile.main.name]).sort((a,b) => a[1].localeCompare(b[1]))],
    ['lesson', 'Lesson', chronological.map(lesson => [lesson.id, lesson.title])],
    ['era', 'Era', values(ERAS)],
    ['level', 'Level', values(LEVELS)],
    ['branch', 'Branch', values([...new Set(lessons.map(branchFor))].sort())]
  ];
  return `<div class="flashcard-filters">${choices.map(([field, label, options]) =>
    `<div><label for="cards-filter-${field}">${label}</label><select id="cards-filter-${field}" data-card-filter="${field}">
      <option value="">All</option>${options.map(([id, title]) =>
        `<option value="${escapeHTML(id)}" ${cardFilters[field] === id ? 'selected' : ''}>${escapeHTML(title)}</option>`).join('')}
    </select></div>`).join('')}</div><div class="reading-actions">${cardButton('clear-card-filters', 'Clear filters')}</div>`;
}

function filteredFlashcards() {
  return flashcards.filter(card => {
    const lesson = lessonById[card.lessonId];
    return (!cardFilters.person || cardFilters.person === profileById.get(lesson.id).id) &&
      (!cardFilters.lesson || cardFilters.lesson === lesson.id) && (!cardFilters.era || cardFilters.era === lesson.era) &&
      (!cardFilters.level || cardFilters.level === lessonLevel(lesson)) && (!cardFilters.branch || cardFilters.branch === branchFor(lesson));
  });
}

function dailyCardCounts(totals, now) {
  const fresh = Math.min(totals.new, remainingNewCards(state.flashcards, now));
  const waiting = totals.dueToday - totals.dueNow;
  return `<div class="flash-metrics">
    <div><strong>${totals.dueToday}</strong><span>Due today</span></div>
    <div><strong>${totals.overdue}</strong><span>Overdue</span></div>
    <div><strong>${fresh}</strong><span>New available</span></div>
  </div>${waiting ? `<p>${waiting} ${waiting === 1 ? 'card becomes' : 'cards become'} ready later today.</p>` : ''}`;
}

function refreshDueCounters() {
  if (document.hidden) return;
  const counts = main.querySelector('#daily-card-counts');
  const dashboard = main.querySelector('.dashboard-card-due strong');
  const now = new Date();
  if (counts) counts.innerHTML = dailyCardCounts(cardTotals(filteredFlashcards(), state.flashcards.schedule, now), now);
  if (dashboard) dashboard.textContent = cardTotals(flashcards, state.flashcards.schedule, now).dueToday;
}

function flashcardHome() {
  const now = new Date();
  const deck = filteredFlashcards();
  const totals = cardTotals(deck, state.flashcards.schedule, now);
  return `${flashcardHeader('flashcards','Flashcards','Review what is due, then introduce a few new cards.')}
    <section class="panel reading flashcard-panel"><h2>Daily review</h2>
      <div id="daily-card-counts">${dailyCardCounts(totals, now)}</div>
      <div class="reading-actions">${cardButton('start-card-review', 'Start daily review', 'data-value="daily"', 'primary')}</div>
      <h3>Extra practice</h3><p>Revisit seen cards without changing their schedule.</p>
      <div class="reading-actions">
        ${cardButton('start-card-review', 'Difficult cards (' + totals.difficult + ')', 'data-value="difficult"')}
        ${cardButton('start-card-review', 'Practice matching cards', 'data-value="practice"')}
      </div>
    </section>
    <section class="panel reading"><h2>Filter your review</h2>${flashcardFilterBar()}<p>${deck.length} matching ${deck.length === 1 ? 'card' : 'cards'}.</p></section>
    <section class="panel reading"><h2>Review settings</h2>
      <form id="card-settings-form" class="lesson-editor">
        <label for="card-new-limit">New cards per day</label>
        <input id="card-new-limit" type="number" inputmode="numeric" min="0" max="100" step="1" required value="${state.flashcards.newLimit}">
        <p>The limit is shared across all daily reviews. Set it to 0 to pause new cards.</p>
        <button class="button secondary" type="submit">Save review settings</button>
        <p id="review-settings-status" class="form-status" aria-live="polite"></p>
      </form>
    </section>`;
}

function cardLibrary() {
  const deck = filteredFlashcards();
  return `${flashcardHeader('card-library','Card library','Browse lesson cards and create your own prompts.')}
    <div class="reading-actions">${link('card-edit' + (cardFilters.lesson ? '/' + cardFilters.lesson : ''), 'Create flashcard', true)}</div>
    <details class="panel reading"><summary>Filter cards</summary>${flashcardFilterBar()}</details>
    <div class="card-grid">${deck.map(card => `<article class="panel content-card flash-card-list-item">
      <span class="tag">${card.source === 'custom' ? 'Personal' : card.source === 'quiz' ? 'From lesson quiz' : 'Built-in'}</span>
      <h2>${escapeHTML(card.question)}</h2>
      <p><a href="#lesson/${card.lessonId}">${escapeHTML(lessonById[card.lessonId].title)}</a></p>
      <details><summary>Show answer</summary><p class="lesson-copy">${escapeHTML(card.answer)}</p></details>
      ${card.source === 'custom' ? `<div class="reading-actions flashcard-card-actions"><a class="button secondary" href="#card-edit/${card.id}">Edit card</a>${cardButton('delete-card', 'Delete card', `data-id="${card.id}"`)}</div>` : ''}
    </article>`).join('')}</div>${deck.length ? '' : empty('No cards match these filters.')}`;
}

function cardEditor(id) {
  const card = state.flashcards.custom.find(entry => entry.id === id);
  if (id?.includes(':') && (!card || !lessonById[card.lessonId])) return missing();
  const selectedId = card?.lessonId || id || cardFilters.lesson;
  return `<a class="text-link back" href="#card-library">${icon('left',17)} Card library</a>
    ${pageHeading('My learning', card ? 'Edit flashcard' : 'Create flashcard', 'Write one prompt and a focused answer.')}
    <form class="panel reading lesson-editor" id="custom-card-form" ${card ? `data-id="${card.id}"` : ''}>
      ${card ? `<p>Lesson · ${escapeHTML(lessonById[card.lessonId].title)}</p>` :
        `<label for="custom-card-lesson">Lesson</label><select id="custom-card-lesson" name="lesson" required>
          <option value="">Choose a lesson</option>${chronological.map(lesson => `<option value="${lesson.id}" ${selectedId === lesson.id ? 'selected' : ''}>${escapeHTML(lesson.title)}</option>`).join('')}
        </select>`}
      <label for="custom-card-question">Question</label>
      <textarea id="custom-card-question" name="question" rows="3" maxlength="1500" required>${escapeHTML(card?.question || '')}</textarea>
      <label for="custom-card-answer">Answer</label>
      <textarea id="custom-card-answer" name="answer" rows="5" maxlength="6000" required>${escapeHTML(card?.answer || '')}</textarea>
      <div class="reading-actions"><button type="submit" class="button primary">Save flashcard</button><a class="button secondary" href="#card-library">Cancel</a></div>
      <p id="custom-card-status" class="form-status" aria-live="polite"></p>
    </form>`;
}

function saveCustomFlashcard(form) {
  const status = document.querySelector('#custom-card-status');
  const fields = new FormData(form);
  const prior = state.flashcards.custom.find(card => card.id === form.dataset.id);
  const lessonId = prior?.lessonId || fields.get('lesson');
  const question = fields.get('question').trim();
  const answer = fields.get('answer').trim();
  if (!lessonById[lessonId] || !questionKey(question) || !answer) {
    status.textContent = 'Choose a lesson and enter a question and answer.';
    return;
  }
  if (question.length > 1500 || answer.length > 6000) {
    status.textContent = 'Use up to 1,500 characters for the question and 6,000 for the answer.';
    return;
  }
  if (duplicateQuestion(flashcards, lessonId, question, prior?.id)) {
    status.textContent = 'A flashcard with that question already exists for this lesson.';
    return;
  }
  const id = prior?.id || lessonId + ':custom:' + [...crypto.getRandomValues(new Uint8Array(16))].map(byte => byte.toString(16).padStart(2,'0')).join('');
  const card = {id, lessonId, question, answer};
  const custom = prior ? state.flashcards.custom.map(entry => entry.id === id ? card : entry) : [...state.flashcards.custom, card];
  if (save({...state, flashcards: {...state.flashcards, custom}})) {
    cardFilters = {lesson: lessonId};
    location.hash = 'card-library';
    notify('Flashcard saved.');
  }
}

function deleteCustomFlashcard(id) {
  const card = state.flashcards.custom.find(entry => entry.id === id);
  if (!card) return;
  showDialog(`${dialogHeader('Delete flashcard?')}<p>${escapeHTML(card.question)}</p><p>This removes the personal card from your deck. Past ratings stay in your review history.</p>
    <div class="reading-actions"><button class="button secondary" data-action="close" autofocus>Cancel</button><button class="button primary" id="delete-card-confirm">Delete flashcard</button></div>`);
  document.querySelector('#delete-card-confirm').addEventListener('click', () => {
    const { [id]: removed, ...schedule } = state.flashcards.schedule;
    const custom = state.flashcards.custom.filter(entry => entry.id !== id);
    if (!save({...state, flashcards: {...state.flashcards, custom, schedule}})) return;
    overlay.close();
    render();
    main.focus();
    notify('Flashcard deleted.');
  });
}

function startFlashcardReview(mode) {
  if (!['daily', 'difficult', 'practice'].includes(mode)) return;
  const queue = makeReviewQueue(filteredFlashcards(), state.flashcards, mode, new Date()).map(card => card.id);
  reviewSession = {mode, queue, index: 0, revealed: false, results: []};
  if (location.hash === '#card-review') {
    render();
    window.scrollTo(0, 0);
    main.focus();
  } else location.hash = 'card-review';
}

function endFlashcardReview() {
  if (!reviewSession) return;
  reviewSession.ended = true;
  reviewSession.index = reviewSession.queue.length;
  render();
  window.scrollTo(0, 0);
  main.focus();
}

function currentReviewCard() {
  return flashcardById.get(reviewSession?.queue[reviewSession.index]);
}

function reviewInterval(previous, rating, now) {
  const progress = scheduleCard(previous, rating, now);
  if (progress.at !== null) return Math.round((progress.at - now.getTime()) / MINUTE) + ' min';
  return progress.interval + (progress.interval === 1 ? ' day' : ' days');
}

function reviewPage() {
  if (!reviewSession) return flashcardHome();
  const {mode, index, queue, results, revealed, ended} = reviewSession;
  const names = {daily: 'Daily review', difficult: 'Difficult cards', practice: 'Flashcard practice'};
  const card = currentReviewCard();
  if (!card) {
    const again = results.filter(result => result.rating === 'again').length;
    const countingNew = results.filter(result => result.kind === 'new').length;
    const finished = results.length > 0;
    return `${pageHeading('Flashcards', finished || ended ? 'Session complete' : 'No cards ready',
      finished ? names[mode] : ended ? 'No cards were rated.' : mode === 'daily' ? 'Check back for scheduled reviews, change your filters, or adjust your daily limit.' : 'No seen cards match this practice mode and these filters.')}
      ${finished ? `<section class="panel reading">
        <h2>Session summary</h2><p>${results.length} ${results.length === 1 ? 'card rated' : 'cards rated'}${mode === 'daily' ? ` · ${countingNew} new` : ''}.</p>
        <div class="flash-metrics flash-ratings-summary">${CARD_RATINGS.map(rating =>
          `<div><strong>${results.filter(result => result.rating === rating).length}</strong><span>${rating}</span></div>`).join('')}</div>
        ${mode === 'daily' && again ? '<p>Cards rated Again come back after 10 minutes.</p>' : ''}
        ${mode !== 'daily' ? '<p>Your review schedule is unchanged.</p>' : ''}
      </section>` : ''}
      ${link('flashcards','Back to flashcards',true)}`;
  }

  const lesson = lessonById[card.lessonId];
  const progress = state.flashcards.schedule[card.id];
  const now = new Date();
  const status = dueStatus(progress, now);
  const cardStatus = !progress ? 'New' : status.overdue ? 'Overdue' : progress.phase === 'learning' ? 'Learning' : 'Review';
  return `${pageHeading('Flashcards', names[mode], mode === 'daily' ? 'Recall the answer before you reveal it, then rate your recall.' : 'Practice freely without changing the next review date.')}
    <section class="panel reading review-panel">
      <div class="review-counter"><p>Card ${index + 1} of ${queue.length}</p><p>${cardStatus}</p></div>
      <progress value="${index}" max="${queue.length}" aria-label="Cards rated this session"></progress>
      <a class="text-link" href="#lesson/${lesson.id}">${escapeHTML(lesson.title)} ${icon('right',16)}</a>
      ${revealed ? `<div class="review-face"><h2>${escapeHTML(card.question)}</h2><div class="review-answer"><p class="eyebrow">Answer</p>
        <p id="revealed-card-answer" tabindex="-1" class="lesson-copy">${escapeHTML(card.answer)}</p></div></div>
        <div class="review-ratings" aria-label="Rate your recall">${CARD_RATINGS.map(rating =>
          `<button type="button" class="button ${rating === 'good' ? 'primary' : 'secondary'}" data-action="rate-card" data-value="${rating}" data-id="${card.id}"><span>${rating}</span>${mode === 'daily' ? `<small>${reviewInterval(progress, rating, now)}</small>` : ''}</button>`).join('')}</div>` :
        `<button type="button" class="review-face review-reveal" data-action="reveal-card"><span class="review-question">${escapeHTML(card.question)}</span><span class="text-link">Tap to reveal ${icon('chevron',16)}</span></button>`}
    </section>
    ${cardButton('end-card-review', 'End session')}`;
}

function rateFlashcard(id, rating) {
  if (!CARD_RATINGS.includes(rating) || !reviewSession?.revealed || currentReviewCard()?.id !== id) return;
  const {mode} = reviewSession;
  const now = new Date();
  const progress = state.flashcards.schedule[id];
  if (mode === 'daily' && !progress && remainingNewCards(state.flashcards, now) === 0) {
    reviewSession.index = reviewSession.queue.length;
  } else {
    const flashcardState = recordCardReview(state.flashcards, id, rating, mode, now);
    if (!save({...state, flashcards: flashcardState})) return;
    reviewSession.results.push({rating, kind: flashcardState.history.at(-1)[4]});
    reviewSession.index += 1;
  }
  reviewSession.revealed = false;
  render();
  const focus = main.querySelector('.review-reveal') || main;
  window.scrollTo(0, 0);
  focus.focus({preventScroll: true});
}

function flashcardStats() {
  const now = new Date();
  const {schedule, history} = state.flashcards;
  const totals = cardTotals(flashcards, schedule, now);
  const {accuracy, current, longest} = flashcardHistoryStats(history, now);
  const groupBy = getName => {
    const rows = new Map();
    for (const card of flashcards) {
      const name = getName(lessonById[card.lessonId]);
      if (!rows.has(name)) rows.set(name, []);
      rows.get(name).push(card);
    }
    return rows;
  };
  const distribution = rows => `<ul class="related-list flashcard-distribution">${[...rows].sort(([a],[b]) => a.localeCompare(b)).map(([title,deck]) => {
    const stats = cardTotals(deck, schedule, now);
    return `<li><strong>${escapeHTML(title)}</strong><span>${stats.review}/${deck.length} in review · ${stats.learning} learning · ${stats.dueToday} due today</span>
      <progress value="${stats.review}" max="${deck.length}" aria-label="${escapeHTML(title)} flashcards in review"></progress></li>`;
  }).join('')}</ul>`;
  const topics = [...groupBy(lesson => lesson.title)].map(([title,cards]) => [title,cards.filter(card => isDifficult(schedule[card.id])).length])
    .filter(([, count]) => count).sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const summary = [[flashcards.length, 'Total cards'], [totals.dueToday, 'Due today'], [totals.new, 'New'], [totals.learning, 'Learning'],
    [totals.review, 'In review'], [accuracy === null ? '—' : accuracy + '%', 'Recall accuracy'], [current, 'Current streak (days)'], [longest, 'Best streak (days)']];
  const entries = history.slice(-historyLimit).reverse();
  return `${flashcardHeader('card-stats','Flashcard statistics','Track recall, daily practice, and progress across the library.')}
    <div class="flash-stat-grid">${summary.map(([value,label]) => `<article class="panel stat"><strong>${value}</strong><span>${label}</span></article>`).join('')}</div>
    <section class="panel reading"><h2>Difficult topics</h2>${topics.length ? `<ul class="related-list flashcard-distribution">${topics.map(([title,count]) =>
      `<li><strong>${escapeHTML(title)}</strong><span>${count} difficult ${count === 1 ? 'card' : 'cards'}</span></li>`).join('')}</ul>` : '<p>Cards appear here after you rate them Again or Hard in daily review.</p>'}</section>
    <section class="panel reading"><details><summary>Progress by philosopher</summary>${distribution(groupBy(lesson => profileById.get(lesson.id).main.name))}</details>
    <details><summary>Progress by philosophical branch</summary>${distribution(groupBy(branchFor))}</details></section>
    <section class="panel reading"><h2>Review history</h2><p>Recall accuracy uses scheduled attempts on previously seen cards. Hard, Good, and Easy count as recalled.</p>
      ${entries.length ? `<ul class="related-list flashcard-distribution">${entries.map(([id,,day,rating,kind]) => {
        const card = flashcardById.get(id);
        const title = card?.question || lessonById[id.split(':')[0]]?.title || 'Unavailable card';
        return `<li><strong>${escapeHTML(title)}</strong><span>${escapeHTML(day)} · ${rating} · ${kind === 'new' ? 'first rating' : kind}</span></li>`;
      }).join('')}</ul>` : '<p>Your ratings will appear here.</p>'}
      ${history.length > historyLimit ? cardButton('more-card-history','Show more history') : ''}
    </section>`;
}

function saveReviewSettings() {
  const input = document.querySelector('#card-new-limit');
  const limit = input.valueAsNumber;
  if (!Number.isInteger(limit) || limit < 0 || limit > 100) return;
  if (save({...state, flashcards: {...state.flashcards, newLimit: limit}})) {
    render();
    document.querySelector('#review-settings-status').textContent = 'Daily limit saved.';
    document.querySelector('#card-new-limit').focus({preventScroll: true});
  }
}
