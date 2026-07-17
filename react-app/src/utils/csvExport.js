export const toCSV = (items) => {
  if (!items || !items.length) return '';
  const keys = Object.keys(items[0]);
  const escape = (v='') => String(v).replace(/"/g, '""');
  const header = keys.map(k => `"${escape(k)}"`).join(',') + '\n';
  const rows = items.map(it => keys.map(k => `"${escape(it[k] ?? '')}"`).join(',')).join('\n');
  return header + rows;
};

export const downloadCSV = (items, filename = 'export.csv') => {
  const csv = toCSV(items);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

export default downloadCSV;
