import { IconArrowUpRight } from './Icons';
import { useState } from 'react';
import map from '../data/ontario.json';
import './OntarioMap.css';

const total = map.series.reduce((count, item) => count + item.count, 0);
const cities = [
  ['Thunder Bay', 229, 286, -14, 29],
  ['Ottawa', 514, 364, 10, -16],
  ['Toronto', 442, 423, 17, 12],
  ['Timmins', 390, 281, 12, -6],
] as const;

export default function OntarioMap() {
  const [status, setStatus] = useState('');
  const selection = map.series.find((item) => item.status === status);
  return (
    <figure
      className="atlas"
      aria-label="Ontario infrastructure projects, November 2026"
    >
      <svg className="geography" viewBox="0 0 640 536" aria-hidden="true">
        <defs>
          <pattern patternUnits="userSpaceOnUse" id="dots" width="4" height="4">
            <circle r=".65" cx="2" cy="2" fill="var(--coast)" />
          </pattern>
        </defs>
        <rect x="-160" y="-120" width="1020" height="760" fill="var(--lake)" />
        <path
          d={map.land}
          fill="var(--neighbor)"
          fillRule="evenodd"
          stroke="var(--boundary)"
          strokeWidth=".8"
        />
        <path
          id="province"
          d={map.ontario}
          fill="var(--land)"
          stroke="var(--coast)"
          strokeWidth="1"
          fillRule="evenodd"
        />
        <path
          d={map.ontario}
          fill="url(#dots)"
          opacity=".52"
          fillRule="evenodd"
        />
        <path
          d={map.water}
          fill="var(--lake)"
          stroke="var(--boundary)"
          strokeWidth=".45"
          fillRule="evenodd"
        />
        <path
          d={map.grid}
          fill="none"
          stroke="var(--coast)"
          opacity=".4"
          strokeWidth=".65"
        />
        <g className="map-names">
          <text x="239" y="160" textAnchor="middle" className="province-label">
            Ontario
          </text>
          <text x="502" y="233">
            Québec
          </text>

          <text x="384" y="78" className="water-name">
            Hudson Bay
          </text>
          <text x="226" y="344" className="water-name">
            Lake Superior
          </text>
        </g>
        {map.series.map(({ points, status: layer }, i) => (
          <path
            key={layer}
            d={points}
            strokeLinecap="round"
            fill="none"
            stroke={
              ['var(--complete)', 'var(--building)', 'var(--planning)'][i]
            }
            strokeWidth={status ? 6 : 5}
            opacity={!status || layer === status ? 0.82 : 0.045}
          />
        ))}
        <g className="cities">
          {cities.map(([name, x, y, offsetX, offsetY]) => (
            <text key={name} x={x + offsetX} y={y + offsetY}>
              {name}
            </text>
          ))}
        </g>
        <g transform="translate(598,46)" fill="var(--text)">
          <text textAnchor="middle" y="-7" fontSize="11" fontWeight="700">
            N
          </text>
          <path d="M0 0L-7 23L0 18L7 23Z" fill="none" stroke="currentColor" />
          <path d="M0 0L-7 23L0 18Z" />
        </g>
      </svg>
      <div className="map-readout">
        <a href="#ontario">
          Ontario infrastructure <IconArrowUpRight className="arrow" />
        </a>
        <div aria-live="polite">
          <strong>{(selection?.count ?? total).toLocaleString('en-CA')}</strong>{' '}
          mapped projects
        </div>
        <div
          className="layers"
          role="group"
          aria-label="Filter mapped projects by status"
        >
          {['', ...map.series.map((item) => item.status)].map((layer, i) => (
            <button
              type="button"
              key={layer}
              aria-pressed={layer === status}
              onClick={() => setStatus(layer)}
            >
              {i > 0 && <i />}
              {layer || 'All'}
            </button>
          ))}
        </div>
      </div>
      <a
        className="attribution"
        href="#ontario"
        title="Data source and map methodology"
      >
        Ontario Builds · Nov 2026
      </a>
    </figure>
  );
}
