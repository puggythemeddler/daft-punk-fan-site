import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import { albums, allPlaylistTracks, currentTracks, galleryPhotos, listeningNotes, milestones, photoSource, tracks } from './catalog'
import { deepArchive } from './deepArchive'
import { AlbumPage } from './AlbumPage'
import { Connections } from './Connections'
import './style.css'

const sections = [
  { id: 'eras', label: 'Album eras' },
  { id: 'photos', label: 'Photos' },
  { id: 'playlist', label: 'Playlist' },
  { id: 'deep-archive', label: 'History & credits' },
  { id: 'about', label: 'About' },
]

function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)

  return (
    <section className="hero sleeve" aria-labelledby="title">
      <div className="hero-copy">
        <h1 id="title">Daft<br />Punk</h1>
        <p>A fan archive by Josphat, revisiting the albums and favorite tracks from his 2019 school project.</p>
        <a className="primary" href="#eras">Explore the album eras</a>
      </div>
      <figure className="hero-photo">
        {photoFailed ? (
          <div className="photo-fallback"><a href={photoSource}>View the 2013 portrait at Wikimedia Commons</a></div>
        ) : (
          <img src={import.meta.env.BASE_URL + 'daft-punk-2013.jpg'}
            alt="Thomas Bangalter and Guy-Manuel de Homem-Christo in silver and gold helmets"
            fetchPriority="high" width="1280" height="960" onError={() => setPhotoFailed(true)} />
        )}
        <figcaption>Daft Punk, 2013. <a href={photoSource}>Sony Music Entertainment</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Cropped</figcaption>
      </figure>
    </section>
  )
}

function StartHere() {
  return (
    <section className="start-here" aria-labelledby="start-title">
      <h2 id="start-title">Start here</h2>
      <nav aria-label="Suggested starting points">
        <a href="#playlist">Hear Josphat’s picks<small>Current favorites and the 2019 playlist</small></a>
        <a href="#photos">See the robots<small>Live photos and a studio portrait</small></a>
        <a href="#featured-story">Follow the story<small>From the pyramid to the farewell</small></a>
      </nav>
    </section>
  )
}

