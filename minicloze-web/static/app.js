const DATA_VERSION = "static-data-20261226-1";
const dataPath = (path) => `${path}?v=${DATA_VERSION}`;

const COURSES = [
  {
    code: "mon-a1",
    label: "Mongolian A1",
    slug: "mongolian-a1",
    baseLanguage: "mon",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/mongolian_a1.json"),
    vocabularyPath: dataPath("/data/mongolian_a1_vocab.json"),
    explanationsPath: dataPath("/data/mongolian_a1_explanations.json"),
    tokensPath: dataPath("/data/mongolian_a1_tokens.json"),
  },
  {
    code: "mon-swadesh",
    label: "Mongolian Swadesh",
    slug: "mongolian-swadesh",
    baseLanguage: "mon",
    sentenceCount: 621,
    corpusPath: dataPath("/data/mongolian_swadesh.json"),
    vocabularyPath: dataPath("/data/mongolian_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/mongolian_swadesh_explanations.json"),
    tokensPath: dataPath("/data/mongolian_swadesh_tokens.json"),
  },
  {
    code: "bod-a1",
    label: "Tibetan A1",
    slug: "tibetan-a1",
    baseLanguage: "bod",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/tibetan_a1.json"),
    vocabularyPath: dataPath("/data/tibetan_a1_vocab.json"),
    explanationsPath: dataPath("/data/tibetan_a1_explanations.json"),
    tokensPath: dataPath("/data/tibetan_a1_tokens.json"),
  },
  {
    code: "bod-swadesh",
    label: "Tibetan Swadesh",
    slug: "tibetan-swadesh",
    baseLanguage: "bod",
    sentenceCount: 621,
    corpusPath: dataPath("/data/tibetan_swadesh.json"),
    vocabularyPath: dataPath("/data/tibetan_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/tibetan_swadesh_explanations.json"),
    tokensPath: dataPath("/data/tibetan_swadesh_tokens.json"),
  },
  {
    code: "tgk-a1",
    label: "Tajik A1",
    slug: "tajik-a1",
    baseLanguage: "tgk",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/tajik_a1.json"),
    vocabularyPath: dataPath("/data/tajik_a1_vocab.json"),
    explanationsPath: dataPath("/data/tajik_a1_explanations.json"),
  },
  {
    code: "tgk-swadesh",
    label: "Tajik Swadesh",
    slug: "tajik-swadesh",
    baseLanguage: "tgk",
    sentenceCount: 621,
    corpusPath: dataPath("/data/tajik_swadesh.json"),
    vocabularyPath: dataPath("/data/tajik_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/tajik_swadesh_explanations.json"),
  },
  {
    code: "tha-a1",
    label: "Thai A1",
    slug: "thai-a1",
    baseLanguage: "tha",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/thai_a1.json"),
    vocabularyPath: dataPath("/data/thai_a1_vocab.json"),
    explanationsPath: dataPath("/data/thai_a1_explanations.json"),
    tokensPath: dataPath("/data/thai_a1_tokens.json"),
  },
  {
    code: "tha-swadesh",
    label: "Thai Swadesh",
    slug: "thai-swadesh",
    baseLanguage: "tha",
    sentenceCount: 621,
    corpusPath: dataPath("/data/thai_swadesh.json"),
    vocabularyPath: dataPath("/data/thai_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/thai_swadesh_explanations.json"),
    tokensPath: dataPath("/data/thai_swadesh_tokens.json"),
  },
  {
    code: "mya-a1",
    label: "Burmese A1",
    slug: "burmese-a1",
    baseLanguage: "mya",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/burmese_a1.json"),
    vocabularyPath: dataPath("/data/burmese_a1_vocab.json"),
    explanationsPath: dataPath("/data/burmese_a1_explanations.json"),
    tokensPath: dataPath("/data/burmese_a1_tokens.json"),
  },
  {
    code: "mya-swadesh",
    label: "Burmese Swadesh",
    slug: "burmese-swadesh",
    baseLanguage: "mya",
    sentenceCount: 621,
    corpusPath: dataPath("/data/burmese_swadesh.json"),
    vocabularyPath: dataPath("/data/burmese_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/burmese_swadesh_explanations.json"),
    tokensPath: dataPath("/data/burmese_swadesh_tokens.json"),
  },
  {
    code: "khm-a1",
    label: "Khmer A1",
    slug: "khmer-a1",
    baseLanguage: "khm",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/khmer_a1.json"),
    vocabularyPath: dataPath("/data/khmer_a1_vocab.json"),
    explanationsPath: dataPath("/data/khmer_a1_explanations.json"),
    tokensPath: dataPath("/data/khmer_a1_tokens.json"),
  },
  {
    code: "khm-swadesh",
    label: "Khmer Swadesh",
    slug: "khmer-swadesh",
    baseLanguage: "khm",
    sentenceCount: 621,
    corpusPath: dataPath("/data/khmer_swadesh.json"),
    vocabularyPath: dataPath("/data/khmer_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/khmer_swadesh_explanations.json"),
    tokensPath: dataPath("/data/khmer_swadesh_tokens.json"),
  },
  {
    code: "amh-a1",
    label: "Amharic A1",
    slug: "amharic-a1",
    baseLanguage: "amh",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/amharic_a1.json"),
    vocabularyPath: dataPath("/data/amharic_a1_vocab.json"),
    explanationsPath: dataPath("/data/amharic_a1_explanations.json"),
    tokensPath: dataPath("/data/amharic_a1_tokens.json"),
  },
  {
    code: "amh-swadesh",
    label: "Amharic Swadesh",
    slug: "amharic-swadesh",
    baseLanguage: "amh",
    sentenceCount: 621,
    corpusPath: dataPath("/data/amharic_swadesh.json"),
    vocabularyPath: dataPath("/data/amharic_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/amharic_swadesh_explanations.json"),
    tokensPath: dataPath("/data/amharic_swadesh_tokens.json"),
  },
  {
    code: "hye-a1",
    label: "Armenian A1",
    slug: "armenian-a1",
    baseLanguage: "hye",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/armenian_a1.json"),
    vocabularyPath: dataPath("/data/armenian_a1_vocab.json"),
    explanationsPath: dataPath("/data/armenian_a1_explanations.json"),
    tokensPath: dataPath("/data/armenian_a1_tokens.json"),
  },
  {
    code: "hye-swadesh",
    label: "Armenian Swadesh",
    slug: "armenian-swadesh",
    baseLanguage: "hye",
    sentenceCount: 621,
    corpusPath: dataPath("/data/armenian_swadesh.json"),
    vocabularyPath: dataPath("/data/armenian_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/armenian_swadesh_explanations.json"),
    tokensPath: dataPath("/data/armenian_swadesh_tokens.json"),
  },
  {
    code: "kat-a1",
    label: "Georgian A1",
    slug: "georgian-a1",
    baseLanguage: "kat",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/georgian_a1.json"),
    vocabularyPath: dataPath("/data/georgian_a1_vocab.json"),
    explanationsPath: dataPath("/data/georgian_a1_explanations.json"),
    tokensPath: dataPath("/data/georgian_a1_tokens.json"),
  },
  {
    code: "kat-swadesh",
    label: "Georgian Swadesh",
    slug: "georgian-swadesh",
    baseLanguage: "kat",
    sentenceCount: 621,
    corpusPath: dataPath("/data/georgian_swadesh.json"),
    vocabularyPath: dataPath("/data/georgian_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/georgian_swadesh_explanations.json"),
    tokensPath: dataPath("/data/georgian_swadesh_tokens.json"),
  },
  {
    code: "mlt-a1",
    label: "Maltese A1",
    slug: "maltese-a1",
    baseLanguage: "mlt",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/maltese_a1.json"),
    vocabularyPath: dataPath("/data/maltese_a1_vocab.json"),
    explanationsPath: dataPath("/data/maltese_a1_explanations.json"),
    tokensPath: dataPath("/data/maltese_a1_tokens.json"),
  },
  {
    code: "mlt-swadesh",
    label: "Maltese Swadesh",
    slug: "maltese-swadesh",
    baseLanguage: "mlt",
    sentenceCount: 621,
    corpusPath: dataPath("/data/maltese_swadesh.json"),
    vocabularyPath: dataPath("/data/maltese_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/maltese_swadesh_explanations.json"),
    tokensPath: dataPath("/data/maltese_swadesh_tokens.json"),
  },
  {
    code: "san-a1",
    label: "Sanskrit A1",
    slug: "sanskrit-a1",
    baseLanguage: "san",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/sanskrit_a1.json"),
    vocabularyPath: dataPath("/data/sanskrit_a1_vocab.json"),
    explanationsPath: dataPath("/data/sanskrit_a1_explanations.json"),
    tokensPath: dataPath("/data/sanskrit_a1_tokens.json"),
  },
  {
    code: "san-swadesh",
    label: "Sanskrit Swadesh",
    slug: "sanskrit-swadesh",
    baseLanguage: "san",
    sentenceCount: 621,
    corpusPath: dataPath("/data/sanskrit_swadesh.json"),
    vocabularyPath: dataPath("/data/sanskrit_swadesh_vocab.json"),
    explanationsPath: dataPath("/data/sanskrit_swadesh_explanations.json"),
    tokensPath: dataPath("/data/sanskrit_swadesh_tokens.json"),
  },
  {
    code: "san-a1-classical",
    label: "Sanskrit A1 Classical",
    slug: "sanskrit-a1-classical",
    baseLanguage: "san",
    sentenceCount: 1500,
    corpusPath: dataPath("/data/sanskrit_a1_classical.json"),
    vocabularyPath: dataPath("/data/sanskrit_a1_classical_vocab.json"),
    explanationsPath: dataPath("/data/sanskrit_a1_classical_explanations.json"),
    tokensPath: dataPath("/data/sanskrit_a1_classical_tokens.json"),
  },
];

