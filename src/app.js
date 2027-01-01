{
  const $ = (id) => document.getElementById(id);
  const buttons = document.querySelectorAll('[data-filter]'), items = document.querySelectorAll('.item');
  for (const b of buttons) b.addEventListener('click', () => {
    for (const x of buttons) x.setAttribute('aria-pressed', x === b);
    for (const i of items) i.hidden = b.dataset.filter !== 'all' && i.dataset.group !== 'any' && i.dataset.group !== b.dataset.filter;
  });
  // The request form. Netlify receives it and emails it to us.
  const MAX_FILES = 3, MAX_BYTES = 7 * 1024 * 1024, KINDS = /\.(jpe?g|png|webp|gif|heic|heif|pdf|stl|3mf|step|stp|obj|svg)$/i;
  let files = [];
  const size = (n) => n < 1e6 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1048576).toFixed(1)} MB`;
  const problem = (t) => { $('problem').textContent = t; };

  // Shrinks a big photo so it fits. This also drops the location saved inside it.
  async function shrink(f) {
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return f;
    try {
      const b = await createImageBitmap(f, { imageOrientation: 'from-image' }), k = Math.min(1, 1800 / Math.max(b.width, b.height));
      const c = document.createElement('canvas'); c.width = Math.round(b.width * k); c.height = Math.round(b.height * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
      const out = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.86));
      return out ? new File([out], f.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' }) : f;
    } catch { return f; }
  }
  function show() {
    $('picked').replaceChildren(...files.map((f, i) => {
      const li = document.createElement('li'), t = document.createElement('span'), b = document.createElement('button');
      t.textContent = `${f.name} (${size(f.size)})`; b.type = 'button'; b.textContent = 'Remove'; b.setAttribute('aria-label', `Remove ${f.name}`);
      b.addEventListener('click', () => { files.splice(i, 1); problem(''); show(); $('files').focus(); });
      li.append(t, b); return li;
    }));
  }
  let working = Promise.resolve();
  $('files').addEventListener('change', () => {
    const picked = [...$('files').files]; $('files').value = ''; problem('');
    working = working.then(async () => {
      for (const f of picked) {
        if (!KINDS.test(f.name)) { problem(`We can’t take ${f.name} here. Send a photo, PDF or 3D file, or message us instead.`); continue; }
        if (files.length >= MAX_FILES) { problem('You can add up to 3 files. Send any others on Messenger.'); break; }
        const g = await shrink(f);
        if (files.reduce((n, x) => n + x.size, g.size) > MAX_BYTES) { problem(`${f.name} is too big to send here. Send it on Messenger or by email instead.`); continue; }
        files.push(g); show();
      }
    });
  });

  const text = () => {
    const d = $('when').value && new Date($('when').value + 'T00:00').toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' });
    return ['Hi Likhany! I’d like to ask for a price.', '', `What: ${$('what').value}`, `How many: ${$('many').value || 1}`, d && `Needed by: ${d}`, `Details: ${$('more').value.trim()}`, `Name: ${$('who').value.trim()}`].filter((x, i) => i === 1 || x).join('\n');
  };
  $('form').addEventListener('submit', async (ev) => {
    ev.preventDefault(); problem('');
    const mail = $('email').value.trim(), tel = $('mobile').value.trim();
    if (!mail && !tel) { problem('Add your email or mobile number so we can reply.'); $('email').focus(); return; }
    $('go').disabled = true; $('go').textContent = 'Sending…';
    try {
      await working;
      $('subject').value = `Price request: ${$('what').value}, from ${$('who').value.trim()}`.slice(0, 150);
      const fd = new FormData($('form')); fd.set('form-name', 'price-request');
      for (let i = 0; i < MAX_FILES; i++) { if (files[i]) fd.set(`file-${i + 1}`, files[i], files[i].name); else fd.delete(`file-${i + 1}`); }
      const r = await fetch('/', { method: 'POST', body: fd });
      if (!r.ok) throw new Error(r.status);
      $('sentwho').textContent = `Thank you, ${$('who').value.trim()}. We’ll reply to ${mail || tel}.`;
      $('form').reset(); files = []; show(); $('done').hidden = true;
      $('form').hidden = true; $('sent').hidden = false; $('sent').focus();
    } catch {
      problem('Your request didn’t go through. Try again, or copy the message below and send it to us another way.' + (files.length ? ' Remember to attach your files there.' : ''));
      $('msg').value = text(); $('done').hidden = false; $('said').textContent = '';
      const s = $('send'); if (s) s.href = `mailto:${s.dataset.email}?subject=${encodeURIComponent('Price request: ' + $('what').value)}&body=${encodeURIComponent($('msg').value)}`;
    }
    $('go').disabled = false; $('go').textContent = 'Send request';
  });
  $('again').addEventListener('click', () => { $('sent').hidden = true; $('form').hidden = false; $('what').focus(); });
  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('msg').value); $('said').textContent = 'Copied. Now paste it into a message to us.'; }
    catch { $('msg').select(); $('said').textContent = 'Press Ctrl+C, or hold the text on your phone, to copy it.'; }
  });
}
