const lesson = document.querySelector("#lesson");
const route = document.querySelector("#route");
const storageKey = "rotaz-summary-03";
const initial = {
  stage:0, complete:[], reading:0, readingAnswers:{}, phraseQuiz:null,
  drill:0, paraphraseDrafts:{}, guided:"", mockDraft:"", checks:{}, timerLeft:1500, timerEnd:0
};
let state = {...initial};
let canSave = true;
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && Number.isInteger(saved.stage) && stages[saved.stage]) state = {...initial, ...saved};
  localStorage.setItem(storageKey, JSON.stringify(state));
} catch {
  canSave = false;
  document.querySelector("#storage-note").textContent = "Сохранение в браузере недоступно. Скачай текст перед закрытием.";
}

function save() {
  if (!canSave) return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    canSave = false;
    document.querySelector("#storage-note").textContent = "Сохранение в браузере недоступно. Скачай текст перед закрытием.";
  }
}

function escapeText(value) {
  return String(value ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
}

function countWords(value) {
  return (value.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) || []).length;
}

function gloss(words) {
  return '<details><summary>Словарь к тексту</summary><dl class="glossary">' +
    words.map(([word, translation]) => '<dt lang="en">'+word+'</dt><dd>'+translation+'</dd>').join("") + '</dl></details>';
}

function box(title, inner, accent = false) {
  return '<div class="box'+(accent ? ' box-accent':'')+'"><h3>'+title+'</h3>'+inner+'</div>';
}

function next(label = "Завершить этап") {
  return '<div class="actions"><button type="button" class="button primary" data-action="complete">'+label+'</button></div>';
}

function showRoute() {
  document.querySelector("#progress").value = state.complete.length;
  document.querySelector("#progress-label").textContent = state.complete.length + " / " + stages.length;
  document.querySelector("#start-button").textContent = state.phraseQuiz?.answered ? "Продолжить тест" : "Начать тест";
  route.innerHTML = stages.map(([name, time], index) => {
    const done = state.complete.includes(index);
    return '<button type="button" data-stage="'+index+'"'+(state.stage === index ? ' aria-current="step"' : '')+
      (done ? ' aria-label="'+name+', завершено, '+time+' мин"' : '')+'><span class="step-num'+(done?' step-done':'')+'" aria-hidden="true">'+
      (done?'✓':String(index+1).padStart(2,"0"))+'</span><span>'+name+'</span><span class="duration">'+time+' мин</span></button>';
  }).join("");
}

function scheme() {
  return `
    <div class="stack">
      ${box("Что требуется", "<p>Коротко передай, о чём текст, что утверждает автор и какими главными идеями это подкрепляет. В заданиях про школу и культуру рекомендовано <strong>150 слов</strong>. Если на экзамене дадут другую длину, следуй заданию.</p>", true)}
      ${box("От чтения к тексту", "<ol><li><strong>Просмотри текст.</strong> Прочитай заголовок, первое предложение каждого абзаца и последние строки. Прикинь тему.</li><li><strong>Пойми общий смысл.</strong> Прочитай целиком. На втором чтении подпиши каждый абзац несколькими словами по-русски или по-английски. Ищи причину, следствие, контраст и предложение автора.</li><li><strong>Собери план.</strong> Объедини повторяющиеся идеи. Оставь важное доказательство или оговорку, если от них зависит смысл. Имена из примеров, точные цены и повторяющиеся цифры обычно можно убрать.</li><li><strong>Напиши.</strong> Во вступлении укажи заголовок, автора, источник и дату, если они даны, а также тему или цель. В основной части свяжи идеи в порядке текста или по логике аргумента.</li><li><strong>Проверь.</strong> Сохрани степень уверенности автора, вычеркни своё мнение, поправь грамматику, орфографию и знаки препинания.</li></ol>")}
      <details><summary>Нужен ли вывод?</summary><p>Передай итог автора, если он помогает понять текст. Отдельный вывод от себя и оценка статьи не нужны. Целевую аудиторию добавляй, если это нужно по заданию и она ясна из текста.</p></details>
      <details><summary>Что делать, когда понятны только отдельные слова?</summary><p>Сначала найди, о ком или о чём абзац, затем найди действие. Подчеркни повторяющиеся слова. <span lang="en">However</span> предупреждает о повороте, <span lang="en">because</span> даёт причину, <span lang="en">therefore</span> ведёт к следствию. Заглядывай в перевод после своей первой догадки.</p></details>
      ${box("Первая фраза", '<p class="sentence" lang="en">The article “Weakness of the school system” examines how an expanding curriculum affects learning.</p><p>Статья «Слабые стороны школьной системы» рассматривает, как расширение учебной программы влияет на обучение.</p>')}
    </div>${next("Перейти к чтению")}`;
}