const MAX_COUNT = 50;
const DISTANCE_FOR_CLOSE = 3;
const SRS_INTERVAL_DAYS = [1, 10, 30, 180];
const MS_PER_DAY = 24 * 60 * 60 * 1000;
const NON_SPACED_LANGUAGES = new Set([
  "cmn",
  "lzh",
  "hak",
  "cjy",
  "nan",
  "hsn",
  "gan",
  "jpn",
  "tha",
  "khm",
  "lao",
  "mya",
]);

// Courses whose target script is Cyrillic — suppress Latin xlit under MC options.
// Mongolian is special-cased in courseShowsOptionTransliteration to show Traditional bichig (+ Poppe).
const CYRILLIC_SCRIPT_LANGUAGES = new Set(["mon", "tgk"]);
const TIBETAN_BREAKS = new Set(["་", "༌", "།", "༎", "༏", "༐", "༑", "༔"]);
const TRANSLITERATION_TRIM = new Set([
  "(",
  ")",
  ",",
  ".",
  ";",
  ":",
  "?",
  "!",
  '"',
  "/",
  " ",
]);
const CYRILLIC_LATIN = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  ғ: "gh",
  д: "d",
  е: "e",
  ё: "yo",
  ж: "j",
  з: "z",
  и: "i",
  ӣ: "i",
  й: "i",
  ҷ: "j",
  к: "k",
  қ: "q",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  ө: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ӯ: "u",
  ү: "u",
  ф: "f",
  х: "h",
  ҳ: "h",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "shch",
  ъ: "",
  ы: "y",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};

const els = {
  languageSelect: document.querySelector("#languageSelect"),
  countSelect: document.querySelector("#countSelect"),
  inverseToggle: document.querySelector("#inverseToggle"),
  startButton: document.querySelector("#startButton"),
  roundScore: document.querySelector("#roundScore"),
  progressFill: document.querySelector("#progressFill"),
  storedPlayed: document.querySelector("#storedPlayed"),
  storedAccuracy: document.querySelector("#storedAccuracy"),
  storedStreak: document.querySelector("#storedStreak"),
  emptyState: document.querySelector("#emptyState"),
  cardView: document.querySelector("#cardView"),
  summaryView: document.querySelector("#summaryView"),
  cardPosition: document.querySelector("#cardPosition"),
  promptLabel: document.querySelector("#promptLabel"),
  promptLine: document.querySelector("#promptLine"),
  wylieLine: document.querySelector("#wylieLine"),
  wylieOrthographyLine: document.querySelector("#wylieOrthographyLine"),
  readingUnverifiedNote: document.querySelector("#readingUnverifiedNote"),
  translationLabel: document.querySelector("#translationLabel"),
  translationText: document.querySelector("#translationText"),
  choices: document.querySelector("#choices"),
  textAnswerForm: document.querySelector("#textAnswerForm"),
  textAnswer: document.querySelector("#textAnswer"),
  feedback: document.querySelector("#feedback"),
  wordExplanations: document.querySelector("#wordExplanations"),
  nextButton: document.querySelector("#nextButton"),
  againButton: document.querySelector("#againButton"),
  summaryViewTitle: document.querySelector("#summaryTitle"),
  summaryText: document.querySelector("#summaryText"),
  themeToggle: document.querySelector("#themeToggle"),
};

const courseCache = new Map();

let currentRound = null;
let currentCard = null;
let currentSummary = { total: 0, answered: 0, correct: 0, finished: false };
let pendingNextCard = null;
let activeMode = "multiple_choice";
let answeredCurrentCard = false;

document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  bindEvents();
  loadLanguages();
  renderStoredStats();
  registerServiceWorker();
});

function bindEvents() {
  els.startButton.addEventListener("click", startRound);
  els.againButton.addEventListener("click", startRound);
  els.nextButton.addEventListener("click", goNext);
  els.textAnswerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const answer = els.textAnswer.value.trim();
    if (answer) {
      submitAnswer(answer);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.isComposing || event.repeat) {
      return;
    }
    // Before answer: let type-mode form submit handle Enter as today.
    if (!answeredCurrentCard) {
      return;
    }
    if (els.cardView.classList.contains("hidden")) {
      return;
    }
    if (els.nextButton.classList.contains("hidden")) {
      return;
    }
    // Native button activation already calls goNext when Next is focused.
    if (event.target === els.nextButton) {
      return;
    }
    event.preventDefault();
    goNext();
  });

  for (const input of document.querySelectorAll("input[name='mode']")) {
    input.addEventListener("change", renderStoredStats);
  }
  els.languageSelect.addEventListener("change", renderStoredStats);
  els.inverseToggle.addEventListener("change", renderStoredStats);

  if (els.themeToggle) {
    els.themeToggle.addEventListener("click", toggleTheme);
  }
}

function loadLanguages() {
  els.languageSelect.replaceChildren(
    ...COURSES.map((language) => {
      const option = document.createElement("option");
      option.value = language.slug;
      option.textContent = `${language.label} (${language.sentenceCount})`;
      return option;
    }),
  );
}

async function startRound() {
  setBusy(true);
  hide(els.summaryView);
  hide(els.cardView);
  hide(els.feedback);
  hide(els.wordExplanations);
  showLoadingState();
  try {
    activeMode = selectedMode();
    const data = await createRound({
      language: els.languageSelect.value,
      mode: activeMode,
      count: Number(els.countSelect.value),
      inverse: els.inverseToggle.checked,
    });

    currentSummary = data.summary;
    pendingNextCard = null;
    hide(els.emptyState);
    renderCard(data.card);
    renderRoundSummary(data.summary);
  } catch (error) {
    showEmptyError(error.message);
  } finally {
    setBusy(false);
  }
}

async function submitAnswer(answer) {
  if (!currentRound || !currentCard || answeredCurrentCard) {
    return;
  }

  answeredCurrentCard = true;
  disableAnswerInputs(true);
  try {
    const data = answerRound({
      cardId: currentCard.id,
      answer,
    });

    currentSummary = data.summary;
    pendingNextCard = data.nextCard;
    const statsSaved = recordStoredStats(data.result.outcome === "correct");
    renderRoundSummary(data.summary);
    renderFeedback(data.result, data.storageWarning || !statsSaved);
    fillClozeBlanks(data.correctAnswer);
    markChoices(answer, data.correctAnswer, data.result);
    els.nextButton.textContent = data.summary.finished ? "Finish" : "Next";
    show(els.nextButton);
    // After answering, prefer Next for keyboard/screen-reader flow.
    requestAnimationFrame(() => els.nextButton.focus());

    try {
      await ensureExplanations(currentRound.course);
      const roundCard =
        currentRound.cards.find((item) => item.id === currentCard.id) || currentCard;
      const explanations = explanationsForCard(currentRound.course, roundCard);
      currentCard.sentenceId = roundCard.sentenceId;
      currentCard.wordExplanations = explanations;
      renderWordExplanations(
        explanations,
        citationForCard(currentRound.course, roundCard),
      );
    } catch {
      // Round can continue even if word glosses fail to load.
      hide(els.wordExplanations);
    }
  } catch (error) {
    answeredCurrentCard = false;
    disableAnswerInputs(false);
    renderFeedback({ outcome: "wrong", answer: error.message });
    hide(els.wordExplanations);
  }
}

