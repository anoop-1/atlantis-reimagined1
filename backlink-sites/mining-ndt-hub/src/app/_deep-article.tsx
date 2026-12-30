import { site, offers, contactUrl, productUrl } from './_satellite-data';
import { resources } from './_resource-index';

type Article = {
  path: string; title: string; description: string; h1: string; summary: string; offer: string; handoff: string; modified: string;
  sections: { heading: string; html: string }[];
  faq: { q: string; a: string }[];
  related: string[];
  references: { label: string; url: string }[];
};

export default function DeepArticle({ article }: { article: Article }) {
  const url = site.domain + article.path;
  const offer = offers.find(item => item.key === article.offer) || offers[0];
  const related = article.related.map(href => resources.find(item => item.href === href)).filter((item): item is typeof resources[number] => Boolean(item));
  const publisher = { '@type': 'Organization', name: 'Atlantis NDT', url: 'https://atlantisndt.com' };
  const schema = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: article.h1, description: article.description, dateModified: article.modified, mainEntityOfPage: url, author: publisher, publisher },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: site.name, item: site.domain + '/' }, { '@type': 'ListItem', position: 2, name: article.h1, item: url }] },
  ];
  return <article className="sat-home sat-editorial" data-article-release="rewrite-2026-12">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <header className="sat-hero"><div className="sat-wrap sat-reading">
      <nav className="sat-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/resource-library">Resource library</a></nav>
      <h1>{article.h1}</h1>
      <p className="sat-lead">{article.summary}</p>
      <p className="sat-note">Published by Atlantis NDT. General guidance: the governing code, the approved procedure and the responsible technical authority decide what applies to a real job.</p>
      <nav className="sat-article-toc" aria-label="Article contents"><h2>In this guide</h2><ol>{article.sections.map((section, index) => <li key={section.heading}><a href={'#section-' + index}>{section.heading}</a></li>)}<li><a href="#questions">Common questions</a></li></ol></nav>
    </div></header>
    <div className="sat-wrap sat-reading sat-prose" data-article-body="true">
      {article.sections.map((section, index) => <section id={'section-' + index} key={section.heading}><h2>{section.heading}</h2><div dangerouslySetInnerHTML={{ __html: section.html }} /></section>)}
      <section id="questions"><h2>Common questions</h2>{article.faq.map(item => <div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}</section>
    </div>
    <aside className="sat-library"><div className="sat-wrap sat-reading sat-section"><h2>When you need outside help</h2><p className="sat-copy">{article.handoff}</p><p className="sat-copy"><a className="sat-text-link" href={productUrl(offer)}>Read about {offer.name}</a> or <a className="sat-text-link" href={contactUrl(offer, 'article')}>send an enquiry</a>. Atlantis NDT owns this website and provides the services linked here.</p></div></aside>
    <section className="sat-wrap sat-reading sat-section">
      {related.length > 0 && <><h2>Read next</h2><ul className="sat-checklist">{related.map(item => <li key={item.href}><a className="sat-text-link" href={item.href}>{item.title}</a></li>)}</ul></>}
      <h2>References</h2><ul className="sat-checklist">{article.references.map(item => <li key={item.url}><a className="sat-text-link" href={item.url} rel="noopener">{item.label}</a></li>)}</ul>
    </section>
  </article>;
}
