// ===== מקור האמת היחיד למבנה הקורס =====
// כל פרק ויחידה מוגדרים כאן פעם אחת. גם מפת המסלול וגם לוגיקת הנעילה
// קוראות מהרשימה הזאת בלבד. להוספת יחידה: אובייקט חדש ל-units + קובץ
// תוכן תחת content/chX/. אין צורך לגעת בשום קובץ אחר.

// ⚠️ מזהה הקורס. ממנו נגזרים מפתחות ה-localStorage של התלמידות
// ('clean_data_v3' ו-'clean_current_key_v3'). שינוי הערך כאן
// אחרי שתלמידות כבר נכנסו = התקדמות שנראית להן כאילו נמחקה.
export const COURSE_ID = 'clean';

export const COURSE = {
  title: 'טיוב מתקדם',
  icon: '🧹',
  welcome: {
    f: 'ברוכה הבאה לטיוב מתקדם! סינון קודם, וכל כלי אחר כשיש לו סיבה 🧹',
    m: 'ברוך הבא לטיוב מתקדם! סינון קודם, וכל כלי אחר כשיש לו סיבה 🧹',
    p: 'ברוכים הבאים לטיוב מתקדם! סינון קודם, וכל כלי אחר כשיש לו סיבה 🧹', // תצוגת מורה / קורס voice: 'plural'
  },
  finaleText: 'סיימתם את לומדת הטיוב המתקדם. יודעים איזה כלי לבחור לכל כלל, ומתעדים כמו בבגרות 🧹',
  teacherTitle: '🧹 לוח מורה — טיוב מתקדם',

  // מצב כיתה, כמו בתאריכים: ?class=1 על מחשב המורה פותח הכול ומסתיר XP, לשיעור בגבעול.
  classMode: true,

  // כמו בתאריכים (12.11): בלי נעילה לפי הסדר. האקסל המלווה מוביל, והחובה לעבור כל יחידה
  // לפי הסדר מייאשת בכיתה. מבחן נפתח רק אחרי השיעורים של אותו פרק (כך המנוע עובד).
  openChapters: true,
};