function goNext() {
  if (currentSummary.finished) {
    renderFinalSummary();
    return;
  }

  if (pendingNextCard) {
    renderCard(pendingNextCard);
  }
}

async function createRound(request) {
  const course = courseForInput(request.language);
  if (!course) {
    throw new Error("Unknown language");
  }

  const data = await loadCourse(course);
  const count = clamp(Number.isFinite(request.count) ? request.count : 10, 1, MAX_COUNT);
  const srsProgress = readSrsProgress(data, request.inverse);
  const sentences = selectSrsSentences(
    data.sentences,
    data,
    request.inverse,
    count,
    srsProgress,
  );
  const cards = buildCards(sentences, data, request.inverse, request.mode, true);

  if (!cards.length) {
    throw new Error("No playable cards were generated");
  }

  currentRound = {
    course: data,
    inverse: request.inverse,
    cards,
    srsProgress,
    srsStorageKey: srsProgressKey(data, request.inverse),
    cursor: 0,
    correct: 0,
    answered: 0,
  };

  return {
    mode: request.mode,
    card: cardView(currentRound, cards[0], 0),
    summary: roundSummary(currentRound),
  };
}

function answerRound(request) {
  if (!currentRound) {
    throw new Error("Round not found");
  }
  if (currentRound.cursor >= currentRound.cards.length) {
    throw new Error("Round is already finished");
  }

  const cardIndex = currentRound.cursor;
  const card = currentRound.cards[cardIndex];
  if (!card || card.id !== request.cardId) {
    throw new Error("That card is not active");
  }

  let acceptedNewAnswer = false;
  if (!card.result) {
    card.result = checkAnswer(request.answer, card.prompt, currentRound.course);
    acceptedNewAnswer = true;
  }

  let storageWarning = false;
  if (acceptedNewAnswer) {
    const isCorrect = card.result.outcome === "correct";
    if (isCorrect) {
      currentRound.correct += 1;
    }
    if (card.srsKey && !card.srsRecorded) {
      recordSrsReview(currentRound.srsProgress, card.srsKey, isCorrect, Date.now());
      try {
        writeSrsProgress(currentRound.srsStorageKey, currentRound.srsProgress);
      } catch {
        storageWarning = true;
      }
      card.srsRecorded = true;
    }
    if (card.srsKey && !isCorrect) {
      currentRound.cards.push({
        ...card,
        result: null,
        srsRecorded: true,
      });
    }
    currentRound.answered += 1;
    currentRound.cursor += 1;
  }

  const summary = roundSummary(currentRound);
  const nextCard = currentRound.cards[currentRound.cursor]
    ? cardView(currentRound, currentRound.cards[currentRound.cursor], currentRound.cursor)
    : null;

  return {
    result: card.result,
    correctAnswer: card.prompt.word,
    wordExplanations: explanationsForCard(currentRound.course, card),
    summary,
    nextCard,
    storageWarning,
  };
}

async function loadCourse(course) {
  if (!courseCache.has(course.slug)) {
    const pending = fetchCourse(course).catch((error) => {
      courseCache.delete(course.slug);
      throw error;
    });
    courseCache.set(course.slug, pending);
  }
  return courseCache.get(course.slug);
}

async function fetchCourse(course) {
  // Critical path: corpus + vocab (+ tokens for cloze/transliteration).
  // Explanations are large and only needed after an answer — load in background.
  const [corpus, vocabulary, tokens] = await Promise.all([
    fetchJson(course.corpusPath),
    fetchJson(course.vocabularyPath),
    course.tokensPath ? fetchJson(course.tokensPath) : Promise.resolve({}),
  ]);

  const loaded = {
    ...course,
    sentences: corpus.data || [],
    vocabulary: vocabulary.map((entry) => entry.word).filter(Boolean),
    explanationsById: new Map(),
    explanationsReady: false,
    explanationsPromise: null,
    tokensById: new Map(Object.entries(tokens || {})),
    optionTransliterationByWord: buildOptionTransliterationMap(tokens),
  };

  loaded.explanationsPromise = fetchJson(course.explanationsPath)
    .then((explanations) => {
      loaded.explanationsById = new Map(
        (explanations.data || []).map((entry) => [
          String(entry.id),
          (entry.words || []).map((word) => ({ ...word })),
        ]),
      );
      loaded.explanationsReady = true;
      return loaded.explanationsById;
    })
    .catch((error) => {
      loaded.explanationsPromise = null;
      throw error;
    });

  return loaded;
}

async function ensureExplanations(course) {
  if (!course) {
    return;
  }
  if (course.explanationsReady) {
    return;
  }
  if (!course.explanationsPromise) {
    course.explanationsPromise = fetchJson(course.explanationsPath)
      .then((explanations) => {
        course.explanationsById = new Map(
          (explanations.data || []).map((entry) => [
            String(entry.id),
            (entry.words || []).map((word) => ({ ...word })),
          ]),
        );
        course.explanationsReady = true;
        return course.explanationsById;
      })
      .catch((error) => {
        course.explanationsPromise = null;
        throw error;
      });
  }
  await course.explanationsPromise;
}

function explanationsForCard(course, card) {
  if (!course || !card || card.sentenceId == null) {
    return [];
  }
  return course.explanationsById.get(String(card.sentenceId)) || [];
}

async function fetchJson(path) {
  let response;
  try {
    response = await fetch(path, { headers: { Accept: "application/json" } });
  } catch {
    throw new Error(
      navigator.onLine === false
        ? "You appear offline, and this course is not cached yet."
        : `Network error while loading ${path}`,
    );
  }
  if (!response.ok) {
    throw new Error(`Could not load course data (${response.status}). Try again.`);
  }
  return response.json();
}

function selectSrsSentences(sentences, course, inverse, count, progress) {
  const byKey = new Map(
    sentences.map((sentence) => [srsCardKey(course, inverse, sentence), sentence]),
  );
  const keys = Array.from(byKey.keys());
  const selectedKeys = selectSrsKeys(keys, progress, Date.now(), count);
  return selectedKeys.map((key) => byKey.get(key)).filter(Boolean);
}

function selectSrsKeys(keys, progress, now, count) {
  const uniqueKeys = Array.from(new Set(keys));
  const selected = new Set();
  const output = [];
  const cards = progress.cards || {};

  const due = uniqueKeys
    .filter((key) => cards[key] && Number(cards[key].dueAt || 0) <= now)
    .sort((left, right) => {
      const leftDue = Number(cards[left].dueAt || 0);
      const rightDue = Number(cards[right].dueAt || 0);
      return leftDue - rightDue || left.localeCompare(right);
    });
  appendSrsKeys(due, count, selected, output);

  const newKeys = shuffle(uniqueKeys.filter((key) => !cards[key]));
  appendSrsKeys(newKeys, count, selected, output);

  const upcoming = uniqueKeys
    .filter((key) => cards[key] && Number(cards[key].dueAt || 0) > now)
    .sort((left, right) => {
      const leftDue = Number(cards[left].dueAt || 0);
      const rightDue = Number(cards[right].dueAt || 0);
      return leftDue - rightDue || left.localeCompare(right);
    });
  appendSrsKeys(upcoming, count, selected, output);

  return output;
}

function appendSrsKeys(keys, count, selected, output) {
  for (const key of keys) {
    if (output.length >= count) {
      break;
    }
    if (!selected.has(key)) {
      selected.add(key);
      output.push(key);
    }
  }
}

