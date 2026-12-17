(() => {
  const normalize = (answer) => answer.normalize('NFKC').toLowerCase()
    .replace(/[‘’]/g, "'").trim().replace(/[.,!?;:]+$/u, '').replace(/\s+/g, ' ');

  function storageKey(section, field) {
    return field.dataset.ariaId
      ? `${location.pathname.split('/').pop().split('.')[0]}_${field.dataset.ariaId}`
      : `adt-practice:${section.dataset.sectionId}:${field.id}`;
  }

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch { /* The current answer stays on screen. */ }
  }

  function setResult(field, state, message) {
    const feedback = document.getElementById(`${field.id}-feedback`);
    field.setAttribute('aria-invalid', String(state === 'error'));
    field.dataset.result = state;
    feedback.dataset.state = state;
    feedback.textContent = message;
  }

  function register(section, handlers) {
    if (window.adtRegisterCustomActivity) {
      window.adtRegisterCustomActivity(section, handlers);
    } else {
      (window.__adtPendingCustomActivities ??= []).push({ section, handlers });
    }
  }

  function initializePractice(root) {
    const section = root.closest('section');
    const fields = Array.from(root.querySelectorAll('[data-adt-answer]'));
    const status = root.querySelector('[data-adt-status]');
    const model = root.querySelector('[data-adt-model]');
    const studentReview = root.querySelector('[data-adt-reviewed]');
    const responseFields = fields.filter((field) => !field.dataset.adtAnswer);
    let complete = false;

    fields.forEach((field) => {
      const key = storageKey(section, field);
      const stored = read(key);
      if (stored !== null) field.value = stored;
      const feedback = document.createElement('span');
      feedback.id = `${field.id}-feedback`;
      feedback.className = 'adt-field-feedback';
      field.insertAdjacentElement('afterend', feedback);
      field.setAttribute('aria-describedby', [field.getAttribute('aria-describedby'), feedback.id].filter(Boolean).join(' '));
      field.addEventListener('input', () => {
        save(key, field.value);
        setResult(field, '', '');
        complete = false;
        if (studentReview) studentReview.checked = false;
        status.textContent = '';
        section.dispatchEvent(new Event('adt:activity-edited'));
      });
    });
    studentReview?.addEventListener('change', () => {
      complete = false;
      section.dispatchEvent(new Event('adt:activity-edited'));
    });

    function validate() {
      let firstProblem;
      fields.forEach((field) => {
        const answer = normalize(field.value.trim());
        const accepted = field.dataset.adtAnswer.split('|').filter(Boolean).map(normalize);
        if (!answer || (accepted.length > 0 && !accepted.includes(answer))) {
          firstProblem ??= field;
          setResult(field, 'error', answer ? 'Try again. Check the prompt and source.' : 'Enter an answer.');
        } else if (accepted.length) {
          setResult(field, 'correct', 'Correct.');
        } else {
          setResult(field, '', 'Response recorded.');
        }
      });
      const responsesReady = responseFields.every((field) => field.value.trim().length > 0);
      if (model) model.hidden = !responsesReady;
      if (firstProblem) {
        complete = false;
        status.textContent = 'Review the marked fields. Your answers are still here.';
        firstProblem.focus();
      } else if (studentReview && !studentReview.checked) {
        complete = false;
        status.textContent = 'Use the guide to review your written responses, then mark them as reviewed.';
        const guide = model.querySelector('details');
        if (!guide.open) {
          guide.open = true;
          guide.querySelector('summary').focus();
        } else {
          studentReview.focus();
        }
      } else {
        complete = true;
        status.textContent = studentReview ? 'Review complete.' : 'All answers are correct.';
      }
      return complete;
    }

    if (root === section) register(section, { validate, isComplete: () => complete });
    return { validate, isComplete: () => complete };
  }

  function initializeWordSearch(section) {
    const grid = section.querySelector('[role="grid"]');
    const rows = Array.from(grid.querySelectorAll('[role="row"]'), (row) => Array.from(row.querySelectorAll('.adt-cell')));
    const entries = Array.from(section.querySelectorAll('[data-word]'));
    const words = new Map(entries.map((entry) => [entry.dataset.word, entry]));
    const status = section.querySelector('#adt-word-status');
    const foundList = section.querySelector('#adt-found-list');
    const count = section.querySelector('#adt-word-count');
    const modes = Array.from(section.querySelectorAll('[data-word-mode]'));
    const key = `adt-word-search:${section.dataset.sectionId}`;
    const found = new Set((read(key) || '').split(',').filter((word) => words.has(word)));
    const vocabulary = initializePractice(section.querySelector('[data-adt-practice]'));
    let start = null;
    let active = rows[0][0];

    function announce(message) {
      status.textContent = message;
      status.hidden = false;
    }

    function moveFocus(cell, reveal = true) {
      active.tabIndex = -1;
      active = cell;
      active.tabIndex = 0;
      active.focus({ preventScroll: true });
      if (!reveal) return;
      const bounds = cell.getBoundingClientRect();
      const gridBounds = grid.parentElement.getBoundingClientRect();
      const dock = document.querySelector('#nav-container button[title="Submit"], #nav-container button[title="Next"]');
      const bottom = dock && !dock.closest('[aria-hidden="true"]') ? dock.getBoundingClientRect().top : window.innerHeight;
      if (bounds.left < gridBounds.left || bounds.right > gridBounds.right || bounds.top < 0 || bounds.bottom > bottom) {
        cell.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }

    function clearStart() {
      if (start) start.setAttribute('aria-pressed', 'false');
      start = null;
    }

    function coordinates(cell) {
      return [Number(cell.dataset.row), Number(cell.dataset.column)];
    }

    function pathBetween(firstCell, lastCell) {
      const [r1, c1] = coordinates(firstCell);
      const [r2, c2] = coordinates(lastCell);
      const dr = r2 - r1;
      const dc = c2 - c1;
      if ((dr && dc && Math.abs(dr) !== Math.abs(dc)) || (!dr && !dc)) return [];
      return Array.from({ length: Math.max(Math.abs(dr), Math.abs(dc)) + 1 }, (_, i) => (
        rows[r1 + i * Math.sign(dr)][c1 + i * Math.sign(dc)]
      ));
    }

    function updateProgress(revealNew = true) {
      count.textContent = `${found.size} of ${words.size} words found`;
      foundList.hidden = !found.size;
      foundList.replaceChildren(...Array.from(found, (word) => {
        const item = document.createElement('li');
        item.textContent = word[0] + word.slice(1).toLowerCase();
        return item;
      }));
      for (const [word, entry] of words) {
        if (!found.has(word)) continue;
        const [r1, c1, r2, c2] = entry.dataset.path.split(',').map(Number);
        for (const cell of pathBetween(rows[r1][c1], rows[r2][c2])) {
          if (!cell.hasAttribute('data-found')) cell.setAttribute('aria-label', cell.getAttribute('aria-label') + ', part of a found word');
          cell.dataset.found = '';
        }
        entry.querySelector('input').value = word;
        entry.querySelector('[data-clue-state]').textContent = 'Found.';
      }
      if (revealNew && found.size === words.size) section.querySelector('#adt-word-practice').hidden = false;
    }

    function record(word) {
      if (found.has(word)) {
        announce(`${word} was already found. ${count.textContent}.`);
        return;
      }
      found.add(word);
      save(key, Array.from(found).join(','));
      updateProgress();
      announce(`Found ${word}. ${count.textContent}.${found.size === words.size ? ' Continue to Word meanings.' : ''}`);
    }

    function choose(cell) {
      moveFocus(cell, false);
      if (!start) {
        start = cell;
        start.setAttribute('aria-pressed', 'true');
        announce(`First letter selected: ${cell.getAttribute('aria-label')}. Choose the last letter.`);
        return;
      }
      const path = pathBetween(start, cell);
      clearStart();
      const word = path.map((letter) => letter.textContent).join('');
      const backwards = Array.from(word).reverse().join('');
      if (words.has(word)) record(word);
      else if (words.has(backwards)) record(backwards);
      else announce('That selection does not match a target word. Choose the first and last letters of a word in a straight line and try again.');
    }

    grid.addEventListener('click', (event) => {
      const cell = event.target.closest('.adt-cell');
      if (cell) choose(cell);
    });
    grid.addEventListener('keydown', (event) => {
      const cell = event.target.closest('.adt-cell');
      if (!cell || event.altKey || event.metaKey) return;
      const [row, col] = coordinates(cell);
      const movement = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[event.key];
      if (movement) {
        event.preventDefault();
        const next = rows[row + movement[0]]?.[col + movement[1]];
        if (next) moveFocus(next);
      } else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        const nextRow = event.ctrlKey ? (event.key === 'Home' ? 0 : rows.length - 1) : row;
        moveFocus(rows[nextRow][event.key === 'Home' ? 0 : rows[nextRow].length - 1]);
      } else if (event.key === 'Escape' && start) {
        event.preventDefault();
        clearStart();
        announce('Selection cleared.');
      }
    });

    modes.forEach((button) => button.addEventListener('click', () => {
      clearStart();
      const mode = button.dataset.wordMode;
      modes.forEach((modeButton) => {
        const current = modeButton === button;
        modeButton.setAttribute('aria-pressed', String(current));
        document.getElementById(modeButton.getAttribute('aria-controls')).hidden = !current;
      });
      announce(`${mode === 'clues' ? 'Clue mode' : 'Grid mode'}. ${count.textContent}.`);
    }));

    entries.forEach((entry) => {
      const field = entry.querySelector('input');
      const feedback = entry.querySelector('[data-clue-state]');
      entry.addEventListener('submit', (event) => {
        event.preventDefault();
        const answer = normalize(field.value.trim()).toUpperCase();
        field.setAttribute('aria-invalid', String(answer !== entry.dataset.word));
        if (answer === entry.dataset.word) record(answer);
        else {
          feedback.textContent = answer ? 'Try again.' : 'Enter a word.';
          announce(`${feedback.textContent} ${count.textContent}.`);
          field.focus();
        }
      });
      field.addEventListener('input', () => {
        field.removeAttribute('aria-invalid');
        feedback.textContent = found.has(entry.dataset.word) ? 'Found.' : '';
      });
    });
    updateProgress();
    register(section, {
      validate() {
        if (found.size === words.size) return vocabulary.validate();
        announce(`Find all ten target words using either option. ${count.textContent}.`);
        modes.find((button) => button.getAttribute('aria-pressed') === 'true').focus();
        return false;
      },
      isComplete: () => found.size === words.size && vocabulary.isComplete()
    });
  }

  document.querySelectorAll('[data-adt-practice]').forEach((root) => {
    if (root.closest('[data-adt-word-search]')) return;
    const practice = initializePractice(root);
    if (root.hasAttribute('data-adt-follow-up')) root.closest('section').adtFollowUp = practice;
  });
  const wordSearch = document.querySelector('[data-adt-word-search]');
  if (wordSearch) initializeWordSearch(wordSearch);
})();
