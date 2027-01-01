{
  const $ = (id) => document.getElementById(id);
  const buttons = document.querySelectorAll('[data-filter]'), items = document.querySelectorAll('.item');
  for (const b of buttons) b.addEventListener('click', () => {
    for (const x of buttons) x.setAttribute('aria-pressed', x === b);
    for (const i of items) i.hidden = b.dataset.filter !== 'all' && i.dataset.group !== 'any' && i.dataset.group !== b.dataset.filter;
  });
  $('form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const d = $('when').value && new Date($('when').value + 'T00:00').toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });
    $('msg').value = ['Hi Likhany! I’d like to ask for a price.', '', `What: ${$('what').value}`, `How many: ${$('many').value || 1}`, d && `Needed by: ${d}`, $('more').value.trim() && `Details: ${$('more').value.trim()}`, $('who').value.trim() && `Name: ${$('who').value.trim()}`].filter((x, i) => i === 1 || x).join('\n');
    $('done').hidden = false; $('said').textContent = '';
    const s = $('send'); if (s) s.href = `mailto:${s.dataset.email}?subject=${encodeURIComponent('Price request: ' + $('what').value)}&body=${encodeURIComponent($('msg').value)}`;
    $('msg').focus();
  });
  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('msg').value); $('said').textContent = 'Copied. Now paste it into a message to us.'; }
    catch { $('msg').select(); $('said').textContent = 'Press Ctrl+C, or hold the text on your phone, to copy it.'; }
  });
}