function recordSrsReview(progress, key, isCorrect, now) {
  const cards = progress.cards || (progress.cards = {});
  const card =
    cards[key] ||
    (cards[key] = {
      intervalIndex: 0,
      dueAt: 0,
      lastReviewedAt: null,
      reviews: 0,
      correct: 0,
      wrong: 0,
      lapses: 0,
    });
  const wasNew = !card.reviews;

  if (isCorrect) {
    card.correct = Number(card.correct || 0) + 1;
    if (!wasNew) {
      card.intervalIndex = Math.min(
        Number(card.intervalIndex || 0) + 1,
        SRS_INTERVAL_DAYS.length - 1,
      );
    }
  } else {
    card.wrong = Number(card.wrong || 0) + 1;
    card.lapses = Number(card.lapses || 0) + 1;
    card.intervalIndex = 0;
  }

  card.reviews = Number(card.reviews || 0) + 1;
  card.lastReviewedAt = now;
  card.dueAt = now + SRS_INTERVAL_DAYS[card.intervalIndex] * MS_PER_DAY;
}

function readSrsProgress(course, inverse) {
  try {
    return normalizeSrsProgress(
      JSON.parse(localStorage.getItem(srsProgressKey(course, inverse)) || "{}"),
    );
  } catch {
    return normalizeSrsProgress({});
  }
}

function writeSrsProgress(key, progress) {
  localStorage.setItem(key, JSON.stringify(normalizeSrsProgress(progress)));
}

function normalizeSrsProgress(progress) {
  if (!progress || typeof progress !== "object") {
    return { cards: {} };
  }
  if (!progress.cards || typeof progress.cards !== "object") {
    progress.cards = {};
  }
  return progress;
}

function srsProgressKey(course, inverse) {
  return [
    "minicloze.srs.v1",
    course.slug,
    inverse ? "inverse" : "normal",
  ].join(":");
}

function srsCardKey(course, inverse, sentence) {
  return [
    course.slug,
    inverse ? "inverse" : "normal",
    String(sentence.id),
  ].join(":");
}

function buildCards(sentences, course, inverse, mode, withSrs = false) {
  const prompts = sentences.map((sentence) => {
    const prompt = generatePrompt(sentence, course, inverse);
    const translation = inverse
      ? firstTranslationText(sentence)
      : sentence.text || "";
    const srsKey = withSrs ? srsCardKey(course, inverse, sentence) : null;
    return {
      prompt,
      translation,
      sentenceId: sentence.id,
      srsKey,
    };
  });

  const optionPool = [
    ...course.vocabulary,
    ...prompts.map((item) => item.prompt.word),
  ];

  return prompts.map((item, id) => ({
    id,
    prompt: item.prompt,
    translation: item.translation,
    sentenceId: item.sentenceId,
    wordExplanations: [],
    answerOptions:
      mode === "multiple_choice"
        ? buildOptions(item.prompt.word, optionPool)
        : [],
    srsKey: item.srsKey,
    srsRecorded: false,
    result: null,
  }));
}

function buildOptions(answer, pool) {
  const answerKey = normalizeOption(answer);
  const seen = new Set([answerKey]);
  const distractors = [];

  for (const candidateValue of pool) {
    const candidate = String(candidateValue || "").trim();
    const key = normalizeOption(candidate);
    if (!candidate || key === answerKey || seen.has(key)) {
      continue;
    }
    seen.add(key);
    distractors.push(candidate);
  }

  shuffle(distractors);
  const options = [answer, ...distractors.slice(0, 3)];
  return shuffle(options);
}

function generatePrompt(sentence, course, inverse) {
  const words = promptTokens(sentence, course, inverse);
  const candidates = words
    .map((word, index) => ({ word, index }))
    .filter(({ word }) => removePunctuation(word.text).length > 0)
    .map(({ index }) => index);

  const preferredIndex = preferredClozeIndex(sentence, words, candidates, inverse);
  const wordIndex =
    preferredIndex ??
    (candidates.length
      ? candidates[Math.floor(Math.random() * candidates.length)]
      : 0);
  const word = words[wordIndex] || {
    text: "",
    transliteration: null,
    wylie: null,
    answerTransliterations: [],
  };
  const trailing = trailingWhitespace(word.text);

  return {
    firstHalf: joinPromptTokenText(words.slice(0, wordIndex)),
    word: removePunctuation(word.text),
    secondHalf: `${trailing}${joinPromptTokenText(words.slice(wordIndex + 1))}`,
    firstHalfTransliteration: joinPromptTokenTransliteration(
      words.slice(0, wordIndex),
    ),
    wordTransliteration: word.transliteration
      ? removeTransliterationPunctuation(word.transliteration)
      : null,
    secondHalfTransliteration: joinPromptTokenTransliteration(
      words.slice(wordIndex + 1),
    ),
    firstHalfWylie: joinPromptTokenWylie(words.slice(0, wordIndex)),
    wordWylie: word.wylie
      ? removeTransliterationPunctuation(word.wylie)
      : null,
    secondHalfWylie: joinPromptTokenWylie(words.slice(wordIndex + 1)),
    wordAnswerTransliterations: word.answerTransliterations || [],
    unverifiedReading: unverifiedReadingNote(words, wordIndex),
  };
}

const UNVERIFIED_READING_TITLE =
  "Unverified: machine-generated (gege-converter), not yet dictionary-checked or reviewed by a reader of Traditional Mongolian.";

/** Tooltip for a Mongolian bichig/Poppe line, or null if every word is checked. */
function unverifiedReadingNote(words, wordIndex) {
  const flagged = [];
  words.forEach((word, index) => {
    if (!word.unverified) {
      return;
    }
    // Never reveal the cloze answer in the tooltip.
    flagged.push(index === wordIndex ? "(the missing word)" : removePunctuation(word.text));
  });
  if (!flagged.length) {
    return null;
  }
  return `${UNVERIFIED_READING_TITLE} Words: ${flagged.join(", ")}.`;
}

function trailingWhitespace(text) {
  const match = String(text || "").match(/\s+$/u);
  return match ? match[0] : "";
}

function leadingWhitespace(text) {
  const match = String(text || "").match(/^\s+/u);
  return match ? match[0] : "";
}

function promptTokens(sentence, course, inverse) {
  if (inverse) {
    return tokenizePromptText("eng", sentence.text || "").map((text) => ({
      text,
      transliteration: null,
      wylie: null,
      answerTransliterations: [],
    }));
  }

  const tokens = course.tokensById.get(String(sentence.id));
  if (tokens) {
    return tokens.map((token) => ({
      text: token.text,
      transliteration: tokenTransliteration(token),
      wylie: tokenSecondaryWylie(token),
      answerTransliterations: tokenAnswerTransliterations(token),
      // Mongolian: bichig/Poppe not dictionary-checked or reviewed yet.
      unverified: token.verified === false,
    }));
  }

  if (course.baseLanguage === "bod") {
    return tokenizeTibetanWithTarget(
      firstTranslationText(sentence),
      sentence.cloze_word,
    ).map((text) => ({
      text,
      transliteration: null,
      wylie: null,
      answerTransliterations: [],
    }));
  }

  if (NON_SPACED_LANGUAGES.has(course.baseLanguage) && sentence.cloze_word) {
    return tokenizePromptTextWithTarget(
      course.baseLanguage,
      firstTranslationText(sentence),
      sentence.cloze_word,
    ).map((text) => ({
      text,
      transliteration: null,
      wylie: null,
      answerTransliterations: [],
    }));
  }

  if (
    sentence.cloze_word &&
    /\s/u.test(sentence.cloze_word) &&
    firstTranslationText(sentence).includes(sentence.cloze_word)
  ) {
    return tokenizePromptTextWithTarget(
      course.baseLanguage,
      firstTranslationText(sentence),
      sentence.cloze_word,
    ).map((text) => ({
      text,
      transliteration: null,
      wylie: null,
      answerTransliterations: [],
    }));
  }

  return tokenizePromptText(course.baseLanguage, firstTranslationText(sentence)).map(
    (text) => ({
      text,
      transliteration: null,
      wylie: null,
      answerTransliterations: [],
    }),
  );
}

function tokenTransliteration(token) {
  const value =
    token.bichig ||
    token.zwpy ||
    token.thl ||
    token.paiboon ||
    token.okell ||
    token.transcription ||
    token.mlcts ||
    token.transliteration ||
    token.wylie ||
    "";
  return value.trim() ? value : null;
}

/**
 * Third reading line under the secondary transliteration:
 * - Tibetan: orthographic Wylie under zwpy/THL
 * - Mongolian: Poppe (Classical) romanization under bichig
 * Omit when the third form is already the primary secondary line.
 */