// 25.11, עבודת לילה (רץ 1). התכנון: _עבודת לילה\טיוב ודאטה 25.11\רץ 1\תכנון.md
// שלוש חוברות: "טיוב - ארגז הכלים" (פרקים 1–2), "טיוב - סוגי לכלוך" (פרק 3), והמשימה המסכמת.
// נבנות ב-_xlsx\clean_*.py. הפניה לגיליון: cl-task.js.
export const CHAPTERS = [
  {
    id: 'cl-ch0', number: 1, title: 'למה לטייב?', icon: '⚖️', colorVar: 'chapter-1', unordered: true,
    units: [
      { id: 'cl-ch0-u1', title: 'אותה שאלה, שתי תשובות', type: 'lesson', icon: '⚖️', estMinutes: 6, modulePath: 'ch0/ch0-u1-why.js' },
      { id: 'cl-ch0-u2', title: 'הנוהל, והדרך: סינון קודם', type: 'lesson', icon: '🧭', estMinutes: 7, modulePath: 'ch0/ch0-u2-method.js' },
    ],
  },
  {
    id: 'cl-ch1', number: 2, title: 'ארגז הכלים', icon: '🧰', colorVar: 'chapter-2', unordered: true,
    units: [
      { id: 'cl-ch1-exemption', title: 'אתגר פטור: ארגז הכלים', type: 'exemption', icon: '🎯', estMinutes: 8, modulePath: 'ch1/ch1-exemption.js' },
      { id: 'cl-ch1-u1', title: 'סינון: ברירת המחדל', type: 'lesson', icon: '🔽', estMinutes: 7, modulePath: 'ch1/ch1-u1-filter.js' },
      { id: 'cl-ch1-u2', title: 'מיון: מה שהמסנן לא מראה', type: 'lesson', icon: '↕️', estMinutes: 6, modulePath: 'ch1/ch1-u2-sort.js' },
      { id: 'cl-ch1-u3', title: 'כפולים: עיצוב מותנה ומפתח משורשר', type: 'lesson', icon: '👯', estMinutes: 8, modulePath: 'ch1/ch1-u3-duplicates.js' },
      { id: 'cl-ch1-u4', title: 'פיבוט שכיחויות: כמה מכל ערך', type: 'lesson', icon: '🔄', estMinutes: 6, modulePath: 'ch1/ch1-u4-pivot.js' },
      { id: 'cl-ch1-u5', title: 'הצלבה עם טבלה אחרת', type: 'lesson', icon: '🔗', estMinutes: 8, modulePath: 'ch1/ch1-u5-lookup.js' },
      { id: 'cl-ch1-u6', title: 'עמודת בקרה: IF ו-AND/OR', type: 'lesson', icon: '🚦', estMinutes: 8, modulePath: 'ch1/ch1-u6-control.js' },
      { id: 'cl-ch1-u7', title: 'רווחים שלא רואים: LEN ו-TRIM', type: 'lesson', icon: '␣', estMinutes: 6, modulePath: 'ch1/ch1-u7-spaces.js' },
    ],
  },
  {
    id: 'cl-ch2', number: 3, title: 'סוגי לכלוך', icon: '🦠', colorVar: 'chapter-3', unordered: true,
    units: [
      { id: 'cl-ch2-u1', title: 'ריק, טווח וטקסט במקום מספר', type: 'lesson', icon: '🔢', estMinutes: 7, modulePath: 'ch2/ch2-u1-values.js' },
      { id: 'cl-ch2-u2', title: 'קטגוריות: כתיב, נרדפים וכן/לא', type: 'lesson', icon: '🏷️', estMinutes: 6, modulePath: 'ch2/ch2-u2-categories.js' },
      { id: 'cl-ch2-u3', title: 'כפילויות: לא תמיד זהות בכל העמודות', type: 'lesson', icon: '👯', estMinutes: 7, modulePath: 'ch2/ch2-u3-duplicates.js' },
      { id: 'cl-ch2-u4', title: 'תאריכים ושעות שבורות', type: 'lesson', icon: '🕓', estMinutes: 8, modulePath: 'ch2/ch2-u4-dates-hours.js' },
      { id: 'cl-ch2-u5', title: 'צורה ותו ראשון', type: 'lesson', icon: '🔤', estMinutes: 6, modulePath: 'ch2/ch2-u5-shape.js' },
      { id: 'cl-ch2-u6', title: 'תלות בין עמודות', type: 'lesson', icon: '🔗', estMinutes: 8, modulePath: 'ch2/ch2-u6-dependency.js' },
      { id: 'cl-ch2-u7', title: 'כתובת: טקסט לעמודות', type: 'lesson', icon: '🏠', estMinutes: 7, modulePath: 'ch2/ch2-u7-address.js' },
      { id: 'cl-ch2-u8', title: 'קוד מטבלה אחרת, וקצה הטבלה', type: 'lesson', icon: '📇', estMinutes: 7, modulePath: 'ch2/ch2-u8-other-table.js' },
      { id: 'cl-ch2-u9', title: '"נבדק, תקין", ומה עוד יכול להופיע', type: 'lesson', icon: '✅', estMinutes: 6, modulePath: 'ch2/ch2-u9-checked.js' },
    ],
  },
  {
    id: 'cl-ch3', number: 4, title: 'מפת החלטה ומשימה', icon: '🗺️', colorVar: 'chapter-4', unordered: true,
    units: [
      { id: 'cl-ch3-map', title: 'מפת החלטה: איזה כלי לכלל הזה', type: 'lesson', icon: '🗺️', estMinutes: 8, modulePath: 'ch3/ch3-map.js' },
      { id: 'cl-ch3-mission', title: 'משימה מסכמת: הרשמה לחוגים', type: 'lab', icon: '🧩', estMinutes: 60, modulePath: 'ch3/ch3-mission.js' },
      { id: 'cl-ch3-quiz', title: 'מבחן מסכם: טיוב מתקדם', type: 'quiz', icon: '🏆', estMinutes: 12, modulePath: 'ch3/ch3-quiz.js', isGrandFinale: true },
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
