// ===== מקור האמת היחיד למבנה הקורס =====
// כל פרק ויחידה מוגדרים כאן פעם אחת. גם מפת המסלול וגם לוגיקת הנעילה
// קוראות מהרשימה הזאת בלבד. להוספת יחידה: אובייקט חדש ל-units + קובץ
// תוכן תחת content/chX/. אין צורך לגעת בשום קובץ אחר.

// ⚠️ מזהה הקורס. ממנו נגזרים מפתחות ה-localStorage של התלמידות
// ('struct_data_v3' ו-'struct_current_key_v3'). שינוי הערך כאן
// אחרי שתלמידות כבר נכנסו = התקדמות שנראית להן כאילו נמחקה.
export const COURSE_ID = 'struct';

export const COURSE = {
  title: 'להבין את הדאטה',
  icon: '🧩',
  welcome: {
    f: 'ברוכה הבאה ללהבין את הדאטה! קודם מבינים מה שורה אחת, ורק אז מחשבים 🧩',
    m: 'ברוך הבא ללהבין את הדאטה! קודם מבינים מה שורה אחת, ורק אז מחשבים 🧩',
    p: 'ברוכים הבאים ללהבין את הדאטה! קודם מבינים מה שורה אחת, ורק אז מחשבים 🧩', // תצוגת מורה / קורס voice: 'plural'
  },
  finaleText: 'סיימתם את להבין את הדאטה: מה שורה אחת, איך טבלאות מתחברות, ואיך מפרקים שאלה לשלבים 🧩',
  teacherTitle: '🧩 לוח מורה — להבין את הדאטה',

  // גבעול לומד בכיתה עם הלומדה על הלוח, צביה לבד. כמו בתאריכים.
  classMode: true,

  // 25.11: כל הפרקים פתוחים (כמו בתאריכים מ-12.11: נעילה לפי הסדר מייאשת בכיתה).
  // פרקים 1–3 unordered (מבחן נפתח אחרי השיעורים). פרק 4 מסודר בכוונה: תחנה נפתחת אחרי הקודמת, כמו מנעולים.
  openChapters: true,
};

