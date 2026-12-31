import { PageHeader } from '../components/PageHeader';
import { LEGAL_DOCS } from '../data/legal';

export default function LegalPage({ doc }: { doc: 'privacy' | 'terms' | 'refunds' }) {
  const content = LEGAL_DOCS[doc];
  return (
    <div className="container-site max-w-3xl py-12">
      <PageHeader title={content.title} intro={content.updated} />
      <div className="mt-6 space-y-4 leading-relaxed">
        {content.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
      </div>
    </div>
  );
}
