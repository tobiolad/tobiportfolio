import { useEffect, useRef, useState } from 'react';
import { resources, type Resource } from '../data/resources';
import { newsletter } from '../data/portfolio';
import { IconArrowUpRight } from './Icons';
import './Resources.css';

function httpsUrl(value?: string): string | undefined {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

const KitForm = ({ resource }: { resource: Resource }) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const scriptUrl = httpsUrl(resource.kitScript);
  const shareUrl = httpsUrl(resource.kitShareUrl);
  const uid = resource.kitUid?.trim();
  const configured = Boolean(uid && scriptUrl);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !uid || !scriptUrl) return;
    const script = document.createElement('script');
    script.async = true;
    script.dataset.uid = uid;
    script.src = scriptUrl;
    script.onerror = () => setFailed(true);
    host.appendChild(script);
    return () => { host.replaceChildren(); };
  }, [uid, scriptUrl]);

  return (
    <div className="resource-delivery">
      {configured && <div ref={hostRef} className="resource-form" />}
      {failed && <p role="status">The form could not load. Use the direct form link if available.</p>}
      {shareUrl && <a className="text-link" href={shareUrl} target="_blank" rel="noopener noreferrer">
        {configured ? 'Open the download form separately' : 'Get the free toolkit'} <IconArrowUpRight />
      </a>}
      {!configured && !shareUrl && <p>Download delivery is being set up. In the meantime, explore <a className="text-link" href={newsletter.href} target="_blank" rel="noopener noreferrer">Data Made Simple <IconArrowUpRight /></a>.</p>}
    </div>
  );
};

const ResourceCard = ({ resource }: { resource: Resource }) => {
  const id = 'kit-' + resource.slug;
  const [expanded, setExpanded] = useState(() => window.location.hash === '#' + id);
  const cardRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const openFromLink = () => {
      if (window.location.hash !== '#' + id) return;
      setExpanded(true);
      cardRef.current?.scrollIntoView({ block: 'start', behavior: 'auto' });
    };
    openFromLink();
    window.addEventListener('hashchange', openFromLink);
    return () => window.removeEventListener('hashchange', openFromLink);
  }, [id]);

  return (
    <article className="resource-card" id={id} ref={cardRef}>
      <div className="resource-meta">
        <span className="eyebrow">{resource.category} · Toolkit</span>
        <span className="resource-format">{resource.format}</span>
      </div>
      <h3>{resource.title}</h3>
      <p>{resource.description}</p>
      <div className="resource-actions">
        <button type="button" className="button primary" aria-expanded={expanded}
          aria-controls={id + '-details'} onClick={() => setExpanded(v => !v)}>
          {expanded ? 'Close toolkit' : 'Explore toolkit'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
        <a className="text-link" href={'#' + id} onClick={() => setExpanded(true)}>Direct link <IconArrowUpRight /></a>
      </div>
      <div id={id + '-details'} hidden={!expanded}>
        <div className="resource-details">
          <span className="eyebrow">Inside the toolkit</span>
          <ul>{resource.includes.map(item => <li key={item}>{item}</li>)}</ul>
          <p className="resource-format">Published {resource.date} · Free resource</p>
          {expanded && <KitForm resource={resource} />}
        </div>
      </div>
    </article>
  );
};

const Resources = () => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? resources : resources.slice(0, 3);

  useEffect(() => {
    const revealLinkedResource = () => {
      if (resources.slice(3).some(r => window.location.hash === '#kit-' + r.slug)) setShowAll(true);
    };
    revealLinkedResource();
    window.addEventListener('hashchange', revealLinkedResource);
    return () => window.removeEventListener('hashchange', revealLinkedResource);
  }, []);

  return (
    <section id="resources" className="section shell resource-section" aria-labelledby="resources-title">
      <header className="section-head">
        <p className="eyebrow">Data, Made Simple · Resources</p>
        <h2 id="resources-title">Practical kits for data, AI and product.</h2>
        <p>Free templates, experiments and tools from my independent work. Use them, adapt them, and build on them.</p>
      </header>
      <div className="resource-grid">
        {visible.map(resource => <ResourceCard key={resource.slug} resource={resource} />)}
      </div>
      {resources.length > 3 && <button type="button" className="button resource-show-all"
        aria-expanded={showAll} onClick={() => setShowAll(v => !v)}>
        {showAll ? 'Show fewer resources' : 'View all resources (' + resources.length + ')'}
      </button>}
    </section>
  );
};
export default Resources;
