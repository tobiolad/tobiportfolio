import { IconArrow, IconArrowUpRight } from './components/Icons';
import OntarioMap from './components/OntarioMap';
import Contact from './components/Contact';
import { useState, useLayoutEffect } from 'react';
import {
  Study,
  Inscend,
  Ontario,
  ProjectIndex,
  Career,
  Writing,
  References,
  Finding,
  Credits,
  studyUrl,
} from './Pages';
import ThemeToggle from './components/ThemeToggle';
import CommandPalette from './components/CommandPalette';
import Resources from './components/Resources';
import './Editorial.css';
import type { Command } from './components/CommandPalette';
import {
  profile,
  newsletter,
  projects,
  publications,
  ontarioProject,
  analyticsLab,
} from './data/portfolio';
import { useCommandPalette } from './hooks';

const work = { back: '#work', label: 'Selected work' };
const pages = new Map([
  ['#ai-review', { title: 'AI self-review', ...work, body: <Study /> }],
  ['#ontario', { title: 'Ontario infrastructure', ...work, body: <Ontario /> }],
  [
    '#inscend',
    {
      title: 'Inscend',
      back: '#experience',
      label: 'Experience',
      body: <Inscend />,
    },
  ],
  ['#projects', { title: 'Project index', ...work, body: <ProjectIndex /> }],
  [
    '#career',
    {
      title: 'Experience',
      back: '#about',
      label: 'About me',
      body: <Career />,
    },
  ],
  [
    '#writing',
    {
      title: 'Writing & press',
      back: '#publications',
      label: 'Writing & resources',
      body: <Writing />,
    },
  ],
  [
    '#recommendations',
    {
      title: 'Recommendations',
      back: '#career',
      label: 'Experience',
      body: <References />,
    },
  ],
]);

const NAV_COMMANDS: Command[] = [
  { label: 'Work', group: 'Section', href: '#work' },
  { label: 'Experience', group: 'Section', href: '#experience' },
  { label: 'Publications', group: 'Section', href: '#publications' },
  { label: 'Resources', group: 'Section', href: '#resources' },
  { label: 'Recommendations', group: 'Section', href: '#recommendations' },
  { label: 'About', group: 'Section', href: '#about' },
  { label: 'Contact', group: 'Section', href: '#contact' },
];