function tokenSecondaryWylie(token) {
  // Mongolian: Poppe under Traditional bichig (Cyrillic → bichig → poppe).
  const poppe = String(token.poppe || "").trim();
  if (poppe && token.bichig) {
    return poppe;
  }

  const raw = String(token.wylie || "").trim();
  if (!raw) {
    return null;
  }
  // Only pair under learner phonetics; if primary fell back to wylie, skip duplicate.
  if (!(token.zwpy || token.thl)) {
    return null;
  }
  return raw;
}

function tokenAnswerTransliterations(token) {
  const values = [];
  pushUniqueTransliteration(values, token.zwpy);
  pushUniqueTransliteration(values, token.thl);
  pushUniqueTransliteration(values, token.wylie);
  pushUniqueTransliteration(values, token.paiboon);
  pushUniqueTransliteration(values, token.okell);
  pushUniqueTransliteration(values, token.mlcts);
  pushUniqueTransliteration(values, token.transcription);
  pushUniqueTransliteration(values, token.transliteration);
  return values;
}

function pushUniqueTransliteration(values, value) {
  const trimmed = removeTransliterationPunctuation(value || "");
  if (trimmed && !values.includes(trimmed)) {
    values.push(trimmed);
  }
}


function buildOptionTransliterationMap(tokens) {
  const map = new Map();
  for (const tokenList of Object.values(tokens || {})) {
    for (const token of tokenList || []) {
      const key = normalizeOption(removePunctuation(token.text));
      if (!key || map.has(key)) {
        continue;
      }
      const primaryRaw = tokenTransliteration(token);
      if (!primaryRaw) {
        continue;
      }
      const primary = removeTransliterationPunctuation(primaryRaw);
      if (!primary) {
        continue;
      }
      // Secondary orthographic Wylie under zwpy/THL (same rule as cloze lines).
      let wylie = null;
      const secondary = tokenSecondaryWylie(token);
      if (secondary) {
        const cleaned = removeTransliterationPunctuation(secondary);
        if (cleaned && cleaned !== primary) {
          wylie = cleaned;
        }
      }
      map.set(key, { primary, wylie, unverified: token.verified === false });
    }
  }
  return map;
}

function courseShowsOptionTransliteration(course) {
  if (!course) {
    return false;
  }
  // Mongolian: show Traditional Mongolian (bichig) + Poppe under Cyrillic options.
  if (course.baseLanguage === "mon") {
    return Boolean(course.tokensPath);
  }
  return !CYRILLIC_SCRIPT_LANGUAGES.has(course.baseLanguage);
}

function optionTransliterationFor(course, word) {
  if (!courseShowsOptionTransliteration(course)) {
    return null;
  }
  const map = course.optionTransliterationByWord;
  if (!map) {
    return null;
  }
  return map.get(normalizeOption(removePunctuation(word))) || null;
}


function preferredClozeIndex(sentence, words, candidates, inverse) {
  if (inverse || !sentence.cloze_word) {
    return null;
  }

  const target = normalizeClozeMatch(sentence.cloze_word);
  return (
    candidates.find((index) => normalizeClozeMatch(words[index].text) === target) ??
    null
  );
}

function tokenizePromptText(language, text) {
  const trimmed = String(text || "").trim();
  if (!trimmed) {
    return [];
  }

  if (NON_SPACED_LANGUAGES.has(language)) {
    return Array.from(trimmed);
  }
  if (language === "bod") {
    return tokenizeTibetanSyllables(trimmed);
  }

  return trimmed.match(/\S+\s*/g) || [];
}

function tokenizeTibetanWithTarget(text, target) {
  if (!target) {
    return tokenizeTibetanSyllables(text);
  }

  const index = text.indexOf(target);
  if (index < 0) {
    return tokenizeTibetanSyllables(text);
  }

  return [
    ...tokenizeTibetanSyllables(text.slice(0, index)),
    target,
    ...tokenizeTibetanSyllables(text.slice(index + target.length)),
  ];
}

function tokenizePromptTextWithTarget(language, text, target) {
  if (!target) {
    return tokenizePromptText(language, text);
  }

  const source = String(text || "");
  const index = source.indexOf(target);
  if (index < 0) {
    return tokenizePromptText(language, source);
  }

  const before = source.slice(0, index);
  const after = source.slice(index + target.length);
  const targetTrailing = leadingWhitespace(after);
  const beforeTokens = tokenizePromptText(language, before);
  const whitespaceBeforeTarget = trailingWhitespace(before);
  if (
    beforeTokens.length &&
    whitespaceBeforeTarget &&
    !beforeTokens[beforeTokens.length - 1].endsWith(whitespaceBeforeTarget)
  ) {
    beforeTokens[beforeTokens.length - 1] += whitespaceBeforeTarget;
  }

  return [
    ...beforeTokens,
    `${target}${targetTrailing}`,
    ...tokenizePromptText(language, after.slice(targetTrailing.length)),
  ];
}

function tokenizeTibetanSyllables(text) {
  const tokens = [];
  let current = "";

  for (const char of String(text || "").trim()) {
    current += char;
    if (TIBETAN_BREAKS.has(char) || /\s/u.test(char)) {
      pushTibetanToken(tokens, current);
      current = "";
    }
  }

  pushTibetanToken(tokens, current);
  return tokens;
}

function pushTibetanToken(tokens, token) {
  if (token.trim()) {
    tokens.push(token);
  }
}

function joinPromptTokenText(tokens) {
  return tokens.map((token) => token.text).join("");
}

function joinPromptTokenTransliteration(tokens) {
  const parts = tokens
    .map((token) => token.transliteration || "")
    .map((token) => token.trim())
    .filter(Boolean);
  return parts.length ? parts.join(" ") : null;
}

function joinPromptTokenWylie(tokens) {
  const parts = tokens
    .map((token) => token.wylie || "")
    .map((token) => token.trim())
    .filter(Boolean);
  return parts.length ? parts.join(" ") : null;
}

function cardView(round, card, index) {
  const blank = round.inverse
    ? "?"
    : "_".repeat(Math.max(Array.from(card.prompt.word).length, 3));
  const transliteration = card.prompt.wordTransliteration
    ? spacedClozeLine(
        card.prompt.firstHalfTransliteration || "",
        "_".repeat(Math.max(Array.from(card.prompt.wordTransliteration).length, 3)),
        card.prompt.secondHalfTransliteration || "",
      )
    : null;
  const wylieOrthography = card.prompt.wordWylie
    ? spacedClozeLine(
        card.prompt.firstHalfWylie || "",
        "_".repeat(Math.max(Array.from(card.prompt.wordWylie).length, 3)),
        card.prompt.secondHalfWylie || "",
      )
    : null;

  return {
    id: card.id,
    sentenceId: card.sentenceId,
    index: index + 1,
    total: round.cards.length,
    prompt_label: round.inverse ? "English" : round.course.label,
    translation_label: round.inverse ? round.course.label : "English",
    prompt: {
      first_half: card.prompt.firstHalf,
      blank,
      second_half: card.prompt.secondHalf,
    },
    transliteration,
    wylieOrthography,
    unverifiedReading: card.prompt.unverifiedReading || null,
    translation: card.translation,
    answer_options: card.answerOptions,
  };
}

function spacedClozeLine(firstHalf, blank, secondHalf) {
  const first = firstHalf.trimEnd();
  const second = secondHalf.trimStart();

  return {
    first_half: first ? `${first} ` : "",
    blank,
    second_half: second ? ` ${second}` : "",
  };
}

function roundSummary(round) {
  return {
    total: round.cards.length,
    answered: round.answered,
    correct: round.correct,
    finished: round.answered >= round.cards.length,
  };
}

function checkAnswer(guess, prompt, course) {
  const distance = answerDistance(guess, prompt);
  const outcome =
    distance === 0
      ? "correct"
      : distance < DISTANCE_FOR_CLOSE
        ? "close"
        : "wrong";

  return {
    outcome,
    distance,
    answer: answerWithTransliteration(prompt, course),
  };
}

function answerWithTransliteration(prompt, course) {
  if (prompt.wordTransliteration) {
    return `${prompt.word.toLowerCase().trim()} (${prompt.wordTransliteration})`;
  }
  return prompt.word.toLowerCase().trim();
}

function answerDistance(guess, prompt) {
  const nativeDistance = levenshtein(
    removePunctuation(String(guess || "").trim().toLowerCase()),
    prompt.word.toLowerCase().trim(),
  );
  const normalizedGuess = normalizeLatinAnswer(guess);
  if (!normalizedGuess) {
    return nativeDistance;
  }

  return transliteratedAnswers(prompt)
    .map((transliteratedWord) => levenshtein(normalizedGuess, transliteratedWord))
    .reduce((distance, candidate) => Math.min(distance, candidate), nativeDistance);
}

