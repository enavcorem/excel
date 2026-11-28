// 🔑 שקף הקוד בסוף כל יחידת גיליון (28.11). הקוד מ-calc-key.js, שהמחולל (_xlsx/struct_calc.py) כותב.
// לא מקלידים קוד או מספר ביד: SHEET_CODES ו-CALC_KEY בלבד.
// codeSlide(1, { found: 'את המוקש "שורה ≠ הזמנה"', why: 'בבגרות…' })
import { SHEET_CODES } from './calc-key.js';

export function codeSlide(n, { found, why }) {
  return {
    blocks: [
      { type: 'text', html: `<h2>🔑 הקוד של גיליון ${n}</h2>
        <p>כשכל השורות בגיליון ✔, מופיע בתא 🔑 קוד של שלוש ספרות. מקלידים אותו כאן.</p>` },
    ],
    question: {
      type: 'code-numeric',
      prompt: `מה הקוד שקיבלתם בגיליון ${n}?`,
      answer: SHEET_CODES[n],
      explanation: `<p class="ds-found-title">🎯 זיהית ${found}</p><p>${why}</p>`,
      hint: 'הקוד מופיע רק כשכל השורות ✔. חזרו לגיליון: איפה עוד יש 🪤 או ✖?',
    },
  };
}