function AlbumEras() {
  return (
    <section id="eras" className="section" aria-labelledby="eras-title">
      <h2 id="eras-title">Album eras</h2>
      <ol className="eras" role="list">
        {albums.map(({ year, title, slug, note, track }) => (
          <li key={slug} className="era">
            <time dateTime={String(year)}>{year}</time>
            <h3>{title}</h3>
            <p>{note}</p>
            <div className="era-links">
              <a href={'#track-' + tracks.find((item) => item.title === track)?.id}>{track} <small>in playlist</small></a>
              <a href={'?album=' + slug} aria-label={'Explore ' + title}>Album guide</a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Milestones() {
  return (
    <section id="milestones" className="section milestones" aria-labelledby="milestones-title">
      <h2 id="milestones-title">Beyond the studio</h2>
      <ol className="milestone-list" role="list">
        {milestones.map(({ year, title, note, href }) => (
          <li key={year}>
            <time dateTime={String(year)}>{year}</time>
            <h3><a href={href}>{title}</a></h3>
            <p>{note}</p>
            {title === 'Epilogue' ? <a href="#the-breakup">Read about the breakup</a> : null}
          </li>
        ))}
      </ol>
    </section>
  )
}

function GalleryPhoto({ photo }: { photo: (typeof galleryPhotos)[number] }) {
  const [failed, setFailed] = useState(false)
  const url = import.meta.env.BASE_URL + photo.file

  return (
    <figure className="gallery-photo">
      {failed ? (
        <a className="photo-fallback" href={photo.source}>View {photo.title} on Wikimedia Commons</a>
      ) : (
        <a className="gallery-image" href={url} target="_blank" rel="noopener"
          aria-label={'Open larger photo: ' + photo.title + ' (new tab)'}>
          <img src={url} alt={photo.alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
        </a>
      )}
      <figcaption>
        <strong>{photo.title}</strong>
        <a href={photo.source}>{photo.credit}</a> · <a href={photo.licenseUrl}>{photo.license}</a> · Cropped for display
      </figcaption>
    </figure>
  )
}

function FeaturedStory() {
  return (
    <section id="featured-story" className="section featured-story" aria-labelledby="feature-title">
      <h2 id="feature-title">From the pyramid<br />to the farewell</h2>
      <div className="feature-layout">
        <GalleryPhoto photo={galleryPhotos[0]} />
        <ol className="feature-chapters" role="list">
          <li>
            <time dateTime="2007">2007</time>
            <h3>Inside the pyramid</h3>
            <p>On <em>Alive 2007</em>, listen for the bass line from “Around the World” under the chopped vocal from “Harder, Better, Faster, Stronger.” The set turns familiar tracks into something you can hear both ways.</p>
            <a href="https://www.daftpunk.com/alive2007/">Hear the official live set</a>
          </li>
          <li>
            <time dateTime="2013">2013</time>
            <h3>Back in the studio</h3>
            <p>Two of Josphat’s favorites tell different sides of the final album. Play <a href="#current-a5uQMwRMHcs">“Instant Crush”</a> for its processed vocal, then <a href="#current-0Gkhol2Q1og">“Touch”</a> for Paul Williams, strings, and choir.</p>
          </li>
          <li>
            <time dateTime="2021">2021</time>
            <h3>One last scene</h3>
            <p>“Touch” returns at the end of <em>Epilogue</em>, the short film that announced the split and brought the robots’ story to a close.</p>
            <div className="feature-links">
              <a href="https://www.youtube.com/watch?v=DuDX6wNfjqc">Watch Epilogue</a>
              <a href="#the-breakup">Read the breakup timeline</a>
            </div>
          </li>
        </ol>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section id="photos" className="section" aria-labelledby="photos-title">
      <h2 id="photos-title">Photo archive</h2>
      <div className="photo-grid">
        {galleryPhotos.map((photo) => <GalleryPhoto key={photo.file} photo={photo} />)}
      </div>
    </section>
  )
}

const favoriteStorageKey = 'daft-punk-archive:favorites:v1'

function readFavorites(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(favoriteStorageKey) ?? '[]')
    return Array.isArray(saved) ? allPlaylistTracks.filter(({ id }) => saved.includes(id)).map(({ id }) => id) : []
  } catch {
    return []
  }
}

function Playlist() {
  const [openTrack, setOpenTrack] = useState<string | null>(null)
  const [favorites, setFavorites] = useState(readFavorites)
  const [storageUnavailable, setStorageUnavailable] = useState(false)
  const lastPick = useRef<string | null>(null)
  const savedTracks = allPlaylistTracks.filter(({ id }) => favorites.includes(id))

  function toggleFavorite(id: string) {
    const next = favorites.includes(id) ? favorites.filter((saved) => saved !== id) : [...favorites, id]
    setFavorites(next)

    try {
      localStorage.setItem(favoriteStorageKey, JSON.stringify(next))
      setStorageUnavailable(false)
    } catch {
      setStorageUnavailable(true)
    }
  }

  function pickTrack() {
    const choices = currentTracks.filter(({ id }) => id !== lastPick.current && 'current-' + id !== openTrack)
    const { id } = choices[Math.floor(Math.random() * choices.length)]
    const row = document.getElementById('current-' + id)
    if (!row) return

    lastPick.current = id
    window.location.replace('#' + row.id)
    row.scrollIntoView({ block: 'center' })
    row.querySelector('button')?.focus({ preventScroll: true })
  }

  function renderTrackList(selection: typeof currentTracks, prefix: string, label: string) {
    return (
      <ol className="tracks" aria-label={label}>
        {selection.map(({ id, title, release, format }, index) => {
          const rowId = prefix + id
          const isOpen = openTrack === rowId
          return (
          <li key={id} id={rowId}>
            <button className="track-toggle" type="button" aria-expanded={isOpen}
              aria-controls={'player-' + rowId}
              onClick={() => setOpenTrack((current) => current === rowId ? null : rowId)}>
              <span className="track-number" aria-hidden="true">{index + 1}</span>
              <span className="track-info"><strong>{title}</strong><small>{release}</small></span>
              <span className="track-format">{format}</span>
              <span className="track-play" aria-hidden="true">{isOpen ? '−' : '▶'}</span>
            </button>
            <div id={'player-' + rowId} className="track-player" hidden={!isOpen}>
              {isOpen ? (
                <iframe
                  src={'https://www.youtube-nocookie.com/embed/' + id}
                  title={title + ' on YouTube'}
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : null}
            </div>
            <div className="track-actions">
              <a href={'https://www.youtube.com/watch?v=' + id} target="_blank" rel="noopener noreferrer">
                Open on YouTube<span className="visually-hidden">: {title} (new tab)</span>
              </a>
              <button className="track-save" type="button" aria-pressed={favorites.includes(id)}
                aria-label={'Favorite ' + title} onClick={() => toggleFavorite(id)}>
                <span aria-hidden="true">{favorites.includes(id) ? '★ Saved' : '☆ Save'}</span>
              </button>
            </div>
            {listeningNotes[id] ? (
              <details className="track-note">
                <summary>What to listen for</summary>
                <p>{listeningNotes[id]}</p>
              </details>
            ) : null}
          </li>
          )
        })}
      </ol>
    )
  }

  return (
    <section id="playlist" className="section playlist" aria-labelledby="playlist-title">
      <div className="playlist-intro">
        <h2 id="playlist-title">On repeat</h2>
        <p>Josphat’s current favorites, in his order.</p>
        <p><a href="#playlist-2019">Jump to the 2019 playlist</a></p>
        <button className="primary playlist-pick" type="button" onClick={pickTrack}>Pick a track for me</button>
        <div className="liner-notes">
          <h3>Liner notes</h3>
          <ul>
            {tracks.filter(({ id }) => listeningNotes[id]).map(({ id, title }) => (
              <li key={id}><a href={'#track-' + id}>{title}</a></li>
            ))}
          </ul>
        </div>
        <div className="saved-tracks">
          <h3>Saved tracks</h3>
          {savedTracks.length ? (
            <ul>
              {savedTracks.map(({ id, title }) => (
                <li key={id}>
                  <a href={(currentTracks.some((track) => track.id === id) ? '#current-' : '#track-') + id}>{title}</a>
                </li>
              ))}
            </ul>
          ) : <p>Save a track to keep it handy.</p>}
          {storageUnavailable ? <p role="status">Browser storage is unavailable. Your picks last until you leave this page.</p> : null}
        </div>
      </div>
      <div>
        {renderTrackList(currentTracks, 'current-', 'Current favorites')}
        <section className="playlist-archive" id="playlist-2019" aria-labelledby="playlist-2019-title">
          <h3 id="playlist-2019-title">The 2019 playlist</h3>
          {renderTrackList(tracks, 'track-', '2019 favorites')}
        </section>
      </div>
    </section>
  )
}

function DeepArchive() {
  return (
    <section id="deep-archive" className="section deep-archive" aria-labelledby="deep-archive-title">
      <h2 id="deep-archive-title">History &amp; credits</h2>
      <nav className="archive-index" aria-label="History and credits topics">
        <a href="#connections">Browse collaborator connections</a>
        {deepArchive.map(({ id, title }) => <a key={id} href={'#' + id}>{title}</a>)}
      </nav>
      {deepArchive.map(({ id, title, entries }) => (
        <section className="archive-topic" id={id} key={id} aria-labelledby={id + '-title'}>
          <h3 id={id + '-title'}>{title}</h3>
          <ul className="archive-entries" role="list">
            {entries.map((entry) => (
              <li key={entry.title}>
                <h4>{entry.title}</h4>
                <p>{entry.text}</p>
                <a href={entry.url}>{entry.source}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  )
}

function ArchiveHome() {
  return (
    <>
        <Hero />
        <StartHere />
        <FeaturedStory />
        <AlbumEras />
        <Milestones />
        <Gallery />
        <Playlist />
        <Connections />
        <DeepArchive />
        <section id="about" className="section about" aria-labelledby="about-title">
          <h2 id="about-title">The 2019 edition</h2>
          <div className="archive-story">
            <div>
              <p>Josphat’s school project told the story of Thomas Bangalter and Guy-Manuel de Homem-Christo across seven HTML pages. The original gallery put photos and music videos side by side in a table.</p>
              <blockquote>“A little heads up it does'nt contain every song by Daftpunk, but it contains my favourite playlist.”</blockquote>
              <p>That playlist still runs from “Around the World” to “Within,” in the same order.</p>
            </div>
            <figure className="archive-capture">
              <img src={import.meta.env.BASE_URL + 'gallery-2019.png'} width="900" height="220"
                alt="The original gallery header, with blue Gothic lettering on a red background and a missing image" loading="lazy" />
              <figcaption>Opening of Josphat’s original gallery. The image it referenced is missing from the saved project.</figcaption>
            </figure>
          </div>
        </section>
    </>
  )
}

const requestedAlbum = new URLSearchParams(window.location.search).get('album')
const selectedAlbum = albums.find(({ slug }) => slug === requestedAlbum)

function App() {
  useEffect(() => {
    if (selectedAlbum) document.title = selectedAlbum.title + ' — Daft Punk Fan Archive'
    // Fragment navigation can run before React has mounted the destination.
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="site-header frame" id="top">
        <a className="wordmark" href={selectedAlbum ? './' : '#top'}>DAFT PUNK <span>FAN ARCHIVE</span></a>
        <nav aria-label="Main navigation">
          {sections.map(({ id, label }) => <a key={id} href={(selectedAlbum ? './#' : '#') + id}>{label}</a>)}
        </nav>
      </header>
      <main className="frame" id="main">
        {selectedAlbum ? <AlbumPage album={selectedAlbum} /> : <ArchiveHome />}
      </main>
      <footer className="site-footer frame">
        <span>Independent Daft Punk fan project</span>
        <a href="https://www.daftpunk.com/">Official Daft Punk site</a>
        <a href="#top">Back to top</a>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
