import { PageHeader } from '../components/PageHeader';
import { DatesSection } from '../components/home/DatesSection';

export default function DatesPage() {
  return (
    <div className="container-site py-12">
      <PageHeader title="2027 test dates and centres" intro="Official sittings in India, with calendar downloads and registration links." />
      <div className="mt-8">
        <DatesSection />
      </div>
    </div>
  );
}