function transliteratedAnswer(prompt) {
  return transliteratedAnswers(prompt)[0] || null;
}

function transliteratedAnswers(prompt) {
  const answers = [];
  const transliteration = prompt.wordTransliteration || prompt.word;
  pushNormalizedAnswer(answers, transliteration);
  for (const alias of prompt.wordAnswerTransliterations || []) {
    pushNormalizedAnswer(answers, alias);
  }
  return answers;
}

function pushNormalizedAnswer(answers, answer) {
  const normalized = normalizeLatinAnswer(answer);
  if (normalized && !answers.includes(normalized)) {
    answers.push(normalized);
  }
}

function normalizeLatinAnswer(answer) {
  const transliterated = Array.from(String(answer || "").toLowerCase())
    .map((char) => CYRILLIC_LATIN[char] ?? char)
    .join("");

  return transliterated
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

function levenshtein(left, right) {
  const a = Array.from(left);
  const b = Array.from(right);
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);

  for (let i = 0; i < a.length; i += 1) {
    const current = [i + 1];
    for (let j = 0; j < b.length; j += 1) {
      const cost = a[i] === b[j] ? 0 : 1;
      current[j + 1] = Math.min(
        current[j] + 1,
        previous[j + 1] + 1,
        previous[j] + cost,
      );
    }
    previous = current;
  }

  return previous[b.length];
}

function renderCard(card) {
  currentCard = card;
  pendingNextCard = null;
  answeredCurrentCard = false;

  hide(els.emptyState);
  hide(els.summaryView);
  show(els.cardView);
  hide(els.feedback);
  hide(els.wordExplanations);
  hide(els.nextButton);

  els.cardPosition.textContent = `${card.index} / ${card.total}`;
  els.promptLabel.textContent = card.prompt_label;
  els.translationLabel.textContent = card.translation_label;
  renderClozeLine(els.promptLine, card.prompt);
  els.translationText.textContent = card.translation;

  if (card.transliteration) {
    els.wylieLine.classList.toggle(
      "bichig-line",
      currentRound?.course?.baseLanguage === "mon",
    );
    renderClozeLine(els.wylieLine, card.transliteration);
    markUnverifiedReading(els.wylieLine, card.unverifiedReading);
    show(els.wylieLine);
  } else {
    els.wylieLine.classList.remove("bichig-line");
    markUnverifiedReading(els.wylieLine, null);
    hide(els.wylieLine);
  }

  if (card.wylieOrthography && els.wylieOrthographyLine) {
    els.wylieOrthographyLine.classList.toggle(
      "poppe-line",
      currentRound?.course?.baseLanguage === "mon",
    );
    renderClozeLine(els.wylieOrthographyLine, card.wylieOrthography);
    markUnverifiedReading(els.wylieOrthographyLine, card.unverifiedReading);
    show(els.wylieOrthographyLine);
  } else if (els.wylieOrthographyLine) {
    els.wylieOrthographyLine.classList.remove("poppe-line");
    markUnverifiedReading(els.wylieOrthographyLine, null);
    hide(els.wylieOrthographyLine);
  }

  renderUnverifiedReadingNote(
    !els.wylieLine.classList.contains("hidden") ||
      (els.wylieOrthographyLine && !els.wylieOrthographyLine.classList.contains("hidden"))
      ? card.unverifiedReading
      : null,
  );

  if (activeMode === "multiple_choice") {
    renderChoices(card.answer_options);
    show(els.choices);
    hide(els.textAnswerForm);
  } else {
    els.textAnswer.value = "";
    hide(els.choices);
    show(els.textAnswerForm);
    requestAnimationFrame(() => els.textAnswer.focus());
  }

  disableAnswerInputs(false);
}

function markUnverifiedReading(element, note) {
  if (!element) {
    return;
  }
  element.classList.toggle("reading-unverified", Boolean(note));
  if (note) {
    element.title = note;
    element.setAttribute("aria-describedby", "readingUnverifiedNote");
  } else {
    element.removeAttribute("title");
    element.removeAttribute("aria-describedby");
  }
}

/**
 * Visible (not hover-only) explanation of the `*`, shown before answering so
 * keyboard, touch and screen-reader users get the same warning. The note text
 * never contains the cloze answer (see unverifiedReadingNote).
 */
function renderUnverifiedReadingNote(note) {
  const el = els.readingUnverifiedNote;
  if (!el) {
    return;
  }
  if (note) {
    el.textContent = `* ${note}`;
    show(el);
  } else {
    el.textContent = "";
    hide(el);
  }
}

function renderClozeLine(element, line) {
  element.replaceChildren(
    document.createTextNode(line.first_half),
    blankNode(line.blank),
    document.createTextNode(line.second_half),
  );
}

function blankNode(text) {
  const span = document.createElement("span");
  span.className = "blank";
  span.textContent = text;
  return span;
}

function fillClozeBlanks(correctAnswer) {
  const word = String(correctAnswer || "").trim();
  if (!word) {
    return;
  }

  fillBlankElement(els.promptLine.querySelector(".blank"), word);

  if (!currentRound || !currentCard) {
    return;
  }
  const roundCard =
    currentRound.cards.find((item) => item.id === currentCard.id) || null;
  const transliteration = roundCard?.prompt?.wordTransliteration;
  if (transliteration && !els.wylieLine.classList.contains("hidden")) {
    fillBlankElement(els.wylieLine.querySelector(".blank"), transliteration);
  }

  const wylie = roundCard?.prompt?.wordWylie;
  if (
    wylie &&
    els.wylieOrthographyLine &&
    !els.wylieOrthographyLine.classList.contains("hidden")
  ) {
    fillBlankElement(els.wylieOrthographyLine.querySelector(".blank"), wylie);
  }
}

function fillBlankElement(element, text) {
  if (!element) {
    return;
  }
  element.textContent = text;
  element.classList.add("filled");
}

function renderChoices(options) {
  const course = currentRound?.course || null;
  els.choices.replaceChildren(
    ...options.map((option) => {
      const button = document.createElement("button");
      button.className = "choice-button";
      button.type = "button";
      button.dataset.answer = option;

      const native = document.createElement("span");
      native.className = "choice-native";
      native.textContent = option;
      button.append(native);

      const reading = optionTransliterationFor(course, option);
      if (reading) {
        button.classList.add("has-transliteration");
        const secondary = document.createElement("span");
        const isBichig = course?.baseLanguage === "mon";
        secondary.className = isBichig
          ? "choice-transliteration choice-bichig"
          : "choice-transliteration";
        secondary.textContent = reading.primary;
        button.append(secondary);
        if (reading.wylie) {
          const wylie = document.createElement("span");
          wylie.className = isBichig ? "choice-wylie choice-poppe" : "choice-wylie";
          wylie.textContent = reading.wylie;
          button.append(wylie);
        }
        if (isBichig && reading.unverified) {
          button.classList.add("reading-unverified");
          button.title = UNVERIFIED_READING_TITLE;
        }
      }

      button.addEventListener("click", () => submitAnswer(option));
      return button;
    }),
  );
}

function renderFeedback(result, storageWarning = false) {
  const labels = {
    correct: "Correct",
    close: "Close",
    wrong: "Wrong",
  };
  els.feedback.className = `feedback ${result.outcome}`;
  const message = `${labels[result.outcome] || "Result"}: ${result.answer}`;
  els.feedback.textContent = storageWarning
    ? `${message} Progress could not be saved in this browser.`
    : message;
  show(els.feedback);
}

function citationForCard(course, card) {
  if (!course || !card || card.sentenceId == null) {
    return null;
  }
  const sentence = (course.sentences || []).find(
    (item) => item.id === card.sentenceId,
  );
  if (!sentence) {
    return null;
  }
  const citation = String(sentence.citation || "").trim();
  const sourceText = String(sentence.source_text || "").trim();
  if (!citation && !sourceText) {
    return null;
  }
  return { citation, sourceText };
}

