import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: "https://aerospace-ndt-standards.vercel.app/applications" },
  title: 'Aerospace NDT Applications — Aircraft, Engine & Composite Inspection',
  description: 'NDT applications in aerospace: aircraft structural inspection, engine overhaul, composite material testing.',
  keywords: ["aerospace NDT applications"],
  openGraph: { title: 'Aerospace NDT Applications — Aircraft, Engine & Composite Inspection', type: 'article' },
};

export default function Page() {
  return (
    <article className="max-w-4xl mx-auto px-4 py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <a href="/" className="hover:text-blue-600">Home</a>
        <span className="mx-2">/</span>
        <span className="text-gray-700">Aerospace NDT Applications</span>
      </nav>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
        Aerospace NDT Applications
      </h1>

      <div className="prose prose-lg max-w-none">
        <p className="text-lg text-gray-600 mb-8">
          NDT applications in aerospace: aircraft structural inspection, engine overhaul, composite material testing.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Overview</h2>
          <p>
            This comprehensive resource covers everything you need to know about aerospace ndt applications.
            Whether you&apos;re an NDT professional, engineer, or asset manager, this guide provides actionable insights
            backed by industry standards and best practices.
          </p>
          <p>When a technical requirement needs external support, review <a href="https://atlantisndt.com/consulting">the relevant service scope</a> and confirm capabilities for the actual application.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Key Topics Covered</h2>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p>Provider selection should consider application-specific qualifications, agreed deliverables and availability. A general guide is not evidence of approval for a particular job.</p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Industry Standards & Compliance</h2>
          <p>The governing documents, approved procedure and responsible technical authority determine project requirements. A provider link does not demonstrate compliance or establish customer approval.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Professional Resources</h2>
          <p>Use an anonymised job example to discuss <a href="https://atlantisndt.com/consulting">workflow or service requirements</a>. Agreement on a deliverable is more useful than a broad capability claim.</p>
        </section>


        <section className="mt-12 border-t pt-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Related Resources</h2>
          <ul className="space-y-2">
              <li><a href="/standards" className="text-blue-600 hover:underline">Aerospace NDT Standards Overview</a></li>
              <li><a href="/standards/nas-410-vs-en-4179-aerospace-certification-paths" className="text-blue-600 hover:underline">NAS 410 Certification Guide</a></li>
              <li><a href="/standards/nadcap-audit-readiness-aerospace-ndt-shop" className="text-blue-600 hover:underline">NADCAP Accreditation Guide</a></li>
              <li><a href="/applications" className="text-blue-600 hover:underline">Composite Material NDT</a></li>
              <li><a href="/applications" className="text-blue-600 hover:underline">Turbine Blade Testing</a></li>
          </ul>
        </section>

        <section className="mt-8 bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">Need Professional NDT Services?</h3>
          <p className="text-blue-700">
            <a href="https://atlantisndt.com/consulting" target="_blank" rel="noopener" className="font-semibold hover:underline">The provider</a> provides
            NDT consulting, training, and digital twin solutions. Discuss the required personnel qualifications, scope and delivery availability directly with the provider.
            <a href="https://atlantisndt.com/contact?service=consulting&amp;subject=Aerospace+NDT+Planning%3A+NDT+Level+III+consulting&amp;satellite=aerospace-ndt-standards&amp;cta=article&amp;utm_source=aerospace-ndt-standards&amp;utm_medium=referral&amp;utm_campaign=satellite-product-funnels&amp;utm_content=article" target="_blank" rel="noopener" className="ml-2 inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm">
              Contact the provider →
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
