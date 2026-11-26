// CSV parsing and summary logic (no DOM here, so it can be tested with Node).
function parseCSV(text) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.some(x => x.trim() !== '')) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some(x => x.trim() !== '')) rows.push(row);
  return rows;
}

function summarize(rows, categoryCol, valueCol) {
  const header = rows[0], data = rows.slice(1);
  const ci = header.indexOf(categoryCol), vi = header.indexOf(valueCol);
  if (ci < 0 || vi < 0) throw new Error('column not found');
  const byCat = {};
  let total = 0, count = 0, skipped = 0;
  for (const r of data) {
    const v = parseFloat(String(r[vi]).replace(/[^0-9.\-]/g, ''));
    if (Number.isNaN(v)) { skipped++; continue; }
    const k = (r[ci] || '').trim() || '(blank)';
    byCat[k] = (byCat[k] || 0) + v;
    total += v; count++;
  }
  const cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  return { total, count, skipped, average: count ? total / count : 0, cats };
}

if (typeof module !== 'undefined') module.exports = { parseCSV, summarize };