function appendTextWithHttpsLinks(parent, text) {
  const urlPattern = /https:\/\/[^\s)]+/g;
  let lastIndex = 0;
  let match = urlPattern.exec(text);
  while (match) {
    if (match.index > lastIndex) {
      parent.append(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    const link = document.createElement("a");
    link.href = match[0];
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = match[0];
    parent.append(link);
    lastIndex = match.index + match[0].length;
    match = urlPattern.exec(text);
  }
  if (lastIndex < text.length) {
    parent.append(document.createTextNode(text.slice(lastIndex)));
  }
}

function renderSourceCitation(citation) {
  if (!citation) {
    return null;
  }
  const block = document.createElement("div");
  block.className = "word-explanations-source";

  const heading = document.createElement("p");
  heading.className = "word-explanations-title";
  heading.textContent = "Source";
  block.append(heading);

  if (citation.sourceText) {
    const sourceText = document.createElement("p");
    sourceText.className = "word-explanations-source-text";
    sourceText.textContent = citation.sourceText;
    block.append(sourceText);
  }
  if (citation.citation) {
    const line = document.createElement("p");
    line.className = "word-explanations-citation";
    appendTextWithHttpsLinks(line, citation.citation);
    block.append(line);
  }
  return block;
}

function renderWordExplanations(explanations, citation) {
  const items = explanations || [];
  if (!items.length && !citation) {
    hide(els.wordExplanations);
    return;
  }

  const children = [];
  if (items.length) {
  const title = document.createElement("p");
  title.className = "word-explanations-title";
  title.textContent = "Words";

  const list = document.createElement("dl");
  let anyUnverified = false;
  for (const explanation of items) {
    const term = document.createElement("dt");
    term.append(document.createTextNode(explanation.word));
    const unverified = explanation.verified === false && Boolean(explanation.bichig);
    if (unverified) {
      anyUnverified = true;
    }
    if (explanation.bichig) {
      const bichigElement = document.createElement("span");
      bichigElement.className =
        "word-explanations-transliteration word-explanations-bichig";
      bichigElement.textContent = explanation.bichig;
      term.append(bichigElement);
    }
    if (explanation.poppe) {
      const poppeElement = document.createElement("span");
      poppeElement.className =
        "word-explanations-transliteration word-explanations-poppe";
      poppeElement.textContent = explanation.poppe;
      term.append(poppeElement);
    }
    if (unverified) {
      term.classList.add("reading-unverified");
      term.title = `${UNVERIFIED_READING_TITLE}${explanation.review ? ` (${explanation.review})` : ""}`;
    } else if (explanation.verified === true && explanation.verified_by) {
      term.title = `Bichig/Poppe dictionary-checked (not yet reviewed by a reader): ${explanation.verified_by}`;
    }
    for (const transliteration of explanationTransliterations(explanation)) {
      const transliterationElement = document.createElement("span");
      transliterationElement.className = "word-explanations-transliteration";
      transliterationElement.textContent = transliteration;
      term.append(transliterationElement);
    }

    const definition = document.createElement("dd");
    definition.textContent = explanation.note
      ? `${explanation.gloss} (${explanation.note})`
      : explanation.gloss;
    list.append(term, definition);
  }

  children.push(title, list);
  if (anyUnverified) {
    const footnote = document.createElement("p");
    footnote.className = "word-explanations-footnote";
    footnote.textContent =
      "* Unverified Traditional Mongolian / Poppe reading: machine-generated, awaiting review.";
    children.push(footnote);
  }
  }
  const sourceBlock = renderSourceCitation(citation);
  if (sourceBlock) {
    children.push(sourceBlock);
  }
  els.wordExplanations.replaceChildren(...children);
  show(els.wordExplanations);
}

function explanationTransliterations(explanation) {
  const values = [];
  if (explanation.wylie) {
    values.push(`Wylie: ${explanation.wylie}`);
  }
  if (explanation.zwpy) {
    values.push(`藏文拼音: ${explanation.zwpy}`);
  } else if (explanation.thl) {
    values.push(`THL: ${explanation.thl}`);
  }
  if (explanation.paiboon) {
    values.push(explanation.paiboon);
  }
  if (explanation.okell) {
    values.push(`Okell: ${explanation.okell}`);
  }
  if (explanation.mlcts) {
    values.push(`MLCTS: ${explanation.mlcts}`);
  }
  if (explanation.transcription) {
    values.push(`WT transcr.: ${explanation.transcription}`);
  }
  if (explanation.transliteration) {
    values.push(`WT translit.: ${explanation.transliteration}`);
  }
  return values;
}

function markChoices(answer, correctAnswer, result) {
  if (activeMode !== "multiple_choice") {
    return;
  }

  for (const button of els.choices.querySelectorAll("button")) {
    const value = button.dataset.answer || button.textContent;
    if (sameAnswer(value, correctAnswer)) {
      button.classList.add("correct");
    }
    if (sameAnswer(value, answer) && result.outcome !== "correct") {
      button.classList.add("wrong");
    }
  }
}

function sameAnswer(left, right) {
  return left.trim().toLocaleLowerCase() === right.trim().toLocaleLowerCase();
}

function disableAnswerInputs(disabled) {
  for (const button of els.choices.querySelectorAll("button")) {
    button.disabled = disabled;
  }
  els.textAnswer.disabled = disabled;
  const submit = els.textAnswerForm.querySelector("button");
  if (submit) {
    submit.disabled = disabled;
  }
}

function renderRoundSummary(summary) {
  els.roundScore.textContent = `${summary.correct} / ${summary.answered}`;
  const percent = summary.total ? Math.round((summary.answered / summary.total) * 100) : 0;
  els.progressFill.style.width = `${percent}%`;
}

function renderFinalSummary() {
  hide(els.cardView);
  show(els.summaryView);
  const total = currentSummary.total || 0;
  const correct = currentSummary.correct || 0;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  els.summaryViewTitle.textContent = `${correct} / ${total}`;
  els.summaryText.textContent = `${percent}% correct in this round.`;
}

function renderStoredStats() {
  const stats = readStats();
  els.storedPlayed.textContent = String(stats.played);
  els.storedAccuracy.textContent = stats.played
    ? `${Math.round((stats.correct / stats.played) * 100)}%`
    : "0%";
  els.storedStreak.textContent = String(stats.streak);
}

function recordStoredStats(isCorrect) {
  const stats = readStats();
  stats.played += 1;
  if (isCorrect) {
    stats.correct += 1;
    stats.streak += 1;
    stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
  } else {
    stats.streak = 0;
  }
  try {
    localStorage.setItem(statsKey(), JSON.stringify(stats));
  } catch {
    renderStoredStats();
    return false;
  }
  renderStoredStats();
  return true;
}

function readStats() {
  const fallback = { played: 0, correct: 0, streak: 0, bestStreak: 0 };
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(statsKey()) || "{}") };
  } catch {
    return fallback;
  }
}

function statsKey() {
  return [
    "minicloze.stats.v1",
    els.languageSelect.value || "mongolian-a1",
    selectedMode(),
    els.inverseToggle.checked ? "inverse" : "normal",
  ].join(":");
}

function selectedMode() {
  const selected = document.querySelector("input[name='mode']:checked");
  return selected ? selected.value : "multiple_choice";
}

function showEmptyError(message) {
  hide(els.cardView);
  hide(els.summaryView);
  els.emptyState.innerHTML = "";
  const label = document.createElement("p");
  label.className = "panel-label";
  label.textContent = "Error";
  const title = document.createElement("h2");
  title.textContent = message;
  els.emptyState.append(label, title);
  show(els.emptyState);
}

function showLoadingState() {
  const course = courseForInput(els.languageSelect.value);
  const label = course ? course.label : "course";
  els.emptyState.innerHTML = "";
  const panelLabel = document.createElement("p");
  panelLabel.className = "panel-label";
  panelLabel.textContent = "Loading";
  const title = document.createElement("h2");
  title.textContent = `Loading ${label}…`;
  const hint = document.createElement("p");
  hint.className = "loading-hint";
  hint.textContent = "Downloading sentences for this course.";
  els.emptyState.append(panelLabel, title, hint);
  show(els.emptyState);
}

function setBusy(isBusy) {
  els.startButton.disabled = isBusy;
  els.startButton.textContent = isBusy ? "Starting" : "Start";
  if (els.againButton) {
    els.againButton.disabled = isBusy;
  }
  els.languageSelect.disabled = isBusy;
  els.countSelect.disabled = isBusy;
  els.inverseToggle.disabled = isBusy;
  document.querySelectorAll("input[name='mode']").forEach((input) => {
    input.disabled = isBusy;
  });
}

