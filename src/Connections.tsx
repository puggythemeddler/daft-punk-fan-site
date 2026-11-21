import { useState } from 'react'

const ram = 'https://daftpunk.com/randomaccessmemories/'
const club = 'https://daftpunk.com/daftclub/'
const archive = 'https://daftpunk.com/ram10/'

const artists = [
  {
    name: 'Todd Edwards',
    link: 'How Edwards moved from chopping vocals on Discovery to singing on Random Access Memories.',
    records: [
      { year: 2001, title: 'Face to Face', release: 'Discovery', role: 'Co-production and vocals', url: 'https://www.redbullmusicacademy.com/lectures/todd-edwards/', source: 'Edwards recalls the session' },
      { year: 2013, title: 'Fragments of Time', release: 'Random Access Memories', role: 'Featured vocals', url: ram, source: 'Official album credits' },
    ],
  },
  {
    name: 'Pharrell Williams',
    link: 'Pharrell first appears here as one half of The Neptunes with Chad Hugo, then as a vocalist on the duo’s final studio album.',
    records: [
      { year: 2003, title: 'Harder, Better, Faster, Stronger', release: 'Daft Club', role: 'The Neptunes remix', url: club, source: 'Official remix credits' },
      { year: 2013, title: 'Get Lucky', release: 'Random Access Memories', role: 'Lead vocals', url: '#track-5NV6Rdv1a3I', source: 'Hear it in the playlist' },
      { year: 2013, title: 'Lose Yourself to Dance', release: 'Random Access Memories', role: 'Lead vocals', url: '#current-NF-kLy44Hls', source: 'Hear it in the playlist' },
    ],
  },
  {
    name: 'Romanthony',
    link: 'The voice that opens Discovery returns in a stripped-back version of the same song on Daft Club.',
    records: [
      { year: 2001, title: 'One More Time', release: 'Discovery', role: 'Lead vocals', url: '#current-FGBhQbmPwH8', source: 'Hear it in the playlist' },
      { year: 2003, title: 'One More Time (Romanthony’s Unplugged)', release: 'Daft Club', role: 'Alternate version', url: club, source: 'Official remix credits' },
    ],
  },
  {
    name: 'Paul Williams',
    link: 'Williams’s performance on “Touch” links the last studio album to the duo’s farewell film.',
    records: [
      { year: 2013, title: 'Touch', release: 'Random Access Memories', role: 'Featured vocals and songwriting', url: '#current-0Gkhol2Q1og', source: 'Hear it in the playlist' },
      { year: 2021, title: 'Touch (2021 Epilogue)', release: 'Epilogue', role: 'A new edit of the original recording', url: 'https://www.youtube.com/watch?v=DuDX6wNfjqc', source: 'Watch Epilogue' },
    ],
  },
  {
    name: 'Julian Casablancas',
    link: 'A finished single and a demo from the same sessions show two sides of the collaboration.',
    records: [
      { year: 2013, title: 'Instant Crush', release: 'Random Access Memories', role: 'Featured vocals', url: '#current-a5uQMwRMHcs', source: 'Hear it in the playlist' },
      { year: 2023, title: 'Infinity Repeating (2013 Demo)', release: 'Random Access Memories · 10th Anniversary Edition', role: 'Featuring Julian Casablancas and The Voidz', url: archive, source: 'Official anniversary credits' },
    ],
  },
]

export function Connections() {
  const [selected, setSelected] = useState(0)
  const artist = artists[selected]

  return (
    <section id="connections" className="section connections" aria-labelledby="connections-title">
      <div className="connections-intro">
        <h2 id="connections-title">Connections</h2>
        <label htmlFor="connection-artist">Choose a collaborator</label>
        <select id="connection-artist" value={selected} onChange={(event) => setSelected(Number(event.target.value))}>
          {artists.map(({ name }, index) => <option key={name} value={index}>{name}</option>)}
        </select>
      </div>
      <div className="connection-result">
        <div aria-live="polite">
          <h3>{artist.name}</h3>
          <p>{artist.link}</p>
        </div>
        <ol className="connection-records" role="list">
          {artist.records.map(({ year, title, release, role, url, source }) => (
            <li key={title}>
              <time dateTime={String(year)}>{year}</time>
              <div>
                <h4>{title}</h4>
                <p>{release} · {role}</p>
                <a href={url}>{source}<span className="visually-hidden"> for {title}</span></a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
