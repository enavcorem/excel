// עזר לכל הפרקים: שקף "🧮 עכשיו לאקסל" שמפנה לגיליון בחוברת המלווה, ושמות הקבצים.
// שמות הגיליונות = SHEETS ב-_xlsx/struct_calc.py. struct_build.py verify בודק שהם זהים.
// משנים שם גיליון? משנים בשני המקומות.

// 29.11, בקשת המורה: חוברת לכל פרק. בשיעור אחד לא מסיימים, ובחוברת אחת גדולה קשה למצוא איפה עצרו.
// אותם שמות וגיליונות כמו CHAPTER_FILES ב-_xlsx/struct_calc.py (struct_build.py verify בודק). כל רשומה בשורה אחת.
export const XL_FILES = {
  1: { file: 'להבין את הדאטה - פרק 1.xlsx', label: 'חוברת פרק 1: מה שורה אחת', sheets: [0, 1, 2, 3] },
  2: { file: 'להבין את הדאטה - פרק 2.xlsx', label: 'חוברת פרק 2: כמה טבלאות', sheets: [4, 5, 6] },
  3: { file: 'להבין את הדאטה - פרק 3.xlsx', label: 'חוברת פרק 3: לפצח שאלה', sheets: [7, 8] },
};
// החוברת שבה נמצא גיליון n
export function xlOf(n) {
  return Object.values(XL_FILES).find((x) => x.sheets.includes(n));
}
// ליחידות הישנות שעוד מייבאות שם קובץ אחד (לא במניפסט)
export const XL_FILE = XL_FILES[1].file;
export const XL_LABEL = XL_FILES[1].label;
export const CINEMA_FILE = 'חקירה - סרט-נא.xlsx';

export const SHEET_NAMES = {
  0: '0 איך עובדים',
  1: '1 כמה הזמנות',
  2: '2 מפתח מורכב',
  3: '3 שורה לכל שנה',
  4: '4 להביא מטבלה אחרת',
  5: '5 מספר או טקסט',
  6: '6 שורות מול הזמנות',
  7: '7 עמודת עזר',
  8: '8 שני שלבים',
};

// "בחוברת להבין את הדאטה - פרק 1, בגיליון 3 שורה לכל שנה"
export function where(n) {
  return `בחוברת <b>${xlOf(n).file.replace('.xlsx', '')}</b>, בגיליון <b>${SHEET_NAMES[n]}</b>`;
}

// ===== 28.11: האקסל מוביל, הלומדה מלווה. יחידה ds-sN לכל גיליון: פתיחה, 🧮, 🆘, 🔑 =====
// החוזה: _עבודת לילה/להבין את הדאטה 28.11/מפת הפרק.md.
// taskSlide = 🧮 (כאן), helpSlide = 🆘 (כאן), codeSlide = 🔑 (ds-code.js, כי הוא מייבא את calc-key.js).

// 🧮 עכשיו לאקסל. בלי שאלה, ולכן "הבא" פתוח: מי שנתקעת ממשיכה ל-🆘, ומי שסיימה ל-🔑.
// taskSlide(3, 'א–ה')    (text: שורה נוספת, רשות)
export function taskSlide(n, rows, text) {
  return {
    blocks: [
      { type: 'text', html: `<h2>🧮 עכשיו לאקסל: גיליון ${SHEET_NAMES[n]}</h2>` },
      { type: 'text', html: `<div class="ds-task"><b>🧮 ${where(n)}</b>, משימות <b>${rows}</b>.${text ? `<br>${text}` : ''}</div>` },
      { type: 'download', file: xlOf(n).file, label: xlOf(n).label, note: 'כבר הורדתם את החוברת של הפרק? ממשיכים באותו קובץ, מאיפה שעצרתם. נפתח גם בגוגל שיטס' },
      { type: 'text', html: `<ul class="ds-facts">
          <li>🟨 כותבים בתא הצהוב, ותא הבדיקה שלידו מגיב מיד.</li>
          <li>✔ נכון. ממשיכים למשימה הבאה.</li>
          <li>🪤 נפלתם במוקש מוכר. התא אומר את שם המוקש ואת האות, למשל <b>🆘 ← ב</b>.</li>
          <li>✖ עוד לא. התא נותן רמז, וגם הוא מפנה לאות.</li>
          <li>🔑 כשכל השורות ✔, מופיע קוד. מקלידים אותו בשקף האחרון של היחידה.</li>
        </ul>` },
      { type: 'text', html: n === 0
        ? '<p class="ds-q">יש ✔ וקוד? השקף הבא מחכה לקוד.</p>'   // בגיליון 0 אין 🆘: משימה אחת, ניסיון
        : '<p class="ds-q">נתקעתם יותר מ-3 דקות? השקף הבא, 🆘, מסביר כל משימה. כבר יש לכם קוד? שני שקפים קדימה.</p>' },
    ],
  };
}

// 🆘 נתקעתם? שקף אחד, בלי שאלה. בלוק <details> לכל משימה, ובתוכו עוד <details> של "כמעט פתרון".
// helpSlide(1, [{ l: 'ב', title: 'כמה הזמנות', ask: '…', trap: '…', start: '…', almost: '…' }, …])
// l = האות שתא הבדיקה מפנה אליה (בלומדה: גיליון N ← 🆘 ← l). trap רשות.
// opts (רשות, לתחנות בפרק 4): heading, lead, footer, before (בלוקים שבאים לפני הכותרת, למשל הסיפור של התחנה).
export function helpSlide(n, items, opts = {}) {
  const blocks = items.map((it) => `
    <details class="ds-help" data-help="${n}-${it.l}">
      <summary><b>${it.l}</b> · ${it.title}</summary>
      <div class="ds-help-body">
        <p><b>מה שואלים:</b> ${it.ask}</p>
        ${it.trap ? `<p class="ds-help-trap"><b>🪤 המוקש:</b> ${it.trap}</p>` : ''}
        <p><b>איפה להתחיל:</b> ${it.start}</p>
        <details class="ds-almost">
          <summary>כמעט פתרון</summary>
          <div class="ds-help-body">${it.almost}</div>
        </details>
      </div>
    </details>`).join('');
  return {
    blocks: [
      ...(opts.before || []),
      { type: 'text', html: `<h2>${opts.heading || `🆘 נתקעתם? גיליון ${n}`}</h2>
        <p>${opts.lead || 'פותחים רק את המשימה שבה נתקעתם. תא הבדיקה אומר איזו אות. "כמעט פתרון" נותן את הדרך, לא את המספר.'}</p>` },
      { type: 'text', html: `<div class="ds-help-list">${blocks}</div>` },
      { type: 'text', html: `<p class="ds-small">${opts.footer || 'הבנתם? חוזרים לגיליון. כשכל השורות ✔, השקף הבא מחכה לקוד.'}</p>` },
    ],
  };
}
