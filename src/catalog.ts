export const albums = [
  { year: 1997, title: 'Homework', slug: 'homework', note: 'Made in their Paris home studio, the duo’s debut brought “Da Funk” and “Around the World” from the club to the album.', track: 'Around the World' },
  { year: 2001, title: 'Discovery', slug: 'discovery', note: 'Disco samples and voice effects shaped a brighter sound that became the soundtrack to the animated film Interstella 5555.', track: 'Veridis Quo' },
  { year: 2005, title: 'Human After All', slug: 'humanafterall', note: '“Robot Rock” and “Technologic” built entire tracks out of blunt guitar riffs, clipped voices and repetition.', track: 'Human After All' },
  { year: 2013, title: 'Random Access Memories', slug: 'randomaccessmemories', note: 'Live players and collaborators including Nile Rodgers and Pharrell Williams gave the final studio album its disco pulse.', track: 'Get Lucky' },
]

export const albumGuides = {
  homework: {
    story: 'The debut was recorded in the duo’s Paris home studio. “Around the World” shows what they could do with a handful of parts: a bass line, drum machine, synths and a single repeated phrase. “Da Funk” brings a rougher, more distorted sound to the same dance floor.',
    listen: 'Try “Around the World” first, then “Da Funk” and “Teachers” from the official track list. Listen for how each track gets movement out of repetition.',
    playlist: ['K0HSD_i2DvA'],
    related: { label: 'Read about the early Soma years', target: 'deep-cuts' },
  },
  discovery: {
    story: 'Discovery sets the house rhythms of Homework against a brighter palette of disco samples, synth melodies and processed vocals. The album became the soundtrack to Interstella 5555, the animated feature made with Leiji Matsumoto.',
    listen: 'Put “One More Time” next to “Veridis Quo.” One leans on a jubilant vocal. The other lets a repeating instrumental melody carry the feeling.',
    playlist: ['FGBhQbmPwH8', 'HhZaHf8RP6g', 'gAjR4_CbPpQ', 'sOS9aOIXPEk'],
    related: { label: 'Meet the Discovery collaborators', target: 'collaborators' },
  },
  humanafterall: {
    story: 'The third studio album put short phrases and hard-edged riffs at the center. “Television Rules the Nation” is built around a heavy pulse and a chant. “The Prime Time of Your Life” ends in a rush of accelerating drums.',
    listen: 'Hear “Television Rules the Nation” on its own, then look for its meeting with “Crescendolls” on Alive 2007.',
    playlist: ['StACmxSQKY8', 'zDiS-_GP7do', 'UsXubuXq1lM'],
    related: { label: 'Explore the remix records', target: 'remixes' },
  },
  randomaccessmemories: {
    story: 'The final studio album brought guests and live players into the center of the sessions. Julian Casablancas sings “Instant Crush,” Paul Williams carries “Touch,” and Giorgio Moroder tells his own story on “Giorgio by Moroder.”',
    listen: 'Start with “Instant Crush,” then give “Touch” time to unfold. Its orchestral and choral passages take the album somewhere very different from the tight disco groove of “Lose Yourself to Dance.”',
    playlist: ['a5uQMwRMHcs', '0Gkhol2Q1og', 'NF-kLy44Hls', 'zhl-Cs1-sG4'],
    related: { label: 'Read about the farewell and later archive releases', target: 'the-breakup' },
  },
} satisfies Record<string, { story: string; listen: string; playlist: string[]; related: { label: string; target: string } }>

type Track = { title: string; release: string; id: string; format: string }

const originalTracks = {
  around: { title: 'Around the World', release: 'Homework', id: 'K0HSD_i2DvA', format: 'Music video' },
  veridis: { title: 'Veridis Quo', release: 'Discovery', id: 'HhZaHf8RP6g', format: 'Music video' },
  lucky: { title: 'Get Lucky', release: 'Random Access Memories', id: '5NV6Rdv1a3I', format: 'Official audio' },
  dance: { title: 'Lose Yourself to Dance', release: 'Random Access Memories', id: 'NF-kLy44Hls', format: 'Music video' },
  coming: { title: 'I Feel It Coming', release: 'Starboy · The Weeknd feat. Daft Punk', id: 'qFLhGq0060w', format: 'Music video' },
  human: { title: 'Human After All', release: 'Human After All', id: 'UsXubuXq1lM', format: 'Music video' },
  instant: { title: 'Instant Crush', release: 'Random Access Memories', id: 'a5uQMwRMHcs', format: 'Music video' },
  within: { title: 'Within', release: 'Random Access Memories', id: 'cuj__JnGWLg', format: 'Official audio' },
} satisfies Record<string, Track>

