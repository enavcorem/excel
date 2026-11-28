// ===== רישום הבלוקים של לומדת "להבין את הדאטה" =====
// המנוע מייבא את הקובץ הזה תמיד, פעם אחת לפני הניתוב הראשון. אל תמחקו אותו.
// צבעים: טוקנים על :root ב-struct.css, לא inline.
// מאיפה: sheet, fn-card, steps, shot, operators, download הועתקו מלומדת התאריכים (25.11), בלי שינוי.

import { registerBlockRenderer } from '../../js/engine/blocks.js';
import { registerQuestionType } from '../../js/engine/question-types.js';

import { renderSheet } from './sheet.js';
import { renderFnCard } from './fn-card.js';
import { renderSteps } from './steps.js';
import { renderShot } from './shot.js';
import { renderDownload } from './download.js';
import { enlargeOperators } from './operators.js';
import { practiceCode } from './code-check.js';

registerBlockRenderer('sheet', renderSheet);
registerBlockRenderer('fn-card', renderFnCard);
registerBlockRenderer('steps', renderSteps);
registerBlockRenderer('shot', renderShot);
registerBlockRenderer('download', renderDownload);

// 28.11: שקף 🔑 בסוף כל יחידת גיליון. מציג "🎯 זיהית…" אחרי קוד נכון (code-check.js מסביר למה).
// רק בשיעור. במבחן לא משתמשים בו.
registerQuestionType('code-numeric', { practice: practiceCode });

// רק בדפדפן (validate-content טוען את הקובץ הזה גם ב-Node)
if (typeof document !== 'undefined') enlargeOperators();
