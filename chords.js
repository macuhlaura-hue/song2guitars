/* chords.js — pretvarjanje akordov, transpozicija in risanje diagramov */

const NOTES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const FLAT2SHARP = {
  'Db':'C#','Eb':'D#','Gb':'F#','Ab':'G#','Bb':'A#',
  'Cb':'B','Fb':'E','E#':'F','B#':'C'
};

function noteIndex(note){
  let n = note.trim();
  if (FLAT2SHARP[n]) n = FLAT2SHARP[n];
  const i = NOTES.indexOf(n);
  return i;
}

/* Razdeli akord na koren, kvaliteto in bas (slash akord) */
function parseChord(chord){
  const m = String(chord).trim().match(/^([A-G][#b]?)(.*?)(?:\/([A-G][#b]?))?$/);
  if (!m) return null;
  return { root: m[1], quality: m[2] || '', bass: m[3] || '' };
}

/* Ali naj se prikaže z # ali z b */
function preferFlats(chord){
  return /b/.test(chord) || chord === 'F';
}

function transposeChord(chord, semitones){
  const p = parseChord(chord);
  if (!p || semitones === 0) return chord;
  const ri = noteIndex(p.root);
  if (ri < 0) return chord;
  const ni = (ri + semitones % 12 + 12) % 12;
  const flats = preferFlats(chord);
  const FLATS = ['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'];
  let name = flats ? FLATS[ni] : NOTES[ni];
  let out = name + p.quality;
  if (p.bass){
    const bi = noteIndex(p.bass);
    if (bi >= 0){
      const bni = (bi + semitones % 12 + 12) % 12;
      out += '/' + (flats ? FLATS[bni] : NOTES[bni]);
    } else {
      out += '/' + p.bass;
    }
  }
  return out;
}

/* Vsi različni akordi v kosu akordov */
function uniqueChords(chords){
  const seen = new Set();
  const out = [];
  for (const c of chords){
    if (!c || c === 'N.C.') continue;
    const root = parseChord(c);
    const key = root ? root.root.replace('b','#') + root.quality : c;
    if (!seen.has(key)){ seen.add(key); out.push(c); }
  }
  return out;
}

/* ---------- Diagrami akordov ---------- */
/* 'x' = ne igraj, 0 = prazna struna, številka = polje */

const SHAPES = {
  'C':    ['x',3,2,0,1,0],
  'Cm':   ['x',3,5,5,4,3],
  'C7':   ['x',3,2,3,1,0],
  'Cmaj7':['x',3,2,0,0,0],
  'D':    ['x','x',0,2,3,2],
  'Dm':   ['x','x',0,2,3,1],
  'D7':   ['x','x',0,2,1,2],
  'E':    [0,2,2,1,0,0],
  'Em':   [0,2,2,0,0,0],
  'E7':   [0,2,0,1,0,0],
  'Em7':  [0,2,2,0,3,0],
  'F':    [1,3,3,2,1,1],
  'Fm':   [1,3,3,1,1,1],
  'F7':   [1,3,1,2,1,1],
  'F#':   [2,4,4,3,2,2],
  'F#m':  [2,4,4,2,2,2],
  'G':    [3,2,0,0,0,3],
  'Gm':   [3,5,5,3,3,3],
  'G7':   [3,2,0,0,0,1],
  'A':    ['x',0,2,2,2,0],
  'Am':   ['x',0,2,2,1,0],
  'A7':   ['x',0,2,0,2,0],
  'Am7':  ['x',0,2,0,1,0],
  'B7':   ['x',2,1,2,0,2],
  'B':    ['x',2,4,4,4,2],
  'Bm':   ['x',2,4,4,3,2],
  'Bb':   ['x',1,3,3,3,1],
  'Ab':   [4,6,6,5,4,4],
  'Eb':   ['x',6,5,3,4,3],
  'Db':   ['x',4,6,6,6,4],
  'Gb':   [2,4,4,3,2,2],
  'G#m':  [4,6,6,4,4,4],
  'C#m':  ['x',4,6,6,5,4],
  'C#':   ['x',4,6,6,6,4],
  'D#':   ['x',6,8,8,8,6],
  'Dm7':  ['x','x',0,2,1,1],
  'Amaj7':['x',0,2,1,2,0],
  'Gmaj7':[3,2,0,0,0,2],
  'Emaj7':[0,2,1,1,0,0],
  'Dmaj7':['x','x',0,2,2,2],
  'Asus4':[0,0,2,2,3,0],
  'Dsus4':['x','x',0,2,3,3],
  'Esus4':[0,2,2,2,0,0],
  'Asus2':['x',0,2,2,0,0],
  'A7sus4':['x',0,2,0,3,0],
  'G7sus4':[3,'x',0,0,1,3],
  'Am7b5':['x',0,1,0,1,'x'],
  'Bdim': ['x',2,3,4,3,'x'],
  'Cadd9':['x',3,2,0,3,0],
  'Gadd9':[3,'x',0,2,0,3],
  'Dadd9':['x','x',0,2,3,0],
  'C/B':  ['x',2,2,0,1,0],
  'D/F#': [2,'x',0,2,3,2],
  'G/B':  ['x',2,0,0,0,3],
  'Am/G': [3,0,2,2,1,0],
  'C/G':  [3,3,2,0,1,0],
  'F/A':  ['x',0,3,2,1,1],
};

/* Poskusi najti obliko tudi po transponiranem imenu */
function lookupShape(chord){
  if (!chord) return null;
  const c = chord.trim();
  if (SHAPES[c]) return SHAPES[c];
  const p = parseChord(c);
  if (!p) return null;
  const nospace = p.root + p.quality;
  if (SHAPES[nospace]) return SHAPES[nospace];
  const tryFlat = (function(){
    let r = p.root;
    const map = {'C#':'Db','D#':'Eb','F#':'Gb','G#':'Ab','A#':'Bb'};
    if (map[r]) return map[r] + p.quality;
    return null;
  })();
  if (tryFlat && SHAPES[tryFlat]) return SHAPES[tryFlat];
  return null;
}

function chordSvg(chord, w, h){
  w = w || 68; h = h || 78;
  const shape = lookupShape(chord);
  const padX = 8, padTop = 20, padBottom = 8;
  const gridW = w - padX * 2;
  const gridH = h - padTop - padBottom;
  const strings = 6;
  const stepX = gridW / (strings - 1);

  let numerics = [];
  if (shape) numerics = shape.filter(v => typeof v === 'number');
  const maxFret = numerics.length ? Math.max(...numerics) : 0;
  const minFret = numerics.length ? Math.min(...numerics.filter(v => v > 0)) : 0;
  const shift = maxFret > 5 ? Math.min(...numerics.filter(v => v > 0)) - 1 : 0;
  const rows = shift > 0 ? 5 : 5;

  let s = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + chord + '">';
  s += '<g stroke="#a99c8e" stroke-width="1">';
  for (let i = 0; i < strings; i++){
    const x = padX + i * stepX;
    s += '<line x1="' + x + '" y1="' + padTop + '" x2="' + x + '" y2="' + (padTop + gridH) + '"/>';
  }
  for (let r = 0; r <= rows; r++){
    const y = padTop + (gridH / rows) * r;
    s += '<line x1="' + padX + '" y1="' + y + '" x2="' + (padX + gridW) + '" y2="' + y + '"/>';
  }
  s += '</g>';

  if (!shape){
    s += '<text x="' + (w/2) + '" y="' + (h/2 + 4) + '" text-anchor="middle" fill="#a99c8e" font-size="11" font-family="system-ui">?</text>';
    s += '</svg>';
    return s;
  }

  if (shift > 0){
    s += '<text x="' + (padX + gridW + 4) + '" y="' + (padTop + gridH / rows + 4) + '" fill="#a99c8e" font-size="10" font-family="system-ui">' + (shift + 1) + '</text>';
  }

  shape.forEach((val, i) => {
    const x = padX + i * stepX;
    if (val === 'x'){
      s += '<text x="' + x + '" y="' + (padTop - 6) + '" text-anchor="middle" fill="#a99c8e" font-size="10" font-family="system-ui">×</text>';
    } else if (val === 0){
      s += '<circle cx="' + x + '" cy="' + (padTop - 8) + '" r="3.2" fill="none" stroke="#f3ece4" stroke-width="1.2"/>';
    } else {
      const rel = val - shift;
      const y = padTop + (gridH / rows) * (rel - 0.5);
      s += '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#f3ece4"/>';
    }
  });

  s += '</svg>';
  return s;
}

/* ---------- Razčlenitev besedila z akordi ---------- */
/* Vrstica, ki vsebuje akorde v [oglatih oklepajih], npr. "[G]Poglej [D]dol" */
function renderSheet(text, semitones){
  const lines = String(text).split('\n');
  const out = [];
  for (const raw of lines){
    const line = raw.replace(/\r$/, '');
    if (!line.trim()){ out.push(''); continue; }
    if (line.trim().startsWith('[')){
      const sec = line.trim().replace(/^\[|\]$/g, '');
      out.push('<span class="sec">' + escapeHtml(sec) + '</span>');
      continue;
    }
    if (!/\[[A-G][#b]?/.test(line)){
      out.push(escapeHtml(line));
      continue;
    }
    /* akordi nad besedilom: najprej vrstica z akordi, nato besedilo */
    const tokens = line.split(/(\[[A-G][#b]?[^\]]*\])/).filter(t => t !== '');
    let chordLine = '';
    let textLine = '';
    for (const t of tokens){
      if (t.startsWith('[') && t.endsWith(']')){
        const c = transposeChord(t.slice(1, -1), semitones);
        const w = Math.max(c.length, 1);
        chordLine += c.padEnd(w + 2, ' ');
      } else {
        textLine += t;
      }
    }
    if (textLine.trim()){
      out.push('<span class="ch">' + escapeHtml(chordLine.replace(/\s+$/, '')) + '</span>');
      out.push(escapeHtml(textLine));
    } else {
      out.push('<span class="ch">' + escapeHtml(chordLine.replace(/\s+$/, '')) + '</span>');
    }
  }
  return out.join('\n');
}

function escapeHtml(s){
  return String(s)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

window.Chords = {
  NOTES, parseChord, transposeChord, uniqueChords,
  chordSvg, lookupShape, renderSheet, escapeHtml, SHAPES
};