export const tracks = Object.values(originalTracks)

export const currentTracks: Track[] = [
  originalTracks.instant,
  { title: 'Touch', release: 'Random Access Memories · feat. Paul Williams', id: '0Gkhol2Q1og', format: 'Official audio' },
  { title: 'One More Time', release: 'Discovery', id: 'FGBhQbmPwH8', format: 'Music video' },
  { title: 'Television Rules the Nation', release: 'Human After All', id: 'StACmxSQKY8', format: 'Music video' },
  { title: 'Horizon Ouverture', release: 'Random Access Memories · 10th Anniversary Edition', id: 'E5xZf1unC84', format: 'Official audio' },
  originalTracks.dance,
  { title: 'The Prime Time of Your Life', release: 'Human After All', id: 'zDiS-_GP7do', format: 'Official audio' },
  originalTracks.human,
  originalTracks.veridis,
  { title: 'Harder, Better, Faster, Stronger', release: 'Discovery', id: 'gAjR4_CbPpQ', format: 'Music video' },
  { title: 'Something About Us', release: 'Discovery', id: 'sOS9aOIXPEk', format: 'Music video' },
  originalTracks.coming,
  { title: 'Starboy', release: 'Starboy · The Weeknd feat. Daft Punk', id: '34Na4j8AVgA', format: 'Music video' },
  { title: 'Giorgio by Moroder', release: 'Random Access Memories', id: 'zhl-Cs1-sG4', format: 'Official audio' },
]

export const allPlaylistTracks = [...new Map([...currentTracks, ...tracks].map((track) => [track.id, track])).values()]

export const photoSource = 'https://commons.wikimedia.org/wiki/File:Daft_Punk_in_2013.jpg'

export const listeningNotes: Readonly<Record<string, string>> = {
  K0HSD_i2DvA: 'Follow the bass line as the drums, synths and repeating vocal take turns entering and dropping out. In Michel Gondry’s video, watch for the groups of dancers moving to different parts of the arrangement.',
  HhZaHf8RP6g: 'Listen to how the looping synth melody changes in feel as the chords shift underneath it. The steady beat gives that wistful lead room to linger.',
  cuj__JnGWLg: 'Start with the solo piano. When the processed voice comes in, notice how much space the piano and rhythm leave around it.',
}

export const galleryPhotos = [
  {
    file: 'onstage-2007.jpg',
    title: 'Inside the pyramid, 2007',
    alt: 'Daft Punk raise their hands beneath the illuminated tip of their stage pyramid',
    credit: 'Travis Rigel Lukas Hornung',
    source: 'https://commons.wikimedia.org/wiki/File:Daftpunk.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  {
    file: 'berkeley-2007.jpg',
    title: 'Live in Berkeley, 2007',
    alt: 'The duo wave from their console against a backdrop of white triangular lights',
    credit: 'Minyoung Choi',
    source: 'https://commons.wikimedia.org/wiki/File:Daft_Punk_2007.jpg',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  },
  {
    file: 'press-2013.jpg',
    title: 'Random Access Memories, 2013',
    alt: 'Thomas Bangalter and Guy-Manuel de Homem-Christo pose in sequined jackets and mirrored helmets',
    credit: 'Sony Music Entertainment',
    source: 'https://commons.wikimedia.org/wiki/File:Daft_Punk_in_2013_2.jpg',
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  },
]

export const milestones = [
  {
    year: 2007,
    title: 'Alive 2007',
    note: 'The duo blended tracks from their first three albums into a live set, captured in Paris on the tour’s concert album.',
    href: 'https://www.daftpunk.com/alive2007/',
  },
  {
    year: 2010,
    title: 'TRON: Legacy',
    note: 'For Disney’s return to the Grid, Daft Punk scored the film with an orchestra and electronics.',
    href: 'https://www.daftpunk.com/tron/',
  },
  {
    year: 2021,
    title: 'Epilogue',
    note: 'The duo announced their split with a short film that ends with “Touch” and the dates 1993–2021.',
    href: 'https://www.youtube.com/watch?v=DuDX6wNfjqc',
  },
]
