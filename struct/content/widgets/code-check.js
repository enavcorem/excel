// ===== code-numeric: שקף 🔑 הקוד בסוף כל יחידת גיליון (28.11) =====
// למה סוג משלנו: ב-numeric של המנוע, בשיעור, מוצג רק hint אחרי טעות, ו-explanation לא מוצג בכלל.
// כאן, אחרי קוד נכון, מופיע ה-explanation ("🎯 זיהית את המוקש…"). זה כל ההבדל.
// השם מסתיים ב-numeric, ולכן validate-content דורש answer מספרי.
//
// { type: 'code-numeric', prompt: 'מה הקוד…?', answer: 412, explanation: '🎯 …', hint: 'הקוד מופיע רק כש…' }

import { el } from './shared.js';

export function practiceCode(question, onSolved) {
  const wrap = el('div', 'question-block ds-code');
  wrap.appendChild(el('div', 'question-prompt', question.prompt));
  const row = el('div', 'numeric-row');
  const input = el('input', 'input-field ltr-field');
  input.type = 'number';
  input.inputMode = 'numeric';
  input.placeholder = '🔑';
  row.appendChild(input);
  const btn = el('button', 'btn btn-primary', 'בדיקה');
  btn.type = 'button';
  row.appendChild(btn);
  const feedback = el('div', 'feedback');
  const found = el('div', 'ds-found');
  found.hidden = true;
  let solved = false;

  const check = () => {
    if (solved) return;
    const val = parseFloat(input.value);
    if (Number.isNaN(val)) {
      feedback.className = 'feedback hint';
      feedback.textContent = 'צריך להקליד את הקוד: שלוש ספרות.';
      return;
    }
    if (val === question.answer) {
      solved = true;
      feedback.className = 'feedback ok';
      feedback.textContent = '✔ הקוד נכון. כל הגיליון ✔.';
      found.innerHTML = question.explanation || '';
      found.hidden = !question.explanation;
      input.disabled = true;
      btn.disabled = true;
      onSolved(true);
    } else {
      feedback.className = 'feedback hint';
      feedback.innerHTML = question.hint ? ('💡 ' + question.hint) : 'זה לא הקוד של הגיליון הזה. בודקים שוב בתא 🔑.';
    }
  };
  btn.addEventListener('click', check);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });

  wrap.appendChild(row);
  wrap.appendChild(feedback);
  wrap.appendChild(found);
  return wrap;
}
