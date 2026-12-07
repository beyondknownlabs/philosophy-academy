'use strict';

let importDraft;
let pendingImportFile;

function clearImportPreview() {
  importDraft = undefined;
  pendingImportFile = undefined;
  document.querySelector('#import-preview').replaceChildren();
}

function lessonManagerPage() {
  return `${pageHeading('My learning', 'Manage lessons', 'Edit or export the lessons you’ve imported on this device.')}
    <div class="reading-actions">${link('import', 'Import lesson', true)}<button class="button secondary" data-action="export-library">${icon('download', 17)} Export entire library</button></div>
    <div class="card-grid">${state.importedLessons.map(lesson => `<article class="panel content-card">
      <span class="tag">${escapeHTML(lessonLevel(lesson))}</span>
      <h2><a href="#lesson/${lesson.id}">${escapeHTML(lesson.title)}</a></h2>
      <p>${escapeHTML(lesson.name)} · ${escapeHTML(lesson.theme)}</p>
      <div class="reading-actions lesson-management-actions">
        <a class="button secondary" href="#edit/${lesson.id}">Edit</a>
        <button class="button secondary" data-action="export-lesson" data-id="${lesson.id}">Export</button>
        <button class="button secondary" data-action="delete-lesson" data-id="${lesson.id}">Delete</button>
      </div>
    </article>`).join('')}</div>
    ${state.importedLessons.length ? '' : empty('Your imported lessons will appear here. The built-in lessons are available in the <a href="#library">lesson library</a>.')}`;
}

function importPage() {
  return `<a class="text-link back" href="#manage">${icon('left', 17)} Manage lessons</a>
    ${pageHeading('My learning', 'Import lesson', 'Paste JSON or choose a file from Files. You can review and resolve duplicates before anything is saved.')}
    <section class="panel reading lesson-editor">
      <form id="import-form">
        <label for="import-source">Lesson JSON</label>
        <textarea id="import-source" rows="8" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="Paste a lesson or a collection of lessons"></textarea>
        <div class="reading-actions">
          <button class="button primary" type="submit">Preview import</button>
          <button class="button secondary" type="button" data-action="choose-lessons">${icon('upload', 17)} Choose JSON file</button>
          <input type="file" id="lesson-file" accept=".json,application/json" hidden>
        </div>
        <button class="button secondary" type="button" data-action="download-template">${icon('download',17)} Download example JSON</button>
        <p id="import-status" class="form-status" aria-live="polite"></p>
      </form>
    </section>
    <div id="import-preview"></div>`;
}

async function downloadLessonTemplate() {
  const status = document.querySelector('#import-status');
  try {
    const response = await fetch('./lesson-import-template.json');
    if (!response.ok) throw new Error('The example could not be loaded.');
    downloadJSON('lesson-import-template.json', await response.json());
  } catch {
    status.textContent = 'The example could not be loaded. Open the app online once and try again.';
  }
}

function previewImport(source) {
  clearImportPreview();
  const status = document.querySelector('#import-status');
  try {
    if (new Blob([source]).size > DATA_FILE_LIMIT) throw new Error('Use a JSON file of 10 MB or less.');
    const lessons = readLessonImport(source);
    importDraft = {source, lessons, selections: [], original: state.importedLessons, opened: new Set()};
    status.textContent = '';
    renderImportPreview();
    document.querySelector('#import-preview-title').focus();
  } catch (error) {
    status.textContent = error.message;
  }
}

async function loadImportFile(input) {
  const [file] = input.files;
  const textarea = document.querySelector('#import-source');
  if (!file) return;
  input.value = '';
  clearImportPreview();
  const status = document.querySelector('#import-status');
  if (file.size > DATA_FILE_LIMIT) {
    status.textContent = 'Use a JSON file of 10 MB or less.';
    return;
  }
  const reading = pendingImportFile = Symbol();
  status.textContent = 'Reading the file…';
  try {
    const source = await file.text();
    if (!textarea.isConnected || reading !== pendingImportFile) return;
    textarea.value = source;
    previewImport(source);
  } catch {
    if (reading === pendingImportFile) {
      pendingImportFile = undefined;
      status.textContent = 'The file could not be read.';
    }
  }
}