export const CHAPTERS = [
  // 28.11: האקסל מוביל, הלומדה מלווה. יחידה ds-sN לכל גיליון בחוברת (פתיחה, 🧮, 🆘, 🔑).
  // הפטור והיחידות הישנות (ds-ch1-u0 … ds-ch3-u4) ירדו מכאן. הקבצים שלהם נשארו ב-chK/.
  // estMinutes כולל את העבודה בגיליון.
  {
    id: 'ds-ch1', number: 1, title: 'מה שורה אחת', icon: '🧾', colorVar: 'chapter-1', unordered: true,
    units: [
      { id: 'ds-s0', title: 'גיליון 0: איך עובדים', type: 'lesson', icon: '🧮', estMinutes: 5, modulePath: 'ch1/ds-s0.js' },
      { id: 'ds-s1', title: 'גיליון 1: כמה הזמנות', type: 'lesson', icon: '🧋', estMinutes: 15, modulePath: 'ch1/ds-s1.js' },
      { id: 'ds-s2', title: 'גיליון 2: מפתח מורכב', type: 'lesson', icon: '🔑', estMinutes: 15, modulePath: 'ch1/ds-s2.js' },
      { id: 'ds-s3', title: 'גיליון 3: שורה לכל שנה', type: 'lesson', icon: '📆', estMinutes: 15, modulePath: 'ch1/ds-s3.js' },
      { id: 'ds-ch1-quiz', title: 'מבחן פרק: מה שורה אחת', type: 'quiz', icon: '🏁', estMinutes: 8, modulePath: 'ch1/ch1-quiz.js' },
    ],
  },
  {
    id: 'ds-ch2', number: 2, title: 'כמה טבלאות', icon: '🔗', colorVar: 'chapter-2', unordered: true,
    units: [
      { id: 'ds-s4', title: 'גיליון 4: להביא מטבלה אחרת', type: 'lesson', icon: '🔗', estMinutes: 15, modulePath: 'ch2/ds-s4.js' },
      { id: 'ds-s5', title: 'גיליון 5: מספר או טקסט', type: 'lesson', icon: '🪞', estMinutes: 12, modulePath: 'ch2/ds-s5.js' },
      { id: 'ds-s6', title: 'גיליון 6: שורות מול הזמנות', type: 'lesson', icon: '🍕', estMinutes: 12, modulePath: 'ch2/ds-s6.js' },
      { id: 'ds-ch2-quiz', title: 'מבחן פרק: כמה טבלאות', type: 'quiz', icon: '🏁', estMinutes: 7, modulePath: 'ch2/ch2-quiz.js' },
    ],
  },
  {
    id: 'ds-ch3', number: 3, title: 'לפצח שאלה', icon: '🧠', colorVar: 'chapter-3', unordered: true,
    units: [
      { id: 'ds-s7', title: 'גיליון 7: עמודת עזר', type: 'lesson', icon: '🧩', estMinutes: 15, modulePath: 'ch3/ds-s7.js' },
      { id: 'ds-s8', title: 'גיליון 8: שני שלבים', type: 'lesson', icon: '🪜', estMinutes: 15, modulePath: 'ch3/ds-s8.js' },
      { id: 'ds-ch3-quiz', title: 'מבחן פרק: לפצח שאלה', type: 'quiz', icon: '🏁', estMinutes: 7, modulePath: 'ch3/ch3-quiz.js' },
    ],
  },
  {
    id: 'ds-ch4', number: 4, title: 'חקירה: סרט-נא', icon: '🎬', colorVar: 'chapter-4',
    units: [
      { id: 'ds-ch4-u0', title: '🚪 השער', type: 'lesson', icon: '🚪', estMinutes: 8, modulePath: 'ch4/ch4-u0-gate.js' },
      { id: 'ds-ch4-t1', title: 'תחנה 1: כמה הזמנות?', type: 'lab', icon: '🔑', estMinutes: 6, modulePath: 'ch4/ch4-t1.js' },
      { id: 'ds-ch4-t2', title: 'תחנה 2: כמה שווה הזמנה?', type: 'lab', icon: '🔑', estMinutes: 6, modulePath: 'ch4/ch4-t2.js' },
      { id: 'ds-ch4-t3', title: 'תחנה 3: מועדון הלקוחות', type: 'lab', icon: '🔑', estMinutes: 10, modulePath: 'ch4/ch4-t3.js' },
      { id: 'ds-ch4-t4', title: 'תחנה 4: איזה קולנוע?', type: 'lab', icon: '🔑', estMinutes: 12, modulePath: 'ch4/ch4-t4.js' },
      { id: 'ds-ch4-t5', title: 'תחנה 5: קהל חדש', type: 'lab', icon: '🔑', estMinutes: 12, modulePath: 'ch4/ch4-t5.js' },
      { id: 'ds-ch4-t6', title: 'תחנה 6: המנעול האחרון', type: 'lab', icon: '🔓', estMinutes: 12, modulePath: 'ch4/ch4-t6.js' },
      { id: 'ds-ch4-final', title: 'מבחן מסכם: להבין את הדאטה', type: 'quiz', icon: '🏆', estMinutes: 12, modulePath: 'ch4/ch4-final.js', isGrandFinale: true },
    ],
  },
];

// ===== עזרי מניפסט =====
// לוגיקה גנרית שלא תלויה בקורס. המנוע מייבא את הפונקציות האלה מהמניפסט,
// ולכן הן חייבות להיות מיוצאות מכאן בכל לומדה. new-course.mjs מוסיף אותן
// אוטומטית — אין צורך לכתוב או לערוך אותן ביד.

export function getFlatUnits() {
  const flat = [];
  CHAPTERS.forEach(ch => {
    ch.units.forEach(u => {
      flat.push({ ...u, chapterId: ch.id, chapterNumber: ch.number, chapterTitle: ch.title, colorVar: ch.colorVar });
    });
  });
  return flat;
}

export function findUnit(unitId) {
  return getFlatUnits().find(u => u.id === unitId) || null;
}

export function findChapter(chapterId) {
  return CHAPTERS.find(ch => ch.id === chapterId) || null;
}

// היחידה שבאה מיד אחרי unitId ברצף הכולל (לא לפי שם, לפי הסדר במניפסט) —
// null אם זו היחידה האחרונה בקורס (המבחן המסכם).
export function getNextUnit(unitId) {
  const flat = getFlatUnits();
  const idx = flat.findIndex(u => u.id === unitId);
  if (idx === -1 || idx === flat.length - 1) return null;
  return flat[idx + 1];
}

// הפרק שבא מיד אחרי chapterId — null אם זה הפרק האחרון.
export function getNextChapter(chapterId) {
  const idx = CHAPTERS.findIndex(ch => ch.id === chapterId);
  if (idx === -1 || idx === CHAPTERS.length - 1) return null;
  return CHAPTERS[idx + 1];
}
