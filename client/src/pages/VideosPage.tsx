import { useState } from 'react';
import { Play } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PaidItemsSection } from '../components/PaidItemsSection';
import {
  OFFICIAL_VIDEOS,
  OFFICIAL_WALKTHROUGHS_URL,
  VIDEOS,
  videoEmbedUrl,
  videoThumb,
  type Video,
} from '../data/videos';

function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);
  return (
    <article className="overflow-hidden rounded-panel border border-line bg-paper">
      {playing ? (
        <div className="aspect-video w-full bg-ink">
          <iframe
            src={videoEmbedUrl(video.id)}
            title={video.title}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <button onClick={() => setPlaying(true)} className="group relative block w-full" aria-label={`Play ${video.title}`}>
          {thumbFailed ? (
            <span className="flex aspect-video w-full items-center justify-center bg-mist">
              <Play size={28} strokeWidth={1.75} className="text-ink-soft" />
            </span>
          ) : (
            <img src={videoThumb(video.id)} alt="" loading="lazy" onError={() => setThumbFailed(true)} className="aspect-video w-full object-cover" />
          )}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink">
              <Play size={24} strokeWidth={1.75} aria-hidden="true" />
            </span>
          </span>
        </button>
      )}
      <div className="p-4">
        <h2 className="font-heading text-base font-bold leading-snug">{video.title}</h2>
        <p className="mt-1 text-sm text-ink-soft">{video.channel} · {video.length}</p>
        <p className="mt-2 text-xs">
          <span className="rounded-control bg-sky px-2 py-1 font-bold text-navy">External · editor review required</span>{' '}
          <span className="text-ink-soft">{video.topic}{video.language ? ` · ${video.language}` : ''}</span>
        </p>
        <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block text-sm">
          Watch on YouTube ↗
        </a>
      </div>
    </article>
  );
}

export default function VideosPage() {
  const topics = ['All', ...Array.from(new Set(VIDEOS.map((v) => v.topic)))];
  const [topic, setTopic] = useState('All');
  const filtered = topic === 'All' ? VIDEOS : VIDEOS.filter((v) => v.topic === topic);

  return (
    <div className="container-site py-12">
      <PageHeader
        title="Video library"
        intro="Free lessons from official and independent publishers. Videos play on their own platforms; we never re-host or charge for them."
      />

      <section className="mt-10" aria-labelledby="official">
        <h2 id="official" className="font-heading text-2xl font-bold">Official explainers</h2>
        <p className="mt-2 text-sm text-ink-soft">
          Published on d-mat.de. Direct playback is not independently tested; if a link fails, use the{' '}
          <a href={OFFICIAL_WALKTHROUGHS_URL} target="_blank" rel="noopener noreferrer" className="link">official India page ↗</a>.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OFFICIAL_VIDEOS.map((v) => (
            <li key={v.url} className="rounded-panel border border-line p-4 text-sm">
              <p className="font-bold">{v.label}</p>
              <a href={v.url} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-block">Open official video ↗</a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-12">
        <PaidItemsSection
          kind="video"
          title="Abroad Aspirants video course"
          intro="Recorded lessons created by our faculty. These are our own paid lessons, separate from the free official and independent videos below."
          emptyText="No paid academy video lessons are published yet. Recordings are being prepared; join the waitlist from the Video Course package and we will contact you."
        />
      </div>

      <section className="mt-12" aria-labelledby="community">
        <h2 id="community" className="font-heading text-2xl font-bold">Independent channels</h2>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter videos by topic">
          {topics.map((t) => (
            <button
              key={t}
              onClick={() => setTopic(t)}
              aria-pressed={topic === t}
              className={`min-h-10 rounded-control px-4 text-sm font-bold ${topic === t ? 'chip-active bg-navy text-white' : 'border border-control bg-paper hover:bg-mist'}`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((v) => <VideoCard key={v.id} video={v} />)}
        </div>
        <p className="mt-4 text-sm text-ink-soft">
          Third-party videos belong to their publishers and may contain marketing or outdated statements.
          They are linked for review, not endorsed by us.
        </p>
      </section>
    </div>
  );
}
