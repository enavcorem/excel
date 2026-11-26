// ===== רישום הבלוקים של לומדת "להבין את הדאטה" =====
// המנוע מייבא את הקובץ הזה תמיד, פעם אחת לפני הניתוב הראשון. אל תמחקו אותו.
// צבעים: טוקנים על :root ב-struct.css, לא inline.
// מאיפה: sheet, fn-card, steps, shot, operators, download הועתקו מלומדת התאריכים (25.11), בלי שינוי.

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
