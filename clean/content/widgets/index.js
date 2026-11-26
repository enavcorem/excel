// ===== רישום הבלוקים הייחודיים ללומדת טיוב מתקדם =====
// המנוע מייבא את הקובץ הזה תמיד, פעם אחת לפני הניתוב הראשון. אל תמחקו אותו.
// צבעים של הקורס — טוקנים על :root ב-clean.css, לא inline.
//
// 25.11: הבלוקים הועתקו מלומדת התאריכים (שהעתיקה אותם מארגז הכלים):
//   sheet, fn-card, steps, shot, operators, download

import { registerBlockRenderer } from '../../js/engine/blocks.js';

import { renderSheet } from './sheet.js';
import { renderFnCard } from './fn-card.js';
import { renderSteps } from './steps.js';
import { renderShot } from './shot.js';
import { renderDownload } from './download.js';
import { enlargeOperators } from './operators.js';

registerBlockRenderer('sheet', renderSheet);
registerBlockRenderer('fn-card', renderFnCard);
registerBlockRenderer('steps', renderSteps);
registerBlockRenderer('shot', renderShot);
registerBlockRenderer('download', renderDownload);

// רק בדפדפן (validate-content טוען את הקובץ הזה גם ב-Node)
if (typeof document !== 'undefined') enlargeOperators();
