/* songs.js — vgrajena baza akordov (javna domena in tradicionalne pesmi) */

window.SONGS = [
  {
    id: 'house-rising-sun',
    title: 'The House of the Rising Sun',
    artist: 'Traditional',
    key: 'Am',
    note: 'Tradicionalna, javna domena. 6/8 ritem, arpeggio.',
    chords: ['Am','C','D','F','E','E7'],
    text:
`[Verse]
[Am]There is a [C]house in [D]New Or[F]leans
They [Am]call the [C]Rising [E]Sun
And it's [Am]been the [C]ruin of [D]many a poor [F]boy
And [Am]God, I [E]know I'm [E7]one
[Am]My mother [C]was a [D]tailor[F]
She [Am]sewed my [C]new blue [E]jeans
My [Am]father [C]was a [D]gamblin' [F]man
[Am]Down in [E]New Or[E7]leans`
  },
  {
    id: 'scarborough-fair',
    title: 'Scarborough Fair',
    artist: 'Traditional',
    key: 'Am',
    note: 'Tradicionalna angleška balada, javna domena. 3/4.',
    chords: ['Am','C','G','Em','D','F'],
    text:
`[Verse]
[Am]Are you going to [C]Scarborough [G]Fair
[Am]Parsley, [C]sage, rose[G]mary and [D]thyme
[Am]Remem[G]ber me [C]to one who [F]lives there
[Am]She once [G]was a true love of [Am]mine`
  },
  {
    id: 'greensleeves',
    title: 'Greensleeves',
    artist: 'Traditional',
    key: 'Am',
    note: 'Tradicionalna, javna domena. 6/8.',
    chords: ['Am','C','G','Em','D','F','E'],
    text:
`[Verse]
A[Am]las, my love, you [C]do me wrong
To [G]cast me off dis[Em]courteously
For [Am]I have loved you [C]so long
De[G]lighting in your [Em]company

[Chorus]
[Am]Greensleeves was [C]all my joy
[G]Greensleeves was my [Em]delight
[Am]Greensleeves was my [C]heart of gold
And [G]who but my [Em]lady [Am]Greensleeves`
  },
  {
    id: 'amazing-grace',
    title: 'Amazing Grace',
    artist: 'Traditional',
    key: 'G',
    note: 'Javna domena. 3/4, preprosta.',
    chords: ['G','C','D','Em','A7','D7'],
    text:
`[Verse]
A[G]mazing grace, how [C]sweet the [G]sound
That saved a wretch like [D]me
I [G]once was lost, but [C]now am [G]found
Was [Em]blind but [D]now I [G]see`
  },
  {
    id: 'twinkle',
    title: 'Twinkle, Twinkle, Little Star',
    artist: 'Traditional',
    key: 'C',
    note: 'Javna domena. Za začetnike, 4/4.',
    chords: ['C','F','G','C7'],
    text:
`[Verse]
[C]Twinkle, twinkle, [F]little [C]star
[F]How I [C]wonder [G]what you [C]are
[C]Up a[F]bove the [C]world so [G]high
[F]Like a [C]diamond [G]in the [C]sky`
  },
  {
    id: 'auld-lang-syne',
    title: 'Auld Lang Syne',
    artist: 'Traditional',
    key: 'G',
    note: 'Javna domena. 4/4.',
    chords: ['G','C','D','Em','A7','D7'],
    text:
`[Verse]
Should [G]auld acquaintance [C]be forgot
And [D]never brought to [G]mind
Should [G]auld acquaintance [C]be forgot
And [A7]days of auld lang [D]syne

[Chorus]
For [G]auld lang [D]syne, my dear
For [C]auld lang [G]syne
We'll [G]tak a cup o' [C]kindness yet
For [A7]auld lang [D]syne [G]`
  },
  {
    id: 'oh-susanna',
    title: 'Oh! Susanna',
    artist: 'Stephen Foster',
    key: 'C',
    note: 'Stephen Foster, 1848 — javna domena. 2/4.',
    chords: ['C','G','G7','F','D7'],
    text:
`[Verse]
I [C]come from Alabama with my [G]banjo on my [G7]knee
I'm [C]going to Louisiana, my [G7]true love for to [C]see

[Chorus]
Oh, Su[C]sanna, oh don't you cry for [G]me
For I [C]come from Alabama with my [G7]banjo on my [C]knee`
  },
  {
    id: 'camptown-races',
    title: 'Camptown Races',
    artist: 'Stephen Foster',
    key: 'C',
    note: 'Javna domena. 2/4, vesela.',
    chords: ['C','G7','F','G'],
    text:
`[Verse]
The [C]Camptown ladies sing this song
[G7]Doo-dah, [C]doo-dah
The Camptown race track's [F]five miles [C]long
Oh [G7]doo-dah [C]day

[Chorus]
[G]Gwine to run all night
[C]Gwine to run all day
I'll [F]bet my money on the [C]bob-tailed nag
Some[G7]body bet on the [C]bay`
  },
  {
    id: 'jingle-bells',
    title: 'Jingle Bells',
    artist: 'James Lord Pierpont',
    key: 'G',
    note: 'Javna domena. 4/4.',
    chords: ['G','C','D7','Am'],
    text:
`[Verse]
[G]Dashing through the snow
In a [C]one-horse open [G]sleigh
O'er the fields we [D7]go
[G]Laughing all the [D7]way
[G]Bells on bobtail ring
Making [C]spirits [G]bright
What fun it is to [D7]ride and sing
A [Am]sleighing song to[D7]night, oh

[Chorus]
[G]Jingle bells, jingle bells
Jingle all the [C]way
Oh what fun it [D7]is to ride
In a one-horse open [G]sleigh`
  },
  {
    id: 'silent-night',
    title: 'Silent Night',
    artist: 'Franz Xaver Gruber',
    key: 'C',
    note: 'Javna domena. 3/4, mirno.',
    chords: ['C','G7','F','C7','Am','D7'],
    text:
`[Verse]
[C]Silent night, [G7]holy night
[G7]All is calm, [C]all is bright
[C7]Round yon virgin [F]mother and child
[C]Holy infant so [F]tender and mild
[G7]Sleep in heavenly [C]peace
[G7]Sleep in heavenly [C]peace`
  },
  {
    id: 'wayfaring-stranger',
    title: 'Wayfaring Stranger',
    artist: 'Traditional',
    key: 'Am',
    note: 'Tradicionalna, javna domena. 4/4.',
    chords: ['Am','C','Dm','E7','F','G'],
    text:
`[Verse]
I'm just a [Am]poor wayfaring [F]stranger
While [Am]traveling through this [E7]world of woe
Yet [Am]there's no sickness, [F]toil or danger
In [Am]that bright land to [E7]which I [Am]go

[Chorus]
I'm going [C]there to see my [G]Father
I'm going [Am]there no more to [F]roam
I'm just going [Am]over [F]Jordan
I'm just going [Am]over [E7]home`
  },
  {
    id: 'sloop-john-b',
    title: 'Sloop John B',
    artist: 'Traditional',
    key: 'C',
    note: 'Bahamska tradicionalna, javna domena. 4/4.',
    chords: ['C','G','F','C7','Dm'],
    text:
`[Verse]
We [C]come on the sloop John B
My grandfather [G]and me
Around Nassau town we did [C]roam
Drinking all [F]night, got into a [C]fight
Well, I [G]feel so broke up, I want to go [C]home

[Chorus]
So [C]hoist up the John B's sail
See how the [G]mainsail sets
Call for the captain a[C]shore
Let me go [F]home, let me go [C]home
I [G]want to go home, [C]why don't you let me go home`
  },
  {
    id: 'down-in-the-valley',
    title: 'Down in the Valley',
    artist: 'Traditional',
    key: 'G',
    note: 'Tradicionalna ameriška, javna domena. 3/4.',
    chords: ['G','C','D7','Em'],
    text:
`[Verse]
[G]Down in the valley, the [C]valley so [G]low
Hang your head over, hear the [D7]wind blow
[G]Hear the wind blow, dear, [C]hear the wind [G]blow
Hang your head over, hear the [D7]wind [G]blow`
  },
  {
    id: 'wabash-cannonball',
    title: 'Wabash Cannonball',
    artist: 'Traditional',
    key: 'C',
    note: 'Tradicionalna ameriška, javna domena. 4/4.',
    chords: ['C','G7','F','D7'],
    text:
`[Verse]
From the [C]great Atlantic Ocean to the [F]wide Pacific shore
[G7]From the queen of flowing mountains to the [C]southland by the shore
I [C]listened to the jingle, the [F]rumble and the roar
As [G7]she came down the track, the Wabash [C]Cannonball`
  },
  {
    id: 'yankee-doodle',
    title: 'Yankee Doodle',
    artist: 'Traditional',
    key: 'C',
    note: 'Javna domena. 2/4, začetniška.',
    chords: ['C','G7','F','Dm'],
    text:
`[Verse]
[C]Yankee Doodle went to town
A-[G7]riding on a pony
[C]Stuck a feather in his hat
And [G7]called it maca[C]roni

[Chorus]
[C]Yankee Doodle keep it up
[F]Yankee Doodle [C]dandy
[Dm]Mind the music and the [G7]step
And with the girls be [C]handy`
  },
  {
    id: 'skip-to-my-lou',
    title: 'Skip to My Lou',
    artist: 'Traditional',
    key: 'C',
    note: 'Javna domena. 4/4.',
    chords: ['C','F','G7'],
    text:
`[Verse]
[C]Lost my partner, what'll I [F]do
[G7]Lost my partner, what'll I [C]do
Lost my partner, what'll I [F]do
[G7]Skip to my Lou, my [C]darling

[Chorus]
[F]Skip, skip, skip to my Lou
[C]Skip, skip, skip to my Lou
[G7]Skip, skip, skip to my Lou
[G7]Skip to my Lou, my [C]darling`
  },
  {
    id: 'blowin-in-the-wind-style',
    title: 'Shenandoah',
    artist: 'Traditional',
    key: 'C',
    note: 'Tradicionalna ameriška, javna domena. 4/4.',
    chords: ['C','F','G','Am','D7','G7'],
    text:
`[Verse]
Oh [C]Shenan[F]doah, I [C]long to [Am]hear you
A[F]way, you rolling [G]river
Oh [C]Shenan[F]doah, I [C]long to [Am]hear you
A[F]way, I'm [G]bound a[C]way
'Tis [C]seven [F]long years [C]since last I [Am]saw you
A[F]way, you rolling [G]river`
  },
  {
    id: 'streets-of-laredo',
    title: 'Streets of Laredo',
    artist: 'Traditional',
    key: 'C',
    note: 'Tradicionalna ameriška, javna domena. 3/4.',
    chords: ['C','F','G7','Am','D7'],
    text:
`[Verse]
As I [C]walked out in the streets of La[F]redo
As I [C]walked out in La[G7]redo one [C]day
I [C]spied a young cowboy all [F]wrapped in white [C]linen
Wrapped in white [Am]linen as [D7]cold as the [G7]clay`
  },
  {
    id: 'red-river-valley',
    title: 'Red River Valley',
    artist: 'Traditional',
    key: 'C',
    note: 'Tradicionalna, javna domena. 4/4.',
    chords: ['C','G7','F','Dm','Am'],
    text:
`[Verse]
From this [C]valley they say you are [F]going
I will [C]miss your bright eyes and sweet [G7]smile
For they [C]say you are taking the [F]sunshine
That has [C]brightened our [G7]pathways a[C]while

[Chorus]
Come and [F]sit by my side if you [C]love me
Do not [Dm]hasten to bid me a[G7]dieu
But re[C]member the Red River [F]Valley
And the [C]girl that has [G7]loved you so [C]true`
  }
];
