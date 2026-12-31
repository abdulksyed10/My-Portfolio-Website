import { trail } from '../data/portfolio.js';

export function Trail() {
  return (
    <>
      <section className="hike" id="trail">
        <svg id="hike" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop id="sk1" offset="0" />
              <stop id="sk2" offset=".8" />
            </linearGradient>
          </defs>
          <rect x="-2000" width="6000" height="760" fill="url(#sky)" />
          <circle id="sun" cx="880" cy="170" r="74" fill="#fff3d6" />
          <g id="far"></g>
          <g id="mid"></g>
          <g id="near"></g>
          <g id="hiker">
            <g id="leg1">
              <path
                d="M0-34V-2h10"
                fill="none"
                stroke="#17102b"
                strokeWidth="10"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </g>
            <g id="leg2">
              <path
                d="M0-34V-2h10"
                fill="none"
                stroke="#2b1c4d"
                strokeWidth="10"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </g>
            <rect x="-29" y="-78" width="21" height="40" rx="7" fill="#ffd23f" />
            <rect x="-31" y="-84" width="25" height="9" rx="4.500" fill="#5fe0d0" />
            <rect x="-11" y="-80" width="23" height="48" rx="10" fill="#ff5a36" />
            <path d="M4-68 22-52" stroke="#d63f1e" strokeWidth="8" strokeLinecap="round" />
            <path d="M23-62 31-1" stroke="#fff3ea" strokeWidth="3.500" strokeLinecap="round" />
            <circle cx="3" cy="-94" r="13" fill="#a86c48" />
            <path d="M-13-97c2-20 30-20 32 0l9 3H-13Z" fill="#17102b" />
          </g>
        </svg>
        <div className="txt">
          <h2>The trail so far</h2>
          <div className="post" id="post" role="group" aria-label="This stop" aria-live="polite">
            <p id="when"></p>
            <h3 id="stop"></h3>
            <p id="what"></p>
            <ul id="details"></ul>
          </div>
        </div>
        <noscript>
          <ol className="stops-plain">
            {trail.map((stop) => (
              <li key={stop.when}>
                <strong>
                  {stop.when}. {stop.title}.
                </strong>{' '}
                {[stop.text, ...(stop.more || [])].join(' ')}
              </li>
            ))}
          </ol>
        </noscript>
        <div className="walk">
          <button id="back">Back</button>
          <ol id="stops" aria-label="Stops on the trail"></ol>
          <button id="fwd">Walk on</button>
        </div>
      </section>
    </>
  );
}