function readingStage() {
  const current = readings[state.reading];
  const selected = state.readingAnswers[state.reading];
  return `<div class="stack">
    <div class="tabs" aria-label="Учебные тексты">${readings.map((item, index) =>
      `<button type="button" class="button quiet" data-reading="${index}" aria-pressed="${index === state.reading}">${item.name}</button>`).join("")}</div>
    <div><p class="label">${current.type} · сокращённая адаптация</p><h3 lang="en">${current.source}</h3>
      <p class="muted">Дай каждому абзацу короткий русский заголовок, затем открой подсказку.</p></div>
    <div class="reading">${current.blocks.map(([en, ru, idea], index) =>
      `<div class="reading-block"><p lang="en">${en}</p>
      <details><summary>Перевод и мысль абзаца ${index+1}</summary><p>${ru}</p><p><strong>${idea}</strong></p></details></div>`).join("")}</div>
    ${gloss(current.words)}
    <div class="box"><h3>${current.question}</h3>
      <div class="options">${current.choices.map((choice,index) => `<button type="button" class="button${selected === index && index !== current.correct ? ' wrong' : ''}" data-choice="${index}" aria-pressed="${selected === index}">${choice}</button>`).join("")}</div>
      <p class="feedback" aria-live="polite" ${selected === undefined ? "hidden" : ""} data-result="${selected === current.correct ? "good" : "redo"}">${selected === undefined ? "" : (selected === current.correct ? "Верно. " + current.why : "Попробуй ещё раз. Сверь ответ с мыслью абзаца.")}</p>
    </div>
    <details><summary>Главная мысль целиком</summary><p>${current.thesis}</p></details>
    <p class="muted">За 20 минут разберись со «Школой» и «Культурой». Остальные тексты пригодятся для повторения.</p>
  </div>${next("Перейти к фразам")}`;
}

