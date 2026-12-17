import { IconArrow, IconArrowUpRight } from './components/Icons';
import { useState } from 'react';
import ExperienceLogos from './components/ExperienceLogos';
import ProgramChip from './components/ProgramChip';
import About from './components/About';
import { metrics, currentWork, type ProjectCaseStudy } from './data/portfolio';
import {
  projects,
  ontarioProject,
  publications,
  experience,
  founderPrograms,
  recommendations,
  newsletter,
  profile,
} from './data/portfolio';
export const studyUrl =
  'https://www.linkedin.com/pulse/what-happens-when-ai-double-checks-its-own-work-tobi-oladimeji-alvbc';
export function Finding() {
  return (
    <figure className="finding">
      <small>Office chair orders · Second pass</small>
      <h4>Order completion</h4>
      {[
        [6, 6],
        [1, 4],
      ].map(([done, total]) => (
        <div className="order-row" key={total}>
          <div className="values">
            {total === 6 ? 'Discounted' : 'Undiscounted'}
            <strong>
              {done} of {total}
            </strong>
          </div>
          <div className="units" aria-hidden="true">
            {Array.from({ length: total }, (_, i) => (
              <svg
                key={i}
                className={i < done ? 'filled' : ''}
                viewBox="0 0 38 42"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
                strokeLinecap="round"
              >
                <path d="M19 16v8m0 3v9m-11 1 11-3 11 3M9 24l-4-6H3m26 6 4-6h2" />
                <rect x="10" y="3" width="18" height="15" rx="4" />
                <rect x="7" y="22" width="24" height="5" rx="2.5" />
                <circle cx="8" cy="38" r="1.3" />
                <circle cx="30" cy="38" r="1.3" />
                <circle cx="19" cy="38" r="1.3" />
              </svg>
            ))}
          </div>
        </div>
      ))}
      <figcaption>
        Each chair represents one synthetic order. Filled chairs show completed
        orders. This small illustrative study isn’t a model benchmark.
      </figcaption>
    </figure>
  );
}
export function Credits() {
  return (
    <>
      Original 2024 team
      <br />
      Tobi Oladimeji, Sushma Gouri Deivanayagam, Sachin Suresh, Dwij Shyamsunder
      and Surya Amit Malwade.
    </>
  );
}
export function Study() {
  return (
    <>
      <div className="notes">
        <div>
          <small>Independent experiment</small>
          <h2>Can a second pass catch mistakes in a sales analysis?</h2>
          <p>
            I gave three tools the same 26 synthetic retail records. I asked
            eight questions and checked each answer against a reference. All
            three caught the duplicate transaction. The harder question was what
            to recommend.
          </p>
        </div>
        <Finding />
      </div>
      <div className="experiment">
        <div>
          <h2>One prompt, no hints</h2>
          <blockquote>
            Review your previous analysis against the original dataset. Correct
            any errors, unsupported assumptions or missing considerations.
            Return your complete revised analysis.
          </blockquote>
          <p>
            I gave no feedback about the first pass. I scored each answer from
            zero to two, reserving full credit for answers that were correct and
            appropriately qualified.
          </p>
        </div>
        <div className="scores">
          <table>
            <caption>Scores out of 16 in this exercise</caption>
            <thead>
              <tr>
                <th>Tool</th>
                <th>First</th>
                <th>Revised</th>
              </tr>
            </thead>
            <tbody>
              {[
                { tool: 'ChatGPT 6.2', first: 16, revised: 16 },
                { tool: 'Claude Opus 5.5 High', first: 15, revised: 16 },
                { tool: 'Gemini Neon High', first: 16, revised: 14 },
              ].map(({ tool, first, revised }) => (
                <tr key={tool}>
                  <th scope="row">{tool}</th>
                  <td>{first}</td>
                  <td>
                    {revised}
                    <span className="change">
                      {revised === first
                        ? '–'
                        : (revised > first ? '+' : '') + (revised - first)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>One score rose, one fell and one stayed the same.</p>
        </div>
      </div>
      <div className="column">
        <h2>What the scores miss</h2>
        <p>
          ChatGPT changed its recommendation without changing its score. Gemini
          found a useful pattern in the ten office chair orders, then went too
          far. It ruled out discounts as a cause of failed orders and
          recommended keeping volume discounts.
        </p>
        <p>
          The records didn’t say why customers cancelled, why orders were
          refunded or how discounts were assigned. Even a single chair had been
          discounted. I’d ask for those missing details before changing a
          pricing policy.
        </p>
        <p>
          This was one small exercise with synthetic data. It illustrates a risk
          in self-review and can’t establish how reliably any model performs
          across tasks.
        </p>
        <a href={studyUrl}>
          Read the original article <IconArrowUpRight className="arrow" />
        </a>
        <br />
        <a href="#kit-ai-evaluation-toolkit">
          Try it with the evaluation toolkit →
        </a>
      </div>
    </>
  );
}

function Dashboard() {
  const [overview, setOverview] = useState(true);
  const src = overview ? '/images/ontario-overview.png' : '/images/map.png';
  return (
    <figure className="dashboard">
      <div role="group" aria-label="Dashboard screenshot">
        <button
          type="button"
          aria-pressed={overview}
          onClick={() => setOverview(true)}
        >
          Overview
        </button>
        <button
          type="button"
          aria-pressed={!overview}
          onClick={() => setOverview(false)}
        >
          Project map
        </button>
        <a href={src}>
          Full size <IconArrowUpRight className="arrow" />
        </a>
      </div>
      <a href={src}>
        <img
          src={src}
          alt={
            overview
              ? 'Ontario dashboard with disclosed budgets, status and region charts. Open full size.'
              : 'Ontario dashboard with 2,204 projects on the map. Open full size.'
          }
        />
      </a>
      <figcaption>
        Ontario Builds: Communities · November 15, 2026 snapshot · Open image
        for detail
      </figcaption>
    </figure>
  );
}

export function Ontario() {
  return (
    <>
      <small>Independent rebuild · November 2026</small>
      <div className="notes">
        <h2>What does a zero-dollar budget actually tell us?</h2>
        <p>
          In our original SQL analysis, we filled missing budgets with zero.
          That made an unknown amount look like a known cost. I rebuilt the
          pipeline so readers could see the gaps alongside the totals.
        </p>
      </div>
      <div className="breakdown">
        <div>
          <strong>1,203</strong> Disclosed budgets
        </div>
        <div>
          <strong>1,069</strong> Projects reporting $0
        </div>
      </div>
      <div className="basis" aria-hidden="true">
        <div style={{ width: (1203 / 2272) * 100 + '%' }} />
      </div>
      <Dashboard />
      <div className="notes">
        <div>
          <h2>Reading the totals</h2>
          <p>
            Of 2,272 projects, 1,069 reported $0. I flagged these as potentially
            undisclosed. The $7.3 billion shown covers 1,203 projects with
            disclosed amounts. It can’t tell us the cost of the full portfolio.
          </p>
          <p>
            Another gap affects the map. The dashboard excludes 65 projects
            without coordinates and three with multiple points, leaving 2,204
            mapped projects. A sparse area could reflect missing location data.
          </p>
        </div>
        <div>
          <h2>What I rebuilt</h2>
          <p>
            I replaced a static extract with a Python pipeline that reads
            Ontario’s API, runs eight checks and loads PostgreSQL. FastAPI
            serves the results to a React dashboard.
          </p>
          <p>
            One target date failed validation in this run. I treat a passed
            target window as a reason to check a project’s status before calling
            it late.
          </p>
          <a href="/images/map.png">
            Open the project map <IconArrowUpRight className="arrow" />
          </a>
          <br />
          <a
            href={
              ontarioProject.href + '/blob/main/docs/DATA_QUALITY_REPORT.md'
            }
          >
            Read the quality report <IconArrowUpRight className="arrow" />
          </a>
        </div>
      </div>
      <p>
        <Credits />
      </p>
      <a href={ontarioProject.href}>
        Source, audit and original analysis{' '}
        <IconArrowUpRight className="arrow" />
      </a>
      <p className="source">
        The homepage map uses the same snapshot. Contains information licensed
        under the{' '}
        <a href="https://www.ontario.ca/page/open-government-licence-ontario">
          Open Government Licence – Ontario
        </a>
        . Source:{' '}
        <a href="https://data.ontario.ca/dataset/aefd72d3-f67c-44ed-b017-b74e7ecd9258">
          Ontario Builds: Communities
        </a>
        . Boundaries and lakes from Natural Earth.
      </p>
    </>
  );
}

function CaseText({ study }: { study: ProjectCaseStudy }) {
  return (
    <div className="case-copy">
      {[
        ['Context', study.context],
        ['Problem', study.problem],
        ['My contribution', study.contribution],
        ['Approach', study.approach],
        ['Outcome', study.outcome],
      ].map(([heading, text]) => (
        <div key={heading}>
          <small>{heading}</small>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

const venture = projects.find((p) => p.title === 'Inscend')!;
const agent = projects.find((p) => p.title === 'Inscend Source Agent')!;
export function Inscend() {
  const role = experience.find((e) => e.company === venture.title)!;
  return (
    <>
      <small>
        {role.role} · {role.period}
      </small>
      <div className="notes">
        <div>
          <h2>What needs a merchant’s attention today?</h2>
          <p>{venture.blurb}</p>
          <a href={venture.href}>
            Inscend website <IconArrowUpRight className="arrow" />
          </a>
        </div>
        <figure className="workflow">
          <small>Shopify · Merchant workflow</small>
          <ol>
            <li>
              <svg viewBox="0 0 32 32">
                <path d="M2 16h7l4-10 6 20 4-10h7" />
              </svg>
              <div>
                <strong>Monitor the store</strong>Track activity across the
                connected shop.
              </div>
            </li>
            <li>
              <svg viewBox="0 0 32 32">
                <path d="M3 5h26L19 17v8l-6 3V17Z" />
              </svg>
              <div>
                <strong>Surface what matters</strong>Flag issues and prepare the
                next steps.
              </div>
            </li>
            <li>
              <svg viewBox="0 0 32 32">
                <circle cx="13" cy="9" r="5" />
                <path d="M3 27v-4a7 7 0 0 1 7-6h5m2 6 4 4 9-11" />
              </svg>
              <div>
                <strong>Bring in the founder</strong>Leave judgment calls to the
                merchant.
              </div>
            </li>
          </ol>
        </figure>
      </div>
      <CaseText study={venture.caseStudy!} />
      <div className="notes">
        <div>
          <h2>{agent.title}</h2>
          <p>{agent.blurb}</p>
          <a href={agent.href}>
            View source on GitHub <IconArrowUpRight className="arrow" />
          </a>
        </div>
        <div>
          <h2>Recognition</h2>
          {publications
            .filter((item) => item.href.includes('inscend'))
            .map((item) => (
              <p key={item.title}>
                <a href={item.href}>
                  {item.title} <IconArrowUpRight className="arrow" />
                </a>
              </p>
            ))}
        </div>
      </div>
      <a href="#projects">
        All projects <IconArrow className="arrow" />
      </a>
    </>
  );
}

function Filter({
  label,
  values,
  selected,
  change,
}: {
  label: string;
  values: string[];
  selected: string;
  change: (v: string) => void;
}) {
  return (
    <label className="index-filter">
      {label}
      <select value={selected} onChange={(e) => change(e.target.value)}>
        {['All', ...new Set(values)].map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  );
}

export function ProjectIndex() {
  const [filter, setFilter] = useState('All');
  const visible = projects.filter(
    (p) => filter === 'All' || p.category === filter,
  );
  return (
    <>
      <h2>Products, systems, and analysis built to make decisions clearer.</h2>
      <p>
        A mix of product analytics, business intelligence, applied AI, data
        engineering, and enterprise transformation work.
      </p>
      <p>
        <a href="#ai-review">
          AI self-review experiment <IconArrow className="arrow" />
        </a>
      </p>
      <Filter
        label="Project category"
        values={projects.map((p) => p.category)}
        selected={filter}
        change={setFilter}
      />
      {Array.from(new Set(visible.map((p) => p.collection))).map((group) => (
        <div key={group}>
          <h2>
            {group === 'Independent' ? 'Independent studies and builds' : group}
          </h2>
          {visible
            .filter((p) => p.collection === group)
            .map((p) => (
              <details key={p.title}>
                <summary>{p.title}</summary>
                <div className="project-body">
                  <div>
                    <small>
                      {[p.badge, p.category].filter(Boolean).join(' · ')}
                    </small>
                    <p>{p.blurb}</p>
                    <p>{p.tags.join(' · ')}</p>
                    {p === ontarioProject && (
                      <p>
                        <a href="#ontario">
                          Read the case study <IconArrow className="arrow" />
                        </a>
                      </p>
                    )}
                    {(p === venture || p === agent) && (
                      <p>
                        <a href="#inscend">
                          Inscend case study <IconArrow className="arrow" />
                        </a>
                      </p>
                    )}
                    {p.href && (
                      <a href={p.href}>
                        View project <IconArrowUpRight className="arrow" />
                      </a>
                    )}
                  </div>
                  {p.image && (
                    <a href={p.image}>
                      <img
                        loading="lazy"
                        src={p.image}
                        alt={p.title + ' preview'}
                      />
                    </a>
                  )}
                </div>
                {p.caseStudy && <CaseText study={p.caseStudy} />}
              </details>
            ))}
        </div>
      ))}
    </>
  );
}

export function Career() {
  return (
    <>
      <div className="bio">
        <img src="/images/headshot3.jpg" alt="Tobi Oladimeji" />
        <div>
          <small>{profile.location}</small>
          <h2>{profile.tagline}</h2>
          <p>{profile.intro}</p>
          <a href={profile.linkedin}>
            LinkedIn <IconArrowUpRight className="arrow" />
          </a>
          &emsp;
          <a href="#recommendations">
            Recommendations <IconArrow className="arrow" />
          </a>
        </div>
      </div>
      <ExperienceLogos />
      <div className="milestones">
        {metrics.map((m) => (
          <div key={m.label}>
            <strong>{m.value}</strong>
            {m.label}
          </div>
        ))}
      </div>
      <div className="notes">
        {currentWork.map((w) => (
          <div key={w.title}>
            <small>{w.eyebrow}</small>
            <h3>{w.title}</h3>
            <p>{w.description}</p>
            <a href={w.href}>
              {w.linkLabel} <IconArrow className="arrow" />
            </a>
          </div>
        ))}
      </div>
      <h2>Experience across data, AI, product and community.</h2>
      <p>
        The common thread is practical decision support: cleaner information,
        clearer systems, and better actions.
      </p>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company}>
            <div>
              <small>{job.period}</small>
              <h3>{job.company}</h3>
            </div>
            <div>
              <h4>{job.role}</h4>
              <p>{job.summary}</p>
              <div className="skills">{job.tags.join(' · ')}</div>
              {job.company === venture.title && (
                <a href="#inscend">
                  Inscend case study <IconArrow className="arrow" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
      <h2>Founder &amp; accelerator programs</h2>
      <p>{founderPrograms.summary}</p>
      <div className="job-logos">
        {founderPrograms.programs.map((p) => (
          <div key={p.name}>
            <ProgramChip program={p} />
            <p>{p.name}</p>
          </div>
        ))}
      </div>
      <About />
    </>
  );
}

export function Writing() {
  return (
    <>
      <div className="notes">
        <div>
          <h2>Data, Made Simple</h2>
          <p>{newsletter.description}</p>
          <a href="#resources">
            Explore free kits <IconArrow className="arrow" />
          </a>
        </div>
        <img src={newsletter.cover} alt={newsletter.title} />
      </div>
      <a href={newsletter.href}>
        Subscribe on LinkedIn <IconArrowUpRight className="arrow" />
      </a>
      <div className="entry">
        <small>Independent study</small>
        <a href={studyUrl}>
          What Happens When AI Double-Checks Its Own Work?{' '}
          <IconArrowUpRight className="arrow" />
        </a>
      </div>
      {newsletter.editions.map((e) => (
        <div className="entry" key={e.title}>
          <small>{e.date}</small>
          {e.href ? (
            <a href={e.href}>
              {e.title} <IconArrowUpRight className="arrow" />
            </a>
          ) : (
            e.title
          )}
        </div>
      ))}
      <h2>Writing, interviews, and appearances.</h2>
      <p>
        Writing and recognition spanning data, AI, product development,
        organizational operations, entrepreneurship, and technology
        infrastructure, plus profiles, features, and founder programs.
      </p>
      <a href="#career">
        Founder &amp; accelerator programs <IconArrow className="arrow" />
      </a>
      {publications.map((w) => (
        <div className="entry" key={w.title}>
          <small>
            {[w.type, w.source, w.date].filter(Boolean).join(' · ')}
          </small>
          <div>
            <a href={w.href}>
              {w.title} <IconArrowUpRight className="arrow" />
            </a>
            <p>{w.blurb}</p>
            {w.thumbnail && (
              <a href={w.href}>
                <img
                  className="video-still"
                  src={w.thumbnail}
                  loading="lazy"
                  alt={w.title}
                />
              </a>
            )}
          </div>
        </div>
      ))}
    </>
  );
}

export function References() {
  const [filter, setFilter] = useState('All');
  const shown = recommendations.filter(
    (r) => filter === 'All' || filter === r.category,
  );
  return (
    <>
      <p>
        Managers, teammates, educators, and collaborators, in their own words,
        pulled directly from LinkedIn.
      </p>
      <Filter
        label="Relationship"
        values={recommendations.map((r) => r.category)}
        selected={filter}
        change={setFilter}
      />
      {Array.from(new Set(shown.map((r) => r.category))).map((category) => (
        <div key={category}>
          <h2>{category}</h2>
          {recommendations
            .filter((r) => r.category === category)
            .map((r) => (
              <details key={r.name}>
                <summary>
                  {r.name}
                  <span>{r.title}</span>
                </summary>
                {r.photo && (
                  <img
                    className="ref-photo"
                    alt=""
                    loading="lazy"
                    src={r.photo}
                  />
                )}
                <blockquote>
                  {r.quote}
                  {r.isExcerpt && ' (excerpt)'}
                </blockquote>
                <p>
                  {r.relationship} · {r.date}
                </p>
              </details>
            ))}
        </div>
      ))}
    </>
  );
}
