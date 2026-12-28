/* app.js — logika aplikacije Song2Guitar */

(function(){
  const C = window.Chords;
  const SONGS = window.SONGS || [];

  const el = {
    q: document.getElementById('q'),
    btnSearch: document.getElementById('btnSearch'),
    suggestions: document.getElementById('suggestions'),
    results: document.getElementById('results'),
    audio: document.getElementById('audio'),
    player: document.getElementById('player'),
    ptitle: document.getElementById('ptitle'),
    audioEl: document.getElementById('audioEl'),
    rate: document.getElementById('rate'),
    rateVal: document.getElementById('rateVal'),
    empty: document.getElementById('empty'),
    song: document.getElementById('song'),
    songTitle: document.getElementById('songTitle'),
    songArtist: document.getElementById('songArtist'),
    chordRow: document.getElementById('chordRow'),
    sheet: document.getElementById('sheet'),
    songMeta: document.getElementById('songMeta'),
    tDown: document.getElementById('tDown'),
    tUp: document.getElementById('tUp'),
    tVal: document.getElementById('tVal'),
    tReset: document.getElementById('tReset'),
    toast: document.getElementById('toast')
  };

  let current = null;      // trenutna pesem
  let semitones = 0;       // transpozicija
  let objectUrl = null;    // URL naložene datoteke

  /* ---------- iskanje ---------- */
  function normalize(s){
    return String(s).toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      .replace(/[^a-z0-9 ]/g,' ')
      .replace(/\s+/g,' ').trim();
  }

  function search(query){
    const nq = normalize(query);
    if (!nq) return [];
    const terms = nq.split(' ');
    const scored = [];
    for (const s of SONGS){
      const hay = normalize(s.title + ' ' + s.artist);
      let score = 0;
      let matchedAll = true;
      for (const t of terms){
        if (hay.includes(t)) score += 1;
        else if (hay.includes(t.slice(0, Math.max(3, t.length - 2)))) score += 0.5;
        else matchedAll = false;
      }
      if (score > 0) scored.push({ song: s, score: matchedAll ? score + 1 : score });
    }
    scored.sort((a,b) => b.score - a.score || a.song.title.localeCompare(b.song.title));
    return scored.map(x => x.song);
  }

  const SUGGESTIONS = ['Amazing Grace','House of the Rising Sun','Scarborough Fair',
    'Jingle Bells','Shenandoah','Red River Valley','Sloop John B','Greensleeves'];

  function renderSuggestions(){
    el.suggestions.innerHTML = '';
    for (const s of SUGGESTIONS){
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = s;
      b.addEventListener('click', () => {
        el.q.value = s;
        doSearch();
      });
      el.suggestions.appendChild(b);
    }
  }

  function renderResults(list){
    el.results.innerHTML = '';
    if (!list.length){
      const p = document.createElement('p');
      p.className = 'empty';
      p.textContent = 'Ni zadetkov. Poskusi drugačen izvajalec ali naslov — baza je majhna.';
      el.results.appendChild(p);
      return;
    }
    for (const s of list){
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'result';
      b.innerHTML =
        '<div class="rt">' + C.escapeHtml(s.title) + '</div>' +
        '<div class="ra">' + C.escapeHtml(s.artist) + '</div>' +
        '<div class="rc">' + s.chords.slice(0, 6).join(' · ') + '</div>';
      b.addEventListener('click', () => openSong(s));
      el.results.appendChild(b);
    }
  }

  function doSearch(){
    const q = el.q.value.trim();
    if (!q){
      el.results.innerHTML = '';
      return;
    }
    renderResults(search(q));
  }

  /* ---------- prikaz pesmi ---------- */
  function renderChords(){
    el.chordRow.innerHTML = '';
    const list = current.chords || C.uniqueChords((current.text.match(/\[[A-G][#b]?[^\]]*\]/g) || [])
      .map(m => m.slice(1, -1)));
    const drawn = list.map(c => C.transposeChord(c, semitones));
    for (const name of drawn){
      const box = document.createElement('div');
      box.className = 'chordbox';
      box.innerHTML = '<div class="cname">' + C.escapeHtml(name) + '</div>' + C.chordSvg(name);
      el.chordRow.appendChild(box);
    }
  }

  function renderSong(){
    if (!current) return;
    el.empty.classList.add('hidden');
    el.song.classList.remove('hidden');
    el.songTitle.textContent = current.title;
    el.songArtist.textContent = current.artist;
    el.tVal.textContent = (semitones > 0 ? '+' : '') + semitones;
    el.sheet.innerHTML = C.renderSheet(current.text, semitones);
    renderChords();
    el.songMeta.textContent = [current.key ? 'Osnovni ključ: ' + current.key : '', current.note || '']
      .filter(Boolean).join(' · ');
  }

  /* Prepiše akorde v prikazanem besedilu brez ponovnega risanja celotne pesmi */
  function openSong(song){
    current = song;
    semitones = 0;
    renderSong();
    document.getElementById('songCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- transpozicija ---------- */
  el.tDown.addEventListener('click', () => { semitones -= 1; renderSong(); });
  el.tUp.addEventListener('click', () => { semitones += 1; renderSong(); });
  el.tReset.addEventListener('click', () => { semitones = 0; renderSong(); });

  /* ---------- predvajalnik ---------- */
  el.audio.addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = URL.createObjectURL(f);
    el.audioEl.src = objectUrl;
    el.ptitle.textContent = f.name;
    el.player.classList.remove('hidden');
    el.audioEl.playbackRate = parseFloat(el.rate.value);
    el.audioEl.play().catch(() => { /* brskalnik lahko zahteva klik */ });
  });

  el.rate.addEventListener('input', () => {
    const v = parseFloat(el.rate.value);
    el.rateVal.textContent = v.toFixed(2) + '×';
    el.audioEl.playbackRate = v;
  });

  /* ---------- toast ---------- */
  let toastTimer = null;
  function toast(msg){
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add('hidden'), 2600);
  }

  /* ---------- PWA ---------- */
  if ('serviceWorker' in navigator){
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  /* ---------- začetek ---------- */
  el.btnSearch.addEventListener('click', doSearch);
  el.q.addEventListener('input', () => {
    if (el.q.value.trim().length >= 2) doSearch();
    else el.results.innerHTML = '';
  });
  el.q.addEventListener('keydown', (e) => {
    if (e.key === 'Enter'){ e.preventDefault(); doSearch(); el.q.blur(); }
  });

  renderSuggestions();

  if (!SONGS.length){
    /* Baza se ni naložila — povej naravnost, namesto praznega iskalnika */
    el.results.innerHTML =
      '<p class="empty"><strong>Baza pesmi se ni naložila.</strong><br>' +
      'Datoteka songs.js na strežniku manjka ali se ni prenesla. ' +
      'Naloži jo znova in osveži stran.</p>';
    console.error('songs.js ni naložen: window.SONGS je prazen ali manjka.');
    return;
  }

  renderResults(SONGS.slice(0, 5));
  toast('Izberi pesem zgoraj');
})();