function renderImportPreview() {
  const {plan} = planLessonImport(importDraft.lessons, state.importedLessons, importDraft.selections);
  const count = new Set(plan.flatMap(entry => entry.result ? [entry.result.id] : [])).size;
  const rows = plan.map(({lesson, candidates, action, result, target}, index) => {
    const option = (value, label) => `<option value="${escapeHTML(value)}" ${value === (target ? action + ':' + target : action) ? 'selected' : ''}>${escapeHTML(label)}</option>`;
    return `<article class="panel reading import-review">
      <p class="tag">${escapeHTML(lessonLevel(lesson))} · ${escapeHTML(lesson.era)}</p>
      <h3>${escapeHTML(lesson.title)}</h3>
      <p>${escapeHTML(lesson.name)} · <code>${lesson.id}</code></p>
      <p>${escapeHTML(lesson.theme)} · ${lesson.minutes} min</p><p>${escapeHTML(lesson.summary)}</p>
      <details data-preview-details="${index}" ${importDraft.opened.has(index) ? 'open' : ''}>
        <summary>Preview lesson content</summary>
        ${lesson.sections.map(([heading, body]) => `<h4>${escapeHTML(heading)}</h4><p class="lesson-copy">${escapeHTML(body)}</p>`).join('')}
        ${lesson.event ? `<h4>Timeline event</h4><p>${escapeHTML(lesson.date)} · ${escapeHTML(lesson.event)}</p>` : ''}
        ${lesson.prompt ? `<h4>Reflection</h4><p>${escapeHTML(lesson.prompt)}</p>` : ''}
        ${[['Primary reading', lesson.reading], ['Related lessons', lesson.related], ['Related philosophers', lesson.relatedPhilosophers], ['Concepts', lesson.concepts]].filter(([, values]) => values.length).map(([title, values]) =>
          `<h4>${title}</h4><ul>${values.map(value => `<li>${escapeHTML(value)}</li>`).join('')}</ul>`).join('')}
        ${lesson.quiz.length ? `<h4>Quiz</h4><ol>${lesson.quiz.map(([question, choices, correct, explanation]) =>
          `<li><strong>${escapeHTML(question)}</strong><ul>${choices.map((choice, index) => `<li>${escapeHTML(choice)}${index === correct ? ' (correct)' : ''}</li>`).join('')}</ul><p>${escapeHTML(explanation)}</p></li>`).join('')}</ol>` : ''}
      </details>
      ${candidates.length ? `<p class="tag">Possible duplicate</p>
        <ul class="import-matches">${candidates.map(entry => `<li>${escapeHTML(entry.lesson.title)} <code>${entry.lesson.id}</code> · ${entry.exactId ? 'Same ID' : 'Similar title'} · ${entry.builtIn ? 'Built-in' : entry.skipped ? 'Earlier row in this file' : 'Personal'}${entry.builtIn || entry.skipped ? '' : `<details><summary>Compare existing content</summary><p>${escapeHTML(entry.lesson.summary)}</p><ul>${entry.lesson.sections.map(([title,body]) => `<li><strong>${escapeHTML(title)}</strong><p class="lesson-copy">${escapeHTML(body)}</p></li>`).join('')}</ul></details>`}</li>`).join('')}</ul>
        <label for="import-choice-${index}">Action for lesson ${index + 1}</label>
        <select id="import-choice-${index}" data-import-choice="${index}">
          ${option('skip', 'Skip this lesson')}${option('copy', 'Keep as a separate lesson')}
          ${candidates.filter(entry => !entry.builtIn && !entry.skipped).map(({lesson}) => option('merge:' + lesson.id, `Merge into ${lesson.title} (${lesson.id})`) + option('replace:' + lesson.id, `Replace ${lesson.title} (${lesson.id})`)).join('')}
        </select>` : ''}
      <p class="import-outcome">${action === 'skip' ? 'Will skip.' : action === 'merge' ? `Will add new sections, references, links, and questions to ${result.id}.` : action === 'replace' ? `Will replace the lesson content under ${result.id} and keep its study history.` : `Will save under the ID ${result.id}.`}</p>
    </article>`;
  }).join('');
  document.querySelector('#import-preview').innerHTML = `<div class="reading import-preview-header">
    <h2 id="import-preview-title" tabindex="-1">Import preview</h2>
    <p>${plan.length} ${plan.length === 1 ? 'lesson' : 'lessons'} reviewed. ${count} ${count === 1 ? 'lesson will' : 'lessons will'} be saved.</p>
    <p>For a match with a built-in lesson, skip it or save the incoming lesson separately. Merge and replace are available for personal lessons.</p>
    </div>${rows}<div class="reading"><button class="button primary" data-action="confirm-import" ${count ? '' : 'disabled'}>Confirm import</button></div>`;
}

function changeImportChoice(select) {
  if (!importDraft) return;
  const index = Number(select.dataset.importChoice);
  const [action, target] = select.value.split(':');
  importDraft.selections[index] = {action, target};
  importDraft.opened = new Set([...document.querySelectorAll('[data-preview-details][open]')].map(details => Number(details.dataset.previewDetails)));
  renderImportPreview();
  document.querySelector(`#import-choice-${index}`)?.focus({preventScroll: true});
}

