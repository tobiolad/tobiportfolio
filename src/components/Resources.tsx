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
  const newsletterUrl = httpsUrl(import.meta.env.VITE_KIT_NEWSLETTER_URL);
  // Require a hosted fallback before enabling the embed.
  const configured = Boolean(uid && scriptUrl && shareUrl);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'failed'>('loading');

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !configured || !uid || !scriptUrl) return;
    let active = true;
    const script = document.createElement('script');
    const deadline = window.setTimeout(() => {
      if (active && !host.querySelector('form, iframe')) setLoadState('failed');
    }, 12000);
    const observer = new MutationObserver(() => {
      if (active && host.querySelector('form, iframe')) {
        setLoadState('ready');
        window.clearTimeout(deadline);
      }
    });
    observer.observe(host, { childList: true, subtree: true });
    script.async = true;
    script.dataset.uid = uid;
    script.src = scriptUrl;
    script.onerror = () => {
      if (active) setLoadState('failed');
    };
    // Defer insertion to avoid the extra setup/cleanup in React StrictMode.
    const start = window.setTimeout(() => host.appendChild(script), 0);
    return () => {
      active = false;
      observer.disconnect();
      window.clearTimeout(start);
      window.clearTimeout(deadline);
      script.onerror = null;
      host.replaceChildren();
    };
  }, [configured, uid, scriptUrl]);

  return (
    <div className="resource-delivery">
      {configured && <div ref={hostRef} className="resource-form" />}
      {configured && loadState === 'loading' && <p role="status">Loading the download form…</p>}
      {configured && loadState === 'failed' && <p role="status">The embedded form could not load. Open the download form separately below.</p>}
      {shareUrl && <a className="text-link" href={shareUrl} target="_blank" rel="noopener noreferrer">
        {configured ? 'Open the download form separately' : 'Get the free toolkit'} <IconArrowUpRight />
      </a>}
      {!shareUrl && <p>Download delivery is being set up. No email is collected here yet.</p>}
      {shareUrl && <p>Request the toolkit by email. Joining the newsletter is a separate, optional choice.</p>}
      <p><a className="text-link" href={newsletterUrl ?? newsletter.href} target="_blank" rel="noopener noreferrer">{newsletterUrl ? `Subscribe to ${newsletter.title} (optional)` : `Explore ${newsletter.title} on LinkedIn`} <IconArrowUpRight /></a></p>
    </div>
  );
};

const ResourceCard = ({ resource }: { resource: Resource }) => {
  const id = 'kit-' + resource.slug;
  const [expanded, setExpanded] = useState(() => window.location.hash === '#' + id);
  const cardRef = useRef<HTMLElement>(null);
  const [hasOpened, setHasOpened] = useState(expanded);
  useEffect(() => {
    let frame = 0;
    const openFromLink = () => {
      if (window.location.hash !== '#' + id) return;
      setExpanded(true);
      setHasOpened(true);
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        cardRef.current?.scrollIntoView({ block: 'start', behavior: 'auto' });
      });
    };
    openFromLink();
    window.addEventListener('hashchange', openFromLink);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', openFromLink);
    };
  }, [id]);

  return (
    <article className="resource-card" id={id} ref={cardRef}>
      <div className="resource-meta">
        <span className="eyebrow">{resource.category} · Toolkit</span>
        <span className="resource-format">{resource.format}</span>
      </div>
      <h3>{resource.title}</h3>
      <p>{resource.description}</p>
      {resource.preview && <img className="resource-preview" src={resource.preview.src} alt={resource.preview.alt} loading="lazy" />}
      <div className="resource-actions">
        <button type="button" className="button primary" aria-expanded={expanded}
          aria-controls={id + '-details'} onClick={() => { setHasOpened(true); setExpanded(v => !v); }}>
          {expanded ? 'Close toolkit' : 'Explore toolkit'} <span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
        <a className="text-link" href={'#' + id} aria-label={'Direct link to ' + resource.title} onClick={() => { setHasOpened(true); setExpanded(true); }}>Direct link <IconArrowUpRight /></a>
      </div>
      <div id={id + '-details'} hidden={!expanded}>
        <div className="resource-details">
          <span className="eyebrow">Inside the toolkit</span>
          <ul>{resource.includes.map(item => <li key={item}>{item}</li>)}</ul>
          <p className="resource-format">Published {resource.date} · Free resource</p>
          {resource.attribution && <p className="resource-format">{resource.attribution}</p>}
          {hasOpened && <KitForm resource={resource} />}
        </div>
      </div>
    </article>
  );
};

const Resources = () => {
  const [showAll, setShowAll] = useState(() =>
    resources.slice(3).some(r => window.location.hash === '#kit-' + r.slug)
  );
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
      <header className="resource-header">
        <div className="section-head">
          <p className="eyebrow">Free resources</p>
          <h2 id="resources-title">{newsletter.title}</h2>
          <p>Practical kits, experiments and templates for working with data, AI and product.</p>
        </div>
        <img className="newsletter-cover" src={newsletter.cover} alt="" width="1920" height="1080" loading="lazy" />
      </header>
      <div className="resource-grid" id="resource-grid">
        {visible.map(resource => <ResourceCard key={resource.slug} resource={resource} />)}
      </div>
      {resources.length > 3 && <button type="button" className="button resource-show-all"
        aria-expanded={showAll} aria-controls="resource-grid" onClick={() => setShowAll(v => !v)}>
        {showAll ? 'Show fewer resources' : 'View all resources (' + resources.length + ')'}
      </button>}
    </section>
  );
};
export default Resources;