function phraseStage() {
  if (!state.phraseQuiz) {
    state.phraseQuiz = newPhraseQuiz();
    nextPhraseQuestion(state.phraseQuiz);
    save();
  }
  const quiz = state.phraseQuiz;
  const {index, mode, review, options, result} = quiz.current;
  const [en, ru, , tip, example, translation, cloze, answers, extra] = phrases[index];
  const {prompt, answer, instruction} = quizModes[mode];
  const number = quiz.answered + (result ? 0 : 1);
  const title = '<h3 class="quiz-instruction" id="quiz-question" tabindex="-1">'+instruction+'</h3>';
  const content = mode === 2
    ? `<p class="sentence" lang="en">${cloze}</p>
         <form class="answer-form" id="phrase-form">
           <label><span class="label">Пропущенные слова</span><input type="text" name="answer" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" required></label>
           <button class="button" type="submit">Проверить</button>
         </form>`
    : `<div class="options">${options.map(choice =>
        `<button type="button" class="button" data-quiz-choice="${choice}" lang="${answer}">${phrases[choice][answer === "ru" ? 1 : 0]}</button>`
      ).join("")}</div>`;
  const feedback = result ? `
    <div class="quiz-feedback">
      <h3 id="quiz-result" tabindex="-1" class="feedback" data-result="${result.correct ? "good" : "redo"}">${result.correct ? "Верно" : result.skipped ? "Вот перевод" : "Сверь с ответом"}</h3>
      <p class="sentence" lang="en">${en}</p>
      <p><strong>${ru}</strong></p>
      ${mode === 2 ? `<p>В пропуске <strong lang="en">${answers.split("|")[0]}</strong>.</p>` : ""}
      <p>${tip}</p>
      <p class="label quiz-example">Пример</p>
      <p lang="en">${example}</p><p>${translation}</p>
      <p class="muted">${extra}</p>
    </div>
    <div class="actions"><button type="button" class="button primary" data-action="quiz-next">Следующий вопрос</button></div>` : "";
  return `<div class="stack">
    <div class="box box-accent quiz-box">
      <div class="data-line"><span class="stat">Вопрос ${number}${review ? " · повтор" : ""}</span><span class="stat">Верно ${quiz.correct} · пропущено ${quiz.skipped}</span></div>
      ${result ? feedback : `${title}<p class="sentence" lang="${prompt}">${prompt === "en" ? en : ru}</p>
      ${content}
      <div class="actions"><button type="button" class="button quiet" data-action="quiz-reveal">Не знаю · показать перевод</button></div>`}
    </div>
    <details><summary>Все фразы с переводом</summary>
      <dl class="glossary phrase-glossary">${phrases.map(([english, russian]) =>
        `<dt lang="en">${english}</dt><dd>${russian}</dd>`).join("")}</dl>
    </details>
    <details><summary>Глаголы из инструкции</summary><dl class="glossary phrase-glossary">
      <dt lang="en">states / reports</dt><dd>утверждает / сообщает</dd>
      <dt lang="en">explains / discusses</dt><dd>объясняет / рассматривает</dd>
      <dt lang="en">argues / maintains</dt><dd>обосновывает / настаивает на мысли</dd>
      <dt lang="en">claims / contends</dt><dd>выдвигает утверждение / отстаивает позицию</dd>
      <dt lang="en">suggests / recommends</dt><dd>предлагает или предполагает / рекомендует</dd>
      <dt lang="en">criticizes / refutes</dt><dd>критикует / опровергает</dd>
      <dt lang="en">is intended for</dt><dd>предназначена для</dd>
    </dl><p>Если сомневаешься в тоне, подойдут <span lang="en">explains</span>, <span lang="en">notes</span> или <span lang="en">reports</span>. Фраза <span lang="en">proves</span> («доказывает») требует более сильного основания.</p></details>
  </div>${next("Перейти к пересказу")}`;
}

function paraphraseStage() {
  const prompt = paraphrases[state.drill];
  return `<div class="stack">
    ${box("Смысл → новая фраза", "<p>Прочитай фразу, закрой её мысленно и скажи смысл по-русски. Затем напиши английское предложение с другой структурой. Сохрани, кто что сделал, причинную связь и степень уверенности.</p>")}
    <div class="box box-accent">
      <p class="label">Упражнение ${state.drill + 1} из ${paraphrases.length}</p>
      <p class="sentence" lang="en">${prompt.before}</p>
      <details><summary>Перевод и начало фразы</summary><p>${prompt.meaning}</p><p>${prompt.hint}</p></details>
      <label class="label" for="paraphrase">Твоя версия</label>
      <textarea id="paraphrase" lang="en" data-field="paraphrase">${escapeText(state.paraphraseDrafts[state.drill])}</textarea>
      <details><summary>Сверить с вариантом</summary><p lang="en">${prompt.after}</p><p>${prompt.risk}</p></details>
      <div class="actions"><button class="button quiet" type="button" data-action="prev-drill">Назад</button><button class="button" type="button" data-action="next-drill">Дальше</button></div>
    </div>
  </div>${next("Перейти к образцу")}`;
}

