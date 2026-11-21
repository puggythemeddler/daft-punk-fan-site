import { albumGuides, albums, allPlaylistTracks, currentTracks } from './catalog'

export function AlbumPage({ album }: { album: (typeof albums)[number] }) {
  const slug = album.slug as keyof typeof albumGuides
  const guide = albumGuides[slug]
  const officialPage = 'https://daftpunk.com/' + slug + '/'

  return (
    <article className="album-page">
      <div className="album-heading">
        <time dateTime={String(album.year)}>{album.year}</time>
        <h1>{album.title}</h1>
        <p>{guide.story}</p>
        <a className="primary" href={officialPage}>Official album and track list</a>
      </div>
      <div className="album-reading">
        <section aria-labelledby="album-listen">
          <h2 id="album-listen">What to listen for</h2>
          <p>{guide.listen}</p>
          <ul className="album-picks">
            {guide.playlist.map((id) => {
              const track = allPlaylistTracks.find((item) => item.id === id)
              if (!track) return null
              const prefix = currentTracks.some((item) => item.id === id) ? 'current-' : 'track-'
              return <li key={id}><a href={'./#' + prefix + id}>{track.title}</a></li>
            })}
          </ul>
          <a href={'./#' + guide.related.target}>{guide.related.label}</a>
        </section>
        <nav className="album-index" aria-label="Browse studio albums">
          {albums.map(({ slug: otherSlug, title }) => (
            <a href={'?album=' + otherSlug} key={otherSlug} aria-current={slug === otherSlug ? 'page' : undefined}>{title}</a>
          ))}
        </nav>
      </div>
    </article>
  )
}
