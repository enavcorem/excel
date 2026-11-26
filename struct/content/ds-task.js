// עזר לכל הפרקים: שקף "🧮 עכשיו לאקסל" שמפנה לגיליון בחוברת המלווה, ושמות הקבצים.
// שמות הגיליונות = SHEETS ב-_xlsx/struct_calc.py. struct_build.py verify בודק שהם זהים.
// משנים שם גיליון? משנים בשני המקומות.

export const XL_FILE = 'דף עבודה - להבין את הדאטה.xlsx';
export const XL_LABEL = 'דף עבודה: להבין את הדאטה';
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

// "בחוברת דף עבודה - להבין את הדאטה, בגיליון 3 שורה לכל שנה"
export function where(n) {
  return `בחוברת <b>${XL_FILE.replace('.xlsx', '')}</b>, בגיליון <b>${SHEET_NAMES[n]}</b>`;
}

// שקף אחרון ביחידה שיש לה גיליון. כמו taskSlide בלומדת התאריכים: לא חוסם, רק מזכיר את הסדר.
// taskSlide(3, 'א–ה', 'מה עושים בגיליון')
export function taskSlide(n, rows, text) {
  const right = { text: `פותחים את גיליון ${SHEET_NAMES[n]}, עושים את המשימות ובודקים שיש ✔`, correct: true };
  const wrong = [
    { text: 'ממשיכים ישר ליחידה הבאה בלומדה', correct: false, hint: `רגע, קודם הגיליון. שם מתרגלים על נתונים אמיתיים את מה שלמדנו עכשיו, ורק אחר כך ממשיכים.` },
    { text: 'מורידים קובץ חדש לכל יחידה', correct: false, hint: 'אין צורך. זה אותו קובץ לפרקים 1–3, ובו גיליון לכל יחידה שיש בה תרגול.' },
  ];
  const options = [...wrong];
  options.splice(n % 3, 0, right);   // התשובה הנכונה לא תמיד באותו מקום
  return {
    blocks: [
      { type: 'text', html: `<h2>🧮 עכשיו לאקסל: גיליון ${SHEET_NAMES[n]}</h2>` },
      { type: 'text', html: `<div class="ds-task"><b>🧮 ${where(n)}</b>, משימות <b>${rows}</b>.<br>${text}</div>` },
      { type: 'download', file: XL_FILE, label: XL_LABEL, note: 'כבר הורדתם? משתמשים באותו קובץ. נפתח גם בגוגל שיטס' },
      { type: 'text', html: '<p>✔ בכל המשימות? חוזרים ללומדה, ליחידה הבאה.</p>' },
    ],
    question: { type: 'mc', prompt: 'מה עושים עכשיו?', options },
  };
}
