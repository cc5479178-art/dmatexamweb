import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { VIDEOS, videoEmbedUrl, videoThumb, type Video } from '../../data/videos';

function Thumb({ video, className }: { video: Video; className: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className={`flex items-center justify-center bg-mist ${className}`} role="img" aria-label={video.title}><Play size={28} strokeWidth={1.75} className="text-ink-soft" /></div>;
  }
  return (
    <img
      src={videoThumb(video.id)}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function Player({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-panel bg-ink">
        <iframe
          src={videoEmbedUrl(video.id)}
          title={video.title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button onClick={() => setPlaying(true)} className="group relative block w-full" aria-label={`Play video: ${video.title}`}>
      <Thumb video={video} className="aspect-video w-full rounded-panel object-cover" />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-marigold text-ink transition-transform group-hover:scale-105">
          <Play size={28} strokeWidth={1.75} aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}

export function VideosSection() {
  const [current, setCurrent] = useState<Video>(VIDEOS[0]);
  const sideList = VIDEOS.slice(1, 6);

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <Player key={current.id} video={current} />
        <h3 className="mt-4 font-heading text-xl font-bold">{current.title}</h3>
        <p className="mt-1 text-sm text-ink-soft">
          {current.channel} · {current.length} · {current.topic}
        </p>
      </div>
      <ul className="space-y-3 lg:col-span-2">
        {sideList.map((v) => (
          <li key={v.id}>
            <button
              onClick={() => setCurrent(v)}
              className={`flex w-full gap-3 rounded-panel border p-2 text-left transition-colors ${current.id === v.id ? 'border-spruce bg-mist' : 'border-line bg-paper hover:bg-mist'}`}
            >
              <Thumb video={v} className="h-16 w-28 shrink-0 rounded-control object-cover" />
              <span>
                <span className="block text-sm font-bold leading-snug">{v.title}</span>
                <span className="mt-1 block text-xs text-ink-soft">{v.channel} · {v.length}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="lg:col-span-5">
        <Link to="/videos" className="link">All free lessons →</Link>
      </div>
    </div>
  );
}