function confirmLessonImport() {
  const textarea = document.querySelector('#import-source');
  if (!importDraft || importDraft.source !== textarea.value || importDraft.original !== state.importedLessons) {
    previewImport(textarea.value);
    return;
  }
  const {plan, imported} = planLessonImport(importDraft.lessons, state.importedLessons, importDraft.selections);
  const count = new Set(plan.flatMap(entry => entry.result ? [entry.result.id] : [])).size;
  if (!count || !save({...state, importedLessons: imported})) return;
  importDraft = undefined;
  location.hash = 'manage';
  notify(`Import complete. ${count} ${count === 1 ? 'lesson' : 'lessons'} saved.`);
}

function editorField(label, name, value = '', options = {}) {
  const field = options.rows ?
    `<textarea name="${name}" rows="${options.rows}" ${options.required ? 'required' : ''}>${escapeHTML(value)}</textarea>` :
    `<input name="${name}" type="${options.type || 'text'}" value="${escapeHTML(value)}" ${options.required ? 'required' : ''}>`;
  return `<label class="editor-field"><span>${label}</span>${field}</label>`;
}

function editorSelect(label, name, values, current) {
  return `<div class="editor-field"><label for="editor-${name}">${label}</label><select id="editor-${name}" name="${name}">${values.map(value => `<option ${value === current ? 'selected' : ''}>${escapeHTML(value)}</option>`).join('')}</select></div>`;
}

function editorRow(kind, row, index) {
  const isQuiz = kind === 'quiz';
  const [heading = '', body = '', correct = '', explanation = ''] = row || [];
  return `<fieldset class="editor-item" data-editor-row="${kind}" ${index === undefined ? '' : `data-original-row="${index}"`}>
    <legend>${isQuiz ? 'Quiz question' : 'Reading section'}</legend>
    ${editorField(isQuiz ? 'Question' : 'Heading', 'heading', heading, {required:true})}
    ${editorField(isQuiz ? 'Choices (one per line)' : 'Section text', 'body', isQuiz && row ? body.join('\n') : body, {rows: isQuiz ? 3 : 5, required:true})}
    ${isQuiz ? editorField('Correct choice number (starting at 1)', 'correct', row ? correct + 1 : '', {type:'number', required:true}) + editorField('Explanation', 'explanation', explanation, {rows:3, required:true}) : ''}
    <button class="button secondary" type="button" data-action="remove-editor-row">Remove ${isQuiz ? 'question' : 'section'}</button>
  </fieldset>`;
}

function editLessonPage(id) {
  const lesson = state.importedLessons.find(entry => entry.id === id);
  if (!lesson) return missing();
  const profileId = profileById.get(lesson.philosopherId)?.id || '';
  return `<a class="text-link back" href="#manage">${icon('left', 17)} Manage lessons</a>
    ${pageHeading('My learning', 'Edit lesson', lesson.title)}
    <form class="panel reading lesson-editor" id="edit-lesson-form" data-id="${id}">
      <p>Lesson ID <code>${id}</code>. Study history stays with this ID.</p>
      ${editorField('Title', 'title', lesson.title, {required:true})}
      ${editorField('Philosopher name', 'name', lesson.name, {required:true})}
      <div class="editor-grid">
        ${editorSelect('Era', 'era', ERAS, lesson.era)}
        ${editorSelect('Level', 'level', LEVELS, lessonLevel(lesson))}
        ${editorField('Topic', 'theme', lesson.theme, {required:true})}
        ${editorField('Minutes', 'minutes', lesson.minutes, {type:'number', required:true})}
      </div>
      ${editorField('Summary', 'summary', lesson.summary, {rows:3, required:true})}
      <h2>Lesson text</h2>
      <div id="editor-sections">${lesson.sections.map(row => editorRow('sections', row)).join('')}</div>
      <button class="button secondary" type="button" data-action="add-editor-row" data-value="sections">Add section</button>
      ${editorField('Reflection prompt', 'prompt', lesson.prompt, {rows:3})}
      ${editorField('Primary reading references (one per line)', 'reading', lesson.reading.join('\n'), {rows:4})}
      ${editorField('Related lesson IDs (one per line)', 'related', lesson.related.join('\n'), {rows:3})}
      ${editorField('Related philosophers (one name or profile ID per line)', 'relatedPhilosophers', lesson.relatedPhilosophers.join('\n'), {rows:3})}
      ${editorField('Related concepts (one per line)', 'concepts', lesson.concepts.join('\n'), {rows:3})}
      <h2>Quiz</h2>
      <div id="editor-quiz">${lesson.quiz.map((row, index) => editorRow('quiz', row, index)).join('')}</div>
      <button class="button secondary" type="button" data-action="add-editor-row" data-value="quiz">Add question</button>
      <details class="editor-optional"><summary>Philosopher and timeline details</summary>
        <label for="editor-profile">Philosopher profile</label>
        <select id="editor-profile" name="philosopherId"><option value="">Match by name</option>${profiles.filter(profile => builtInIds.has(profile.id)).map(profile =>
          `<option value="${profile.id}" ${profile.id === profileId ? 'selected' : ''}>${escapeHTML(profile.main.name)}</option>`).join('')}</select>
        ${editorField('Philosopher dates', 'dates', lesson.dates)}${editorField('Place', 'place', lesson.place)}${editorField('Biography', 'bio', lesson.bio, {rows:4})}
        ${editorField('Timeline year (negative for BCE)', 'year', lesson.year, {type:'number'})}
        ${editorField('Timeline date label', 'date', lesson.date)}${editorField('Timeline event', 'event', lesson.event)}
      </details>
      <div class="reading-actions"><button class="button primary" type="submit">Save lesson</button><a class="button secondary" href="#manage">Cancel</a></div>
      <p id="edit-lesson-status" class="form-status" aria-live="polite"></p>
    </form>`;
}

