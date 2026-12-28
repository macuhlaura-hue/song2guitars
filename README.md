# Song2Guitar

Spletna aplikacija (PWA) za akorde: poiščeš pesem, vidiš diagrame akordov,
transponiraš in predvajaš svojo zvočno datoteko v ozadju.

## Datoteke

| Datoteka | Kaj je |
|---|---|
| `index.html` | Zgradba strani (trije koraki) |
| `style.css` | Videz |
| `chords.css` | Slog diagramov akordov |
| `chords.js` | Transpozicija, risanje diagramov, izpis akordov nad besedilom |
| `songs.js` | Vgrajena baza pesmi (javna domena in tradicionalne) |
| `app.js` | Iskalnik, predvajalnik, povezovanje |
| `manifest.webmanifest` | Nastavitve PWA (ime, ikone, barve) |
| `sw.js` | Offline predpomnilnik |
| `icon-192.png`, `icon-512.png` | Ikoni za domači zaslon |
| `vercel.json` | Glave za Vercel |

## Objava na Vercelu

### Pot 1 — prek spletne strani (najlažje)

1. Odpri [vercel.com/new](https://vercel.com/new) in se prijavi.
2. Povleci **celotno mapo** `song2guitar` v okno za nalaganje.
3. Vercel sam prepozna statično stran — ničesar ne nastavljaj.
4. Klikni **Deploy**. Po nekaj sekundah dobiš naslov, npr.
   `https://song2guitar-xyz.vercel.app`.

### Pot 2 — prek GitHuba (za kasnejše posodobitve)

```bash
cd song2guitar
git init
git add .
git commit -m "Song2Guitar v1"
git branch -M main
git remote add origin https://github.com/TVOJE-IME/song2guitar.git
git push -u origin main
```

Nato na Vercelu: **Add New → Project → Import** tvojo GitHub repo.
Framework Preset pusti na **Other**, build command prazen, output directory prazen.

## Namestitev na telefon

**iPhone (Safari):** odpri naslov → gumb **Deli** → **Dodaj na domači zaslon**.

**Android (Chrome):** odpri naslov → meni **⋮** → **Dodaj na začetni zaslon**.

Ikona se pojavi kot navadna aplikacija, odpre se brez vrstice brskalnika.

## Kaj dela in kaj ne

**Dela:** iskanje po vgrajeni bazi, diagrami akordov, transpozicija gor/dol,
prikaz akordov nad besedilom, predvajalnik za tvojo datoteko, spreminjanje hitrosti,
offline delovanje po prvem obisku.

**Ne dela (še):** iskanje po velikih bazah (Chordonomicon, ChoCo) — te rabijo
strežniško funkcijo in bazo, glej `KAKO-NAPREJ.md`.

## Baza pesmi

Trenutno 19 pesmi: javna domena (Stephen Foster, James Lord Pierpont,
Franz Xaver Gruber) in tradicionalne. Angleške — za slovensko glasbo
odprta baza akordov ne obstaja.

## Dodajanje svoje pesmi

Odpri `songs.js` in dodaj nov vnos na konec seznama:

```js
{
  id: 'moja-pesem',
  title: 'Naslov pesmi',
  artist: 'Izvajalec',
  key: 'C',
  note: 'Opomba',
  chords: ['C','G','Am','F'],
  text:
`[Verse]
[C]Prva vrstica besedila
[G]Druga vrstica [Am]besedila`
}
```

Akordi v oglatih oklepajih `[...]` se izrišejo nad besedilom in transponirajo.
Vrstica, ki je sama v oglatih oklepajih (npr. `[Verse]`), postane oznaka dela pesmi.
