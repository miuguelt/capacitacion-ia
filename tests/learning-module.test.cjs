// Pruebas del módulo de aprendizaje: CRTT+L, objetivos, preguntas de cierre, glosario y ruta esencial.
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const L = require(path.join(ROOT, "js", "learning-module.js"));
const { CANVAS_EXERCISES } = require(path.join(ROOT, "js", "canvas-exercises.js"));

const FULL = {
  contexto: "Notas de una reunión del comité académico.",
  rol: "relator de comités",
  tarea: "Extrae compromisos con responsable y fecha.",
  entrega: "Tabla Markdown.",
  tono: "Formal",
  limites: "No inventes datos.\n\nSi falta una fecha, escribe [pendiente]."
};

test("CRTTL_PARTS sigue el orden canónico Contexto, Rol, Tarea, Tono y Límites", () => {
  assert.deepEqual(L.CRTTL_PARTS.map(p => p.label), ["Contexto", "Rol", "Tarea", "Tono", "Límites"]);
});

test("evaluateCrttl califica cada parte y da el consejo de la primera que falta", () => {
  const full = L.evaluateCrttl(FULL);
  assert.equal(full.percent, 100);
  assert.equal(full.level, "completo");
  assert.match(full.tip, /cinco partes/);

  const empty = L.evaluateCrttl();
  assert.equal(empty.percent, 0);
  assert.equal(empty.level, "critico");
  assert.match(empty.tip, /contexto/);

  const partial = L.evaluateCrttl({ ...FULL, tono: "", limites: "   " });
  assert.equal(partial.percent, 60);
  assert.equal(partial.level, "avance");
  assert.equal(partial.checks.tono, false);
  assert.match(partial.tip, /tono/);

  const oneOnly = L.evaluateCrttl({ contexto: FULL.contexto, rol: 42 });
  assert.equal(oneOnly.percent, 20);
  assert.equal(oneOnly.level, "critico");
});

test("composeCrttlPrompt arma el prompt en el mismo orden que los ejercicios de Canvas", () => {
  const prompt = L.composeCrttlPrompt(FULL);
  const order = ["Contexto:", "Rol: Actúa como", "Tarea:", "Entrega:", "Tono:", "Límites:"].map(k => prompt.indexOf(k));
  assert.ok(order.every(i => i >= 0));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.match(prompt, /- No inventes datos\.\n- Si falta una fecha/);

  const blank = L.composeCrttlPrompt();
  assert.match(blank, /\[describe la situación\]/);
  assert.match(blank, /\[define el rol\]/);
  assert.match(blank, /\[pide un producto concreto\]/);
  assert.match(blank, /\[define el tono\]/);
  assert.match(blank, /- \[escribe qué está prohibido\]/);
  assert.doesNotMatch(blank, /Entrega:/);
});

test("cada día tiene 4 objetivos, una evidencia y 5 preguntas bien formadas", () => {
  assert.deepEqual(Object.keys(L.LEARNING_DAYS), ["1", "2", "3", "4"]);
  for (const day of Object.values(L.LEARNING_DAYS)) {
    assert.equal(day.objectives.length, 4);
    assert.ok(day.evidence.length > 20);
    assert.equal(day.quiz.length, 5);
    for (const q of day.quiz) {
      assert.equal(q.options.length, 3);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 3);
      assert.ok(q.explanation.length > 30);
    }
    // La respuesta correcta no siempre está en la misma posición.
    assert.ok(new Set(day.quiz.map(q => q.answer)).size > 1);
  }
});

test("gradeLearningQuiz califica, explica y trata como incorrectas las no respondidas", () => {
  const right = L.LEARNING_DAYS[1].quiz.map(q => q.answer);
  const perfect = L.gradeLearningQuiz(1, right);
  assert.equal(perfect.correct, 5);
  assert.equal(perfect.unanswered, 0);
  assert.match(perfect.message, /Excelente/);

  const oneWrong = right.slice();
  oneWrong[0] = (oneWrong[0] + 1) % 3;
  const almost = L.gradeLearningQuiz(1, oneWrong);
  assert.equal(almost.correct, 4);
  assert.match(almost.message, /Muy bien/);
  assert.equal(almost.results[0].correct, false);
  assert.equal(almost.results[0].answer, L.LEARNING_DAYS[1].quiz[0].options[L.LEARNING_DAYS[1].quiz[0].answer]);

  const none = L.gradeLearningQuiz(2, null);
  assert.equal(none.correct, 0);
  assert.equal(none.unanswered, 5);
  assert.match(none.message, /Repasa/);

  assert.throws(() => L.gradeLearningQuiz(9, []), /día 9/);
});