function modelStage() {
  return `<div class="stack">
    ${box("Разбор образца из папки", '<p>В работе по статье о школе удачно сохранены перегрузка программы, давление экзаменов, риск разных стандартов и влияние домашней нагрузки. Формулировки можно сделать точнее.</p><ul><li><span lang="en">“major problems of an educational process”</span> — туманная тема. Лучше назвать, как расширение учебной программы влияет на обучение.</li><li><span lang="en">“tests require from students rote learning”</span> — жёсткое обобщение. В статье говорится о давлении результатов. Точнее <span lang="en">“Pressure to pass exams can narrow the focus of teaching.”</span></li><li>В черновике полезно явно передать предложение преподавать меньше тем глубже и объяснить, почему быстро перейти к этому трудно.</li></ul>')}
    <div class="box box-accent">
      <h3>Собери основную часть</h3>
      <p>Напиши несколько предложений о школе по плану: перегрузка → меньше глубины и давление экзаменов → свобода учителей и риск разницы в стандартах. Попробуй один раз использовать <span lang="en">however</span>.</p>
      <label class="label" for="guided">Твой абзац</label>
      <textarea id="guided" lang="en" data-field="guided">${escapeText(state.guided)}</textarea>
    </div>
    <details><summary>Показать переработанный образец (${countWords(schoolModel)} слов)</summary><p lang="en">${schoolModel}</p><p><strong>Схема.</strong> Вступление даёт проблему. Дальше идут последствия и компромисс. Последние предложения передают решение и осторожный прогноз автора.</p></details>
  </div>${next("Перейти к пробе")}`;
}

function mockStage() {
  return `<div class="stack">
    <div class="box box-accent">
      <div class="data-line"><div><p class="label">Таймер пробы</p><span id="timer" class="timer" role="timer" aria-label="Оставшееся время">25:00</span></div>
      <div class="timer-tools"><button class="button" id="timer-toggle" type="button" data-action="toggle-timer">Начать 25 минут</button><button class="button quiet" type="button" data-action="reset-timer">Сбросить время</button></div></div>
      <p id="timer-status" class="muted" role="status"></p>
      <p class="muted">5 минут на чтение, 5 на план, 12 на текст, 3 на вычитку.</p>
    </div>
    <div><p class="label">${mock.source}</p><h3 lang="en">${mock.title}</h3><p lang="en">By ${mock.author}</p>
      <p>Напиши краткое изложение примерно на <strong>150 слов</strong>. Сначала попробуй читать по-английски. Если потеряешь нить, открой нужный перевод.</p>
    </div>
    <div class="reading">${mock.blocks.map(([en,ru], index) => `<div class="reading-block"><p lang="en">${en}</p><details><summary>Перевод абзаца ${index+1}</summary><p>${ru}</p></details></div>`).join("")}</div>
    ${gloss(mock.words)}
    <div class="writing"><label for="mock-draft"><strong>Твоё summary</strong></label>
      <textarea id="mock-draft" lang="en" data-field="mockDraft" placeholder="Write your summary here…">${escapeText(state.mockDraft)}</textarea>
      <span class="stat" id="word-count">Слов: ${countWords(state.mockDraft)} / 150</span>
    </div>
  </div>${next("Проверить текст")}`;
}

const criteria = [
  ["Вступление","Названы статья и автор, а цель передана точно: проверяют, помогает ли продление работы библиотек выполнять задания."],
  ["Главная причина","Объяснено, почему некоторым ученикам сложно заниматься дома. Можно объединить бытовые примеры."],
  ["Результат и оговорка","Описана помощь и указано, что задания стали чаще сдавать вовремя. Про рост оценок данных пока нет."],
  ["Ограничения","Переданы практические трудности, например дополнительные расходы и ограниченная доступность из-за транспорта."],
  ["Предложение автора","Переданы добровольный формат, ограниченный пробный период и решение о расширении после оценки результатов."],
  ["Точность и язык","Фразы написаны своими словами. Сохранены оговорки автора. Нет личного мнения, вымышленных фактов или длинных цитат."],
  ["Связность и объём","Текст легко читать, связки показывают логику, длина близка к 150 словам. Проверены глаголы, артикли и пунктуация."]
];

