import { PageHeader } from '../components/PageHeader';
import { ConsultancyForm } from '../components/home/ConsultancyForm';
import { site } from '../config/site';

export default function ContactPage() {
  return (
    <div className="container-site py-12">
      <PageHeader title="Contact us" intro="Questions about dMAT preparation or our consultancy services? Reach us directly or request a call." />
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <address className="space-y-4 not-italic">
          <div className="rounded-panel border border-line p-5">
            <p className="font-bold">Phone</p>
            <a href={site.phoneHref} className="link mt-1 inline-block">{site.phone}</a>
            <p className="mt-1 text-sm text-ink-soft">{site.hours}</p>
          </div>
          <div className="rounded-panel border border-line p-5">
            <p className="font-bold">Email</p>
            <a href={site.emailHref} className="link mt-1 inline-block">{site.email}</a>
          </div>
          {site.address.map((a) => (
            <div key={a} className="rounded-panel border border-line p-5">
              <p className="text-sm leading-relaxed">{a}</p>
            </div>
          ))}
          <p className="text-xs text-ink-soft">Contact details are managed in one place and updated by the admin team.</p>
        </address>
        <div className="rounded-panel border border-line bg-mist p-6">
          <h2 className="font-heading text-xl font-bold">Request a call</h2>
          <div className="mt-4">
            <ConsultancyForm />
          </div>
        </div>
      </div>
    </div>
  );
}
