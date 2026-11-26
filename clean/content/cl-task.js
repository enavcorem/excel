// ===== עזר: הפניה לאקסל המלווה =====
// בכל הפניה כתובים שם הקובץ ושם הגיליון המדויקים (בקשת המורה, 25.11).
// השמות כאן חייבים להתאים ל-_xlsx/clean_calc.py (FILE1, FILE2, LIB_SHEETS, PIZ_SHEETS). משנים שם? משנים בשני המקומות.
// שקף "🧮 עכשיו לאקסל" כמו ב-dt-task.js של התאריכים (16.11): שקף אחרון משלו, בלי חסימה של ממש.

export const BOOKS = {
  1: {
    file: 'טיוב - ארגז הכלים.xlsx',
    name: 'טיוב - ארגז הכלים',
    sheets: { 0: '0 לפני ואחרי', 1: '1 סינון', 2: '2 מיון', 3: '3 כפולים', 4: '4 פיבוט', 5: '5 הצלבה', 6: '6 עמודת בקרה', 7: '7 רווחים' },
    chapter: 'פרקים 1–2',
  },
  2: {
    file: 'טיוב - סוגי לכלוך.xlsx',
    name: 'טיוב - סוגי לכלוך',
    sheets: { 1: '1 ערכים', 2: '2 קטגוריות', 3: '3 כפילויות', 4: '4 תאריכים ושעות', 5: '5 צורה', 6: '6 תלות', 7: '7 כתובת', 8: '8 טבלה אחרת', 9: '9 נבדק תקין' },
    chapter: 'פרק 3',
  },
};

// "בחוברת טיוב - ארגז הכלים, בגיליון 3 כפולים"
export function where(book, n) {
  const b = BOOKS[book];
  return `בחוברת <b>${b.name}</b>, בגיליון <b>${b.sheets[n]}</b>`;
}

export function download(book, note) {
  const b = BOOKS[book];
  return { type: 'download', file: b.file, label: `חוברת תרגול: ${b.name}`, note: note || `אותו קובץ לכל ${b.chapter}. כבר הורד? ממשיכים בו` };
}

// שקף אחרון בכל יחידה. tasks = מה עושים בגיליון, במשפט אחד או שניים.
export function taskSlide(book, n, tasks) {
  const b = BOOKS[book];
  const right = { text: `עוברים לגיליון "${b.sheets[n]}", עושים את המשימות ובודקים שיש ✔`, correct: true };
  const wrong = [
    { text: 'ממשיכים ישר ליחידה הבאה', correct: false, hint: `רגע, קודם הגיליון. בגיליון "${b.sheets[n]}" מתרגלים את הכלי על 200 שורות אמיתיות, ורק אז ממשיכים.` },
    { text: 'מורידים קובץ חדש לכל יחידה', correct: false, hint: `אין צורך. זה אותו קובץ ל${b.chapter}, ובו גיליון לכל יחידה.` },
  ];
  const options = [...wrong];
  options.splice((n + book) % 3, 0, right);   // התשובה הנכונה לא תמיד באותו מקום
  return {
    blocks: [
      { type: 'text', html: `<h2>🧮 עכשיו לאקסל: גיליון "${b.sheets[n]}"</h2>` },
      { type: 'text', html: `<div class="dt-task"><b>🧮 ${where(book, n)}</b><br>${tasks}</div>` },
      download(book),
      { type: 'text', html: '<p>✔ בכל המשימות? חוזרים ללומדה, ליחידה הבאה.</p>' },
    ],
    question: { type: 'mc', prompt: 'מה עושים עכשיו?', options },
  };
}