function checkStage() {
  const marked = criteria.filter((_,index)=>state.checks[index]).length;
  return `<div class="stack">
    <p>Прочитай свой черновик и отметь критерий только после того, как нашла подтверждение в тексте. Это самопроверка по содержанию пробного задания.</p>
    <div class="writing"><label for="mock-draft"><strong>Черновик пробы</strong></label>
      <textarea id="mock-draft" lang="en" data-field="mockDraft" placeholder="Твой текст появится здесь после пробы">${escapeText(state.mockDraft)}</textarea>
      <span class="stat" id="word-count">Слов: ${countWords(state.mockDraft)} / 150</span>
    </div>
    <div class="box">
      <div class="data-line"><h3>Критерии</h3><span class="stat" id="check-count" aria-live="polite">${marked} / ${criteria.length}</span></div>
      <div class="checks">${criteria.map(([title, detail], index) => `<label class="check">
        <input type="checkbox" data-criterion="${index}" ${state.checks[index] ? "checked" : ""}><span><strong>${title}.</strong> ${detail}</span></label>`).join("")}</div>
    </div>
    <details><summary>Показать пример ответа (${countWords(mock.model)} слов)</summary><p lang="en">${mock.model}</p>
      <p><strong>Смысл по-русски.</strong> Автор рассматривает, помогает ли библиотека после уроков тем, кому трудно делать задания дома. Работы чаще сдавали вовремя, но пока неизвестно, повлияло ли это на оценки. Есть расходы и проблемы с доступом. Автор предлагает добровольный пробный формат и оценку его результатов.</p></details>
    <details><summary>Что вспомнить завтра</summary><p>Тема и автор → главные идеи → связи и оговорки → итог автора → проверка длины и языка. Если застряла на слове, попробуй передать ту же мысль простым предложением.</p></details>
    <p class="feedback" id="finish" role="status" ${state.complete.includes(6) ? "" : "hidden"}>Проверка отмечена как завершённая. Черновик можно скачать.</p>
  </div><div class="actions"><button class="button quiet" type="button" data-action="download">Скачать черновик</button>
  <button class="button primary" type="button" data-action="complete">Завершить проверку</button></div>
  <p class="feedback" id="download-status" role="status" hidden></p>`;
}

const renderers = [scheme, readingStage, phraseStage, paraphraseStage, modelStage, mockStage, checkStage];

function render() {
  showRoute();
  const [name, minutes, description] = stages[state.stage];
  const heading = state.stage === 2 ? ' id="phrases"' : "";
  const time = state.stage === 2 ? "" : `<p class="eyebrow">${minutes} мин</p>`;
  lesson.innerHTML = `<div class="panel-head"${heading}>${time}<h2>${name}</h2><p class="lead">${description}</p></div>` +
    renderers[state.stage]();
  updateTimer();
}

function go(index) {
  state.stage = index;
  if (index !== 2 && location.hash === "#phrases") history.replaceState(null, "", "#lesson");
  save();
  render();
  lesson.focus({preventScroll:true});
  lesson.scrollIntoView({block:"start"});
}

function updateTimer() {
  const display = document.querySelector("#timer");
  if (!display) return;
  const remaining = state.timerEnd ? Math.max(0, Math.ceil((state.timerEnd-Date.now())/1000)) : state.timerLeft;
  if (state.timerEnd && remaining === 0) {
    state.timerEnd = 0;
    state.timerLeft = 0;
    save();
  }
  display.textContent = String(Math.floor(remaining/60)).padStart(2,"0") + ":" + String(remaining%60).padStart(2,"0");
  const button = document.querySelector("#timer-toggle");
  button.disabled = remaining === 0;
  button.textContent = state.timerEnd ? "Пауза" : remaining === 1500 ? "Начать 25 минут" : "Продолжить";
  const status = document.querySelector("#timer-status");
  const message = remaining === 0 ? "Время вышло. Закончи предложение и переходи к проверке." : "";
  if (status.textContent !== message) status.textContent = message;
}

function redrawRegion(selector, preventScroll = true) {
  render();
  lesson.querySelector(selector)?.focus({preventScroll});
}

function submitPhrase(answer) {
  checkPhraseAnswer(state.phraseQuiz, answer);
  save();
  redrawRegion("#quiz-result", false);
}

function downloadDraft() {
  const status = document.querySelector("#download-status");
  status.hidden = false;
  if (!state.mockDraft.trim()) {
    status.textContent = "Добавь текст в черновик, чтобы скачать его.";
    return;
  }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([state.mockDraft], {type:"text/plain;charset=utf-8"}));
  link.download = "summary.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  status.textContent = "Черновик подготовлен к скачиванию.";
}

