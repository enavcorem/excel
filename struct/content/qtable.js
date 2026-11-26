// טבלה בתוך שאלת מבחן (במבחן אין בלוקים, רק prompt). כלל: שאלה על נתונים מציגה את הטבלה באותה שאלה.
// tbl(['שם', 'שנה'], [['נועה', 2023], ...])
export function tbl(headers, rows) {
  const th = headers.map(h => `<th>${h}</th>`).join('');
  const tr = rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('');
  return `<table class="content-table"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>`;
}
