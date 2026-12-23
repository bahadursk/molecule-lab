// Small text renderer for the chapter format: **bold**, *italic*, `code`, H~2~O, 10^3^, lists, tables.
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function inline(s) {
  const code = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => { code.push(c); return '\u0001' + (code.length - 1) + '\u0002'; });
  s = esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/~([^~\s]+)~/g, '<sub>$1</sub>')
    .replace(/\^([^\^\s]+)\^/g, '<sup>$1</sup>');
  return s.replace(/\u0001(\d+)\u0002/g, (_, i) => '<code>' + esc(code[i]) + '</code>');
}
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function render(md) {
  return md.trim().split(/\n\s*\n/).filter(Boolean).map(b => {
    if (b.startsWith('## ')) return `<h2>${inline(b.slice(3))}</h2>`;
    if (/^- /.test(b)) return '<ul>' + b.split('\n').map(l => `<li>${inline(l.slice(2))}</li>`).join('') + '</ul>';
    if (/^\|/.test(b)) {
      const rows = b.split('\n').map(r => r.replace(/^\||\|$/g, '').split('|').map(c => inline(c.trim())));
      return '<table class="stack"><thead><tr>' + rows[0].map(c => `<th>${c}</th>`).join('') + '</tr></thead><tbody>' +
        rows.slice(2).map(r => '<tr>' + r.map((c, i) => `<td data-l="${rows[0][i].replace(/<[^>]+>/g, '')}">${c}</td>`).join('') + '</tr>').join('') + '</tbody></table>';
    }
    return `<p>${inline(b.replace(/\n/g, ' '))}</p>`;
  }).join('\n');
}
if (typeof module !== 'undefined') module.exports = { esc, inline, render, slug };
