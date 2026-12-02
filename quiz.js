const quizModes = [
  {prompt: "en", answer: "ru", instruction: "Как это переводится на русский?"},
  {prompt: "ru", answer: "en", instruction: "Как сказать это по-английски?"},
  {prompt: "ru", instruction: "Впиши пропущенные английские слова"}
];

function newPhraseQuiz() {
  return {
    answered: 0,
    correct: 0,
    skipped: 0,
    levels: Array(phrases.length).fill(0),
    queue: phrases.map((_, index) => index),
    repeats: {},
    current: null
  };
}

function shuffled(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function nextPhraseQuestion(quiz) {
  const last = quiz.current;
  const due = Object.entries(quiz.repeats)
    .filter(([index, count]) => Number(index) !== last?.index && count <= quiz.answered)
    .sort((a, b) => a[1] - b[1]);
  const review = !last?.review && due.length > 0;
  let index;

  if (review) {
    index = Number(due[0][0]);
  } else {
    if (!quiz.queue.length) quiz.queue = shuffled(phrases.map((_, id) => id));
    // Keep every expression in rotation and avoid showing the same one twice in a row.
    const next = quiz.queue.findIndex(candidate => candidate !== last?.index);
    index = next === -1
      ? (last.index + 1) % phrases.length
      : quiz.queue.splice(next, 1)[0];
  }

  const mode = quiz.levels[index] % quizModes.length;
  const distractors = shuffled(phrases.map((_, id) => id).filter(id => id !== index)).slice(0, 2);
  quiz.current = {index, mode, review, options: shuffled([index, ...distractors]), result: null};
}

function normalizePhraseAnswer(value) {
  return value.trim().toLowerCase().replace(/\s+/g, " ").replace(/[.!?,…]+$/u, "").trimEnd();
}

function checkPhraseAnswer(quiz, answer) {
  const question = quiz.current;
  if (question.result) return;
  const [,,,,,,, accepted] = phrases[question.index];
  const skipped = answer === null;
  const correct = !skipped && (question.mode === 2
    ? accepted.split("|").includes(normalizePhraseAnswer(answer))
    : question.index === answer);

  question.result = {correct, skipped, answer};
  quiz.answered++;
  if (correct) {
    quiz.correct++;
    quiz.levels[question.index]++;
    delete quiz.repeats[question.index];
  } else {
    if (skipped) quiz.skipped++;
    quiz.repeats[question.index] = quiz.answered + 3;
  }
}