test("learningFeedbackText distingue correcta, incorrecta y sin responder", () => {
  const base = { explanation: "Porque sí.", answer: "Opción B" };
  assert.match(L.learningFeedbackText({ ...base, answered: true, correct: true }), /^✓ Correcto/);
  assert.match(L.learningFeedbackText({ ...base, answered: true, correct: false }), /^✗ Incorrecto\. Respuesta correcta: Opción B/);
  assert.match(L.learningFeedbackText({ ...base, answered: false, correct: false }), /^Sin responder/);
  // Sin punto doble cuando la opción ya termina en punto.
  assert.match(L.learningFeedbackText({ ...base, answer: "Abro la fuente.", answered: false, correct: false }), /Abro la fuente\. Porque/);
});

test("el glosario se filtra sin distinguir tildes ni mayúsculas y se ordena", () => {
  assert.ok(L.LEARNING_GLOSSARY.length >= 20);
  const all = L.filterLearningGlossary("");
  assert.equal(all.length, L.LEARNING_GLOSSARY.length);
  const sorted = all.map(i => i.term);
  assert.deepEqual(sorted, [...sorted].sort((a, b) => a.localeCompare(b, "es")));
  assert.deepEqual(L.filterLearningGlossary("ALUCINACION").map(i => i.term), ["Alucinación"]);
  assert.ok(L.filterLearningGlossary("servidor").some(i => i.term.startsWith("BFF")));
  assert.deepEqual(L.filterLearningGlossary("zzz"), []);
  assert.deepEqual(L.filterLearningGlossary("x", [{ term: "X", definition: "y", day: 1 }]).length, 1);
  assert.equal(L.normalizeLearningText(null), "");
  for (const item of L.LEARNING_GLOSSARY) assert.ok([1, 2, 3, 4].includes(item.day), item.term);
});

test("la ruta esencial existe en el banco y dura menos de 3 horas", () => {
  const resolved = L.resolveCanvasEssentialRoute(CANVAS_EXERCISES);
  assert.equal(resolved.steps.length, L.CANVAS_ESSENTIAL_ROUTE.length);
  assert.ok(resolved.totalMinutes > 0 && resolved.totalMinutes < 180, resolved.totalMinutes);
  assert.equal(new Set(resolved.steps.map(s => s.mode)).size, resolved.steps.length);
  // Entradas que no existen en el banco se ignoran.
  const partial = L.resolveCanvasEssentialRoute({ a: [{ code: "1A", title: "T", level: "Básico", duration: "20 min" }] },
    [{ mode: "a", index: 0, why: "x" }, { mode: "a", index: 5, why: "y" }, { mode: "b", index: 0, why: "z" }]);
  assert.equal(partial.steps.length, 1);
  assert.equal(partial.totalMinutes, 20);
  assert.equal(L.resolveCanvasEssentialRoute().steps.length, 0);
});

test("learningMinutes y formatLearningMinutes", () => {
  assert.equal(L.learningMinutes("35 min"), 35);
  assert.equal(L.learningMinutes(undefined), 0);
  assert.equal(L.formatLearningMinutes(45), "45 min");
  assert.equal(L.formatLearningMinutes(120), "2 h");
  assert.equal(L.formatLearningMinutes(160), "2 h 40 min");
});

test("el HTML escapa el contenido y expone los atributos que usa app.js", () => {
  assert.equal(L.escapeLearningHtml(`<a href="x">'&'</a>`), "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
  assert.equal(L.escapeLearningHtml(null), "");

  const objectives = L.buildLearningObjectivesHtml(3);
  assert.match(objectives, /Al terminar el Día 3/);
  assert.equal((objectives.match(/<li>/g) || []).length, 4);

  const quiz = L.buildLearningQuizHtml(4);
  assert.equal((quiz.match(/<fieldset/g) || []).length, 5);
  assert.equal((quiz.match(/type="radio"/g) || []).length, 15);
  assert.match(quiz, /name="quiz-d4-q0"/);
  assert.match(quiz, /data-quiz-score/);

  const glossary = L.buildLearningGlossaryHtml(L.filterLearningGlossary("token"));
  assert.match(glossary, /<dt>Token <span class="learning-glossary-day">Día 1<\/span><\/dt>/);
  assert.match(L.buildLearningGlossaryHtml([]), /No hay términos/);

  const route = L.buildCanvasEssentialRouteHtml(L.resolveCanvasEssentialRoute(CANVAS_EXERCISES));
  assert.match(route, /Ruta esencial de Canvas: 6 ejercicios en 2 h \d+ min/);
  assert.equal((route.match(/data-essential-mode=/g) || []).length, 6);
});
