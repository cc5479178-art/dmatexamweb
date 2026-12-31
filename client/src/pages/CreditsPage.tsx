import { PageHeader } from '../components/PageHeader';

const PHOTOS = [
  { title: 'Heidelberg old town', photographer: 'Joshua Rondeau', source: 'https://unsplash.com' },
  { title: 'Students on a stair bridge, Stuttgart', photographer: 'Loïc Fürhoff', source: 'https://unsplash.com' },
  { title: 'Students in a library', photographer: 'Ilya Semenov', source: 'https://unsplash.com' },
  { title: 'Student with headphones', photographer: 'Zoshua Colah', source: 'https://unsplash.com' },
  { title: 'Hands on a laptop', photographer: 'Hasnain Ayaz', source: 'https://unsplash.com' },
];

export default function CreditsPage() {
  return (
    <div className="container-site max-w-3xl py-12">
      <PageHeader title="Credits" intro="Asset and content credits for this website." />
      <section className="mt-8" aria-labelledby="logo">
        <h2 id="logo" className="font-heading text-xl font-bold">Brand</h2>
        <p className="mt-2 text-sm">Abroad Aspirants Consultancy wordmark and mark: supplied and owned by the client.</p>
      </section>
      <section className="mt-8" aria-labelledby="photos">
        <h2 id="photos" className="font-heading text-xl font-bold">Photography</h2>
        <p className="mt-2 text-sm text-ink-soft">Photography from Unsplash under the Unsplash License. People shown are models, not clients or students of Abroad Aspirants.</p>
        <ul className="mt-4 space-y-2 text-sm">
          {PHOTOS.map((p) => (
            <li key={p.title} className="rounded-panel border border-line p-3">
              {p.title} · Photo: {p.photographer} · <a href={p.source} target="_blank" rel="noopener noreferrer" className="link">Unsplash ↗</a>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-8" aria-labelledby="videos">
        <h2 id="videos" className="font-heading text-xl font-bold">Videos and exam content</h2>
        <p className="mt-2 text-sm leading-relaxed">
          Official explainer videos and the preparatory booklet belong to g.a.s.t. and are linked from d-mat.de.
          Independent videos and practice resources belong to their respective publishers and are credited on the
          videos and practice pages. No third-party content is re-hosted or sold by us.
        </p>
      </section>
    </div>
  );
}