function addEditorRow(kind) {
  const list = document.querySelector('#editor-' + kind);
  list.insertAdjacentHTML('beforeend', editorRow(kind));
  list.lastElementChild.querySelector('input').focus();
}

function removeEditorRow(button) {
  const row = button.closest('fieldset');
  const focus = row.nextElementSibling?.querySelector('input') ||
    row.parentElement.nextElementSibling;
  row.remove();
  focus?.focus();
}

function submitLessonEdit(form) {
  const fields = new FormData(form);
  const id = form.dataset.id;
  const value = name => fields.get(name);
  const lines = text => text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const rowValues = (kind, read) => [...form.querySelectorAll(`[data-editor-row="${kind}"]`)].map(row => read(name => row.querySelector(`[name="${name}"]`).value, row.dataset.originalRow));
  const current = state.importedLessons.find(entry => entry.id === id);
  const normalizedLines = (input, saved) => saved && input.replace(/\r\n/g, '\n') === saved.join('\n') ? saved : lines(input);
  const raw = Object.fromEntries(['title', 'name', 'era', 'theme', 'level', 'summary', 'prompt', 'dates', 'place', 'bio', 'date', 'event', 'philosopherId'].map(name => [name, value(name)]));
  const lessonFields = {
    ...raw, id, minutes: Number(value('minutes')),
    year: value('year') ? Number(value('year')) : undefined,
    ...Object.fromEntries(['reading', 'related', 'relatedPhilosophers', 'concepts'].map(name => [name, normalizedLines(value(name), current?.[name])])),
    sections: rowValues('sections', get => [get('heading'), get('body')]),
    quiz: rowValues('quiz', (get, index) => [get('heading'), normalizedLines(get('body'), current?.quiz[index]?.[1]), Number(get('correct')) - 1, get('explanation')])
  };
  const status = document.querySelector('#edit-lesson-status');
  try {
    const lesson = validateLesson(lessonFields, 'Lesson');
    if (!state.importedLessons.some(entry => entry.id === id)) throw new Error('This lesson is no longer on this device.');
    if (!save({...state, importedLessons: state.importedLessons.map(entry => entry.id === id ? lesson : entry)})) return;
    location.hash = 'lesson/' + id;
    notify('Lesson saved.');
  } catch (error) {
    status.textContent = error.message;
  }
}

function deleteLesson(id) {
  const lesson = state.importedLessons.find(entry => entry.id === id);
  if (!lesson) return;
  showDialog(`${dialogHeader('Delete imported lesson?')}
    <p>“${escapeHTML(lesson.title)}” will disappear from your library. Your study history will reconnect if you import a lesson with the same ID.</p>
    <div class="reading-actions"><button class="button secondary" data-action="close" autofocus>Cancel</button><button class="button primary" id="delete-lesson-confirm">Delete lesson</button></div>`);
  document.querySelector('#delete-lesson-confirm').addEventListener('click', () => {
    if (!save({...state, importedLessons: state.importedLessons.filter(entry => entry.id !== id)})) return;
    overlay.close();
    if (route[0] === 'manage') {
      render();
      main.focus();
    } else location.hash = 'manage';
    notify('Imported lesson deleted.');
  });
}