function show(element) {
  element.classList.remove("hidden");
}

function hide(element) {
  element.classList.add("hidden");
}

function courseForInput(input) {
  return COURSES.find(
    (course) => course.slug === input || course.code === input || course.baseLanguage === input,
  );
}

function firstTranslationText(sentence) {
  return sentence.translations?.[0]?.text || "";
}

function removePunctuation(word) {
  return String(word || "")
    .replace(/[(),.;:?¿!¡"«»。།༎༏༐༑༔።፣፤፥፦፧։՞՜՛՝჻]/gu, "")
    .trim()
    .replace(/^[་༌]+|[་༌]+$/gu, "");
}

function removeTransliterationPunctuation(word) {
  const chars = Array.from(String(word || "").trim());
  let start = 0;
  let end = chars.length;

  while (start < end && TRANSLITERATION_TRIM.has(chars[start])) {
    start += 1;
  }
  while (end > start && TRANSLITERATION_TRIM.has(chars[end - 1])) {
    end -= 1;
  }

  return chars.slice(start, end).join("");
}

function normalizeClozeMatch(word) {
  return removePunctuation(word).toLowerCase();
}

function normalizeOption(option) {
  return String(option || "").trim().toLowerCase();
}

function shuffle(items) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }
  return items;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}


const THEME_STORAGE_KEY = "minicloze-theme";

function getPreferredTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "dark";
  }
  return "light";
}

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  const color = next === "dark" ? "#12161a" : "#179b72";
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    // Keep prefers-color-scheme variants as fallbacks; update the unqualified one
    // and any without media so installed PWAs pick up the active theme.
    if (!meta.hasAttribute("media") || meta.getAttribute("media") === "") {
      meta.setAttribute("content", color);
    }
  });
  // Ensure there is always an unqualified theme-color reflecting the active theme.
  let activeMeta = document.querySelector('meta[name="theme-color"]:not([media])');
  if (!activeMeta) {
    activeMeta = document.createElement("meta");
    activeMeta.setAttribute("name", "theme-color");
    document.head.appendChild(activeMeta);
  }
  activeMeta.setAttribute("content", color);

  const statusBar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
  if (statusBar) {
    statusBar.setAttribute("content", next === "dark" ? "black-translucent" : "default");
  }
  if (els.themeToggle) {
    const label = next === "dark" ? "Light mode" : "Dark mode";
    els.themeToggle.setAttribute("aria-label", label);
    els.themeToggle.setAttribute("title", label);
  }
}

function initTheme() {
  applyTheme(getPreferredTheme());
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
  applyTheme(next);
}

let deferredInstallPrompt = null;
let updateToastShown = false;
let installToastShown = false;
let refreshingForUpdate = false;
let waitingForControllerReload = false;

function isStandaloneDisplay() {
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  );
}

function isIosDevice() {
  const ua = window.navigator.userAgent || "";
  return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function getPwaToastHost() {
  return document.querySelector("#pwaToasts");
}

function showPwaToast({ id, message, primaryLabel, onPrimary, secondaryLabel, onSecondary }) {
  const host = getPwaToastHost();
  if (!host) {
    return null;
  }
  const existing = host.querySelector(`[data-toast-id="${id}"]`);
  if (existing) {
    return existing;
  }

  const toast = document.createElement("div");
  toast.className = "pwa-toast";
  toast.dataset.toastId = id;
  toast.setAttribute("role", "status");

  const text = document.createElement("p");
  text.textContent = message;
  toast.appendChild(text);

  const actions = document.createElement("div");
  actions.className = "pwa-toast-actions";

  if (primaryLabel && onPrimary) {
    const primary = document.createElement("button");
    primary.type = "button";
    primary.className = "pwa-toast-primary";
    primary.textContent = primaryLabel;
    primary.addEventListener("click", onPrimary);
    actions.appendChild(primary);
  }

  if (secondaryLabel) {
    const secondary = document.createElement("button");
    secondary.type = "button";
    secondary.className = "pwa-toast-dismiss";
    secondary.textContent = secondaryLabel;
    secondary.addEventListener("click", () => {
      toast.remove();
      if (onSecondary) {
        onSecondary();
      }
    });
    actions.appendChild(secondary);
  }

  toast.appendChild(actions);
  host.appendChild(toast);
  return toast;
}

function activateWaitingWorker(worker, { reload = true } = {}) {
  if (!worker) {
    return;
  }
  if (reload) {
    waitingForControllerReload = true;
  }
  worker.postMessage({ type: "SKIP_WAITING" });
}

function showUpdateToast(registration) {
  const waiting = registration.waiting;
  if (!waiting || updateToastShown) {
    return;
  }
  updateToastShown = true;
  showPwaToast({
    id: "update",
    message: "Update available — reload to get the latest shell.",
    primaryLabel: "Reload",
    onPrimary: () => {
      activateWaitingWorker(registration.waiting || waiting);
    },
    secondaryLabel: "Later",
    onSecondary: () => {
      updateToastShown = false;
    },
  });
}

function showInstallToast() {
  if (installToastShown || isStandaloneDisplay() || !deferredInstallPrompt) {
    return;
  }
  installToastShown = true;
  showPwaToast({
    id: "install",
    message: "Install Minicloze for quick access offline.",
    primaryLabel: "Install app",
    onPrimary: async () => {
      const promptEvent = deferredInstallPrompt;
      deferredInstallPrompt = null;
      const toast = document.querySelector('[data-toast-id="install"]');
      if (toast) {
        toast.remove();
      }
      if (!promptEvent) {
        return;
      }
      promptEvent.prompt();
      try {
        await promptEvent.userChoice;
      } catch {
        // ignore
      }
    },
    secondaryLabel: "Not now",
    onSecondary: () => {
      try {
        sessionStorage.setItem("minicloze-install-dismissed", "1");
      } catch {
        // ignore
      }
    },
  });
}

function showIosInstallHint() {
  if (installToastShown || isStandaloneDisplay() || !isIosDevice()) {
    return;
  }
  try {
    if (sessionStorage.getItem("minicloze-ios-hint-dismissed") === "1") {
      return;
    }
  } catch {
    // ignore
  }
  installToastShown = true;
  showPwaToast({
    id: "ios-install",
    message: "Add to Home Screen: tap Share, then “Add to Home Screen”.",
    secondaryLabel: "Got it",
    onSecondary: () => {
      try {
        sessionStorage.setItem("minicloze-ios-hint-dismissed", "1");
      } catch {
        // ignore
      }
    },
  });
}

function trackInstallPrompt() {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    try {
      if (sessionStorage.getItem("minicloze-install-dismissed") === "1") {
        return;
      }
    } catch {
      // ignore
    }
    // Soft delay so it does not fight the first-paint course UI.
    window.setTimeout(showInstallToast, 2500);
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    const toast = document.querySelector('[data-toast-id="install"]');
    if (toast) {
      toast.remove();
    }
  });
}

function registerServiceWorker() {
  trackInstallPrompt();

  // iOS has no beforeinstallprompt — offer a one-time A2HS hint.
  window.setTimeout(showIosInstallHint, 3200);

  if (!("serviceWorker" in navigator)) {
    return;
  }

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!waitingForControllerReload || refreshingForUpdate) {
      return;
    }
    refreshingForUpdate = true;
    window.location.reload();
  });

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js")
      .then((registration) => {
        // First install: activate immediately so offline works without a toast.
        if (registration.waiting && !navigator.serviceWorker.controller) {
          activateWaitingWorker(registration.waiting, { reload: false });
        } else if (registration.waiting) {
          showUpdateToast(registration);
        }

        registration.addEventListener("updatefound", () => {
          const installing = registration.installing;
          if (!installing) {
            return;
          }
          installing.addEventListener("statechange", () => {
            if (installing.state !== "installed") {
              return;
            }
            if (navigator.serviceWorker.controller) {
              showUpdateToast(registration);
            } else if (registration.waiting) {
              activateWaitingWorker(registration.waiting, { reload: false });
            }
          });
        });

        // Catch updates while a long session stays open.
        window.setInterval(() => {
          registration.update().catch(() => {});
        }, 60 * 60 * 1000);

        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") {
            registration.update().catch(() => {});
          }
        });
      })
      .catch(() => {});
  });
}
