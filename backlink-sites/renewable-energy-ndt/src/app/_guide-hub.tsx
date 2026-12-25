import { site } from './_satellite-data';

type Hub = { path: string; h1: string; intro: string; items: { href: string; title: string; description: string }[] };

export default function GuideHub({ hub }: { hub: Hub }) {
  return <div className="sat-home">
    <section className="sat-hero"><div className="sat-wrap sat-reading">
      <nav className="sat-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>{hub.h1}</span></nav>
      <h1>{hub.h1}</h1><p className="sat-lead">{hub.intro}</p>
    </div></section>
    <section className="sat-wrap sat-section" aria-label="Guides"><div className="sat-grid">{hub.items.map(item => <article className="sat-card" key={item.href}><h2 className="sat-card-title">{item.title}</h2><p>{item.description}</p><a className="sat-text-link" href={item.href}>Read: {item.title}</a></article>)}</div>
      <p className="sat-copy">Looking for something else? <a className="sat-text-link" href="/resource-library">Search every page on {site.name}</a>.</p></section>
  </div>;
}