function completeStage() {
  if (state.stage >= 5 && !state.mockDraft.trim()) {
    const draft = document.querySelector("#mock-draft");
    draft.setCustomValidity("Добавь своё summary в поле черновика.");
    draft.reportValidity();
    draft.focus();
    return;
  }
  if (!state.complete.includes(state.stage)) state.complete.push(state.stage);
  if (state.stage === 5 && state.timerEnd) {
    state.timerLeft = Math.max(0, Math.ceil((state.timerEnd-Date.now())/1000));
    state.timerEnd = 0;
  }
  save();
  if (state.stage < stages.length-1) go(state.stage+1);
  else {
    showRoute();
    const status = document.querySelector("#finish");
    status.hidden = false;
    status.scrollIntoView({block:"nearest"});
  }
}

const actions = {
  complete:completeStage,
  "quiz-reveal": () => submitPhrase(null),
  "quiz-next"() {
    nextPhraseQuestion(state.phraseQuiz);
    save();
    redrawRegion("#quiz-question", false);
  },
  "prev-drill":() => moveDrill(-1),
  "next-drill":() => moveDrill(1),
  "toggle-timer"() {
    if (state.timerEnd) {
      state.timerLeft = Math.max(0, Math.ceil((state.timerEnd-Date.now())/1000));
      state.timerEnd = 0;
    } else {
      state.timerEnd = Date.now()+state.timerLeft*1000;
    }
    save();
    updateTimer();
  },
  "reset-timer"() {
    state.timerEnd = 0;
    state.timerLeft = 1500;
    save();
    updateTimer();
  },
  download:downloadDraft
};

function moveDrill(direction) {
  state.drill = (state.drill + direction + paraphrases.length) % paraphrases.length;
  save();
  redrawRegion('[data-action="'+(direction < 0 ? 'prev-drill':'next-drill')+'"]');
}

document.querySelector("#start-button").addEventListener("click", event => {
  event.preventDefault();
  if (location.hash !== "#phrases") history.replaceState(null, "", "#phrases");
  go(2);
});
document.querySelector("#jump-mock").addEventListener("click", () => go(5));
route.addEventListener("click", event => {
  const button = event.target.closest("[data-stage]");
  if (button) go(Number(button.dataset.stage));
});
lesson.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const {reading,choice,quizChoice,action} = button.dataset;
  if (reading !== undefined) {
    state.reading = Number(reading);
    save();
    redrawRegion('[data-reading="'+reading+'"]');
  } else if (choice !== undefined) {
    state.readingAnswers[state.reading] = Number(choice);
    save();
    const current = readings[state.reading];
    const good = Number(choice) === current.correct;
    for (const option of lesson.querySelectorAll("[data-choice]")) {
      option.setAttribute("aria-pressed", option === button);
      option.classList.toggle("wrong", option === button && !good);
    }
    const feedback = lesson.querySelector(".feedback");
    feedback.hidden = false;
    feedback.dataset.result = good ? "good" : "redo";
    feedback.textContent = good ? "Верно. " + current.why : "Попробуй ещё раз. Сверь ответ с мыслью абзаца.";
  } else if (quizChoice !== undefined) {
    submitPhrase(Number(quizChoice));
  } else if (action) {
    actions[action]();
  }
});
lesson.addEventListener("input", event => {
  const {field} = event.target.dataset;
  if (field) {
    const value = event.target.value;
    event.target.setCustomValidity("");
    if (field === "paraphrase") state.paraphraseDrafts[state.drill] = value;
    else state[field] = value;
    if (field === "mockDraft") document.querySelector("#word-count").textContent = "Слов: " + countWords(value) + " / 150";
    save();

  }
});
lesson.addEventListener("change", event => {
  const {criterion} = event.target.dataset;
  if (criterion === undefined) return;
  state.checks[criterion] = event.target.checked;
  save();
  document.querySelector("#check-count").textContent =
    criteria.filter((_, index)=>state.checks[index]).length + " / " + criteria.length;
});
lesson.addEventListener("submit", event => {
  if (event.target.id !== "phrase-form") return;
  event.preventDefault();
  submitPhrase(event.target.elements.answer.value);
});

if (location.hash === "#phrases") go(2);
else render();
setInterval(updateTimer, 250);