function App() {
  const [hash, setHash] = useState(location.hash);
  const page = pages.get(hash);
  useLayoutEffect(() => {
    const update = () => setHash(location.hash);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  useLayoutEffect(() => {
    if (page) {
      document.getElementById('main')?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (hash) {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant' });
    }
  }, [hash, page]);
  useLayoutEffect(() => {
    const title = document.title;
    if (page) document.title = page.title + ' | ' + profile.name;
    return () => {
      document.title = title;
    };
  }, [page]);
  const { open, setOpen } = useCommandPalette();

  const commands: Command[] = [
    ...NAV_COMMANDS,
    ...Array.from(pages, ([href, { title }]) => ({
      label: title,
      href,
      group: 'Page',
    })),
    ...projects
      .filter((p) => p.href)
      .map((p) => ({
        label: p.title,
        group: 'Project',
        href: p.href as string,
      })),
    ...publications.map((w) => ({
      label: w.title,
      group: 'Publication',
      href: w.href,
    })),
    { label: 'LinkedIn', group: 'Link', href: profile.linkedin },
    { label: 'GitHub', group: 'Link', href: profile.github },
    { label: 'X', group: 'Link', href: profile.x },
    { label: 'Email me', group: 'Link', href: `mailto:${profile.email}` },
  ];

  return (
    <div>
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main')?.focus();
          document.getElementById('main')?.scrollIntoView();
        }}
      >
        Skip to content
      </a>
      <div className="paper">
        <nav id="top">
          <a className="signature" href="#top">
            <img src="/images/headshot3.jpg" alt="" />
            Tobi Oladimeji
          </a>
          <a href="#work">Work</a>
          <a href="#publications">Writing</a>
          <a href="#career">Experience</a>
          <a href="#about">About</a>
          <a
            className="connect"
            href="#contact"
            onClick={(e) => {
              if (page) {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView();
              }
            }}
          >
            Contact
          </a>
          <ThemeToggle />
        </nav>
        <main id="main" tabIndex={-1}>
          {page ? (
            <div className="sheet" key={hash} id={hash.slice(1)}>
              <a href={page.back}>← {page.label}</a>
              <h1>{page.title}</h1>
              {page.body}
              <a className="return" href={page.back}>
                ← {page.label}
              </a>
            </div>
          ) : (
            <>
              <Intro />
              <section id="work">
                <div className="section-title">
                  <h2>Selected work</h2>
                  <a href="#projects">
                    All projects <IconArrow className="arrow" />
                  </a>
                </div>
                <article className="study">
                  <div>
                    <small>01 &nbsp; / &nbsp; Independent AI study</small>
                    <h3>What happens when AI double-checks its own work?</h3>
                    <p>
                      I gave ChatGPT, Claude and Gemini the same synthetic sales
                      data and eight questions. Then I asked each to review its
                      answers. All three got the main figures right on the first
                      pass.
                    </p>
                    <p>
                      On review, Gemini noticed that every discounted office
                      chair order went through. It then ruled out discounts as a
                      cause of failed orders. The data showed a pattern but
                      couldn’t explain it.
                    </p>
                    <a href="#ai-review">
                      Study results <IconArrow className="arrow" />
                    </a>
                    &emsp;
                    <a href={studyUrl}>
                      Full article <IconArrowUpRight className="arrow" />
                    </a>
                  </div>
                  <Finding />
                </article>
                <article className="ontario">
                  <small>
                    02 &nbsp; / &nbsp; Ontario Infrastructure Decision
                    Intelligence
                  </small>
                  <h3>
                    Where is Ontario investing, and which budgets are still
                    unknown?
                  </h3>
                  <a href="/images/map.png">
                    <img
                      width="2880"
                      height="1800"
                      style={{ height: 'auto' }}
                      src="/images/map.png"
                      alt="Ontario dashboard with infrastructure projects mapped by status. Open full size."
                    />
                  </a>
                  <div className="notes">
                    <div>
                      <p>
                        I independently rebuilt our 2024 SQL analysis as a
                        dashboard fed by Ontario’s open data API. I added
                        quality checks and flagged zero-dollar budgets as
                        potentially undisclosed.
                      </p>
                      <a href="#ontario">
                        Explore the rebuild <IconArrow className="arrow" />
                      </a>
                      &emsp;
                      <a href={ontarioProject.href}>
                        GitHub <IconArrowUpRight className="arrow" />
                      </a>
                    </div>
                    <p>
                      <Credits />
                    </p>
                  </div>
                </article>
                <article className="lab">
                  <div>
                    <small>
                      03 &nbsp; / &nbsp; Independent software project
                    </small>
                    <h3>Product Analytics &amp; Experimentation Lab</h3>
                    <p>
                      Did a product change improve activation? I built a lab
                      with synthetic SaaS events to trace the answer from
                      duplicate records through to an A/B test.
                    </p>
                    <a href={analyticsLab.href}>
                      Explore the lab on GitHub{' '}
                      <IconArrowUpRight className="arrow" />
                    </a>
                  </div>
                  <figure>
                    <a href={analyticsLab.image}>
                      <img
                        src={analyticsLab.image}
                        width="1600"
                        height="820"
                        alt="Weekly signups by acquisition channel from my synthetic SaaS dashboard"
                      />
                    </a>
                    <figcaption>
                      Weekly signups by channel · Synthetic SaaS data
                    </figcaption>
                  </figure>
                </article>
              </section>
              <section id="publications">
                <h2>Writing &amp; resources</h2>
                <div className="notes">
                  <div>
                    <small>LinkedIn newsletter</small>
                    <h3>Data, Made Simple</h3>
                    <p>
                      I write about the decisions behind the numbers, from what
                      early customers can teach you to when you should question
                      an AI answer.
                    </p>
                    <a href={newsletter.href}>
                      Subscribe on LinkedIn{' '}
                      <IconArrowUpRight className="arrow" />
                    </a>
                    <br />
                    <a className="reading" href="#writing">
                      Writing &amp; press →
                    </a>
                  </div>
                  <Resources />
                </div>
              </section>
              <section id="about">
                <h2>About me</h2>
                <div className="notes">
                  <div id="experience">
                    <small>Career</small>
                    <p>I’m a Forward Deployed Product Manager at Conscia.</p>
                    <p>
                      My work has taken me from business intelligence and data
                      engineering to software delivery and AI evaluation, with
                      experience at PwC, ESGTree, Granted and Cohere.
                    </p>
                    <p>
                      Alongside that work, I’ve grown Data Fellows into a
                      global, community-led technology initiative connecting
                      1,600+ professionals across 33+ countries. I also worked
                      on <a href="#inscend">Inscend</a>, a Shopify-connected
                      commerce product initiative that concluded in November
                      2026, contributing to product discovery, engineering
                      coordination and merchant pilots.
                    </p>
                    <a href="#career">
                      Career history <IconArrow className="arrow" />
                    </a>
                    &emsp;
                    <a href="#recommendations">
                      Recommendations <IconArrow className="arrow" />
                    </a>
                  </div>
                  <img
                    className="outside-photo"
                    src="/images/headshot3.jpg"
                    width="1333"
                    height="2000"
                    alt="Tobi Oladimeji"
                  />
                  <div>
                    <small>Outside work</small>
                    <p>
                      I co-host{' '}
                      <a href="https://luma.com/buildersundayswaterloo">
                        Builder Sundays Waterloo{' '}
                        <IconArrowUpRight className="arrow" />
                      </a>
                      , a free meetup where people bring their own projects and
                      spend an afternoon building together.
                    </p>
                    <p>
                      I also play saxophone and enjoy mentoring people early in
                      their data and technology careers.
                    </p>
                  </div>
                </div>
              </section>
            </>
          )}
        </main>
        <Contact />
        <footer>
          <span>Data → context → decision → action.</span>
          <a href="#resources">Resources</a>
          <a href={'mailto:' + profile.email}>
            {profile.email} <IconArrowUpRight className="arrow" />
          </a>

          <a href={profile.x}>
            X <IconArrowUpRight className="arrow" />
          </a>
          <button className="search" onClick={() => setOpen(true)}>
            Search
          </button>
          <a
            href="#top"
            onClick={(e) => {
              if (page) {
                e.preventDefault();
                document.getElementById('top')?.scrollIntoView();
              }
            }}
          >
            Back to top ↑
          </a>
        </footer>
      </div>
      <CommandPalette
        open={open}
        onClose={() => setOpen(false)}
        commands={commands}
      />
    </div>
  );
}

function Intro() {
  const artifact = new URLSearchParams(location.search).get('view') !== 'photo';
  return (
    <header id="home" className={artifact ? 'artifact' : ''}>
      <div>
        <small>
          <svg
            width="15"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Waterloo, Ontario
        </small>
        <h1>
          Data. AI.
          <br />
          <em>Product.</em>
        </h1>
        <p>
          I’m Tobi Oladimeji, a technical product professional. I work with
          customers and engineers to turn questions into data tools, AI
          experiments and software.
        </p>
        <a className="cta" href="#work">
          See my work{' '}
          <svg
            width="18"
            height="18"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M10 2V17M3 10l7 7 7-7" />
          </svg>
        </a>
      </div>
      {artifact ? (
        <OntarioMap />
      ) : (
        <figure>
          <img src="/images/headshot3.jpg" alt="Tobi Oladimeji" />
        </figure>
      )}
    </header>
  );
}

export default App;
