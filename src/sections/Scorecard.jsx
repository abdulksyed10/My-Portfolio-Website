import { skills } from '../data/portfolio.js';

export function Scorecard() {
  return (
    <>
      <section className="world cricket" id="skills">
        <div className="in">
          <div className="oval">
            <div>
              <h2>Search the scorecard</h2>
              <p className="lead">
                Runs count the projects that used each skill. DNB means did not bat: I know it, but it isn't
                in a project here. Search for something I haven't used and see what happens.
              </p>
            </div>
            <svg id="ground" viewBox="0 0 700 260" aria-hidden="true">
              <ellipse cx="360" cy="222" rx="352" ry="34" fill="#4e9b47" />
              <path d="M70 212H640L672 234H30Z" fill="#e2b96b" />
              <path d="M560 210h54M92 210h44" stroke="#fff" strokeWidth="4" />
              <g fill="none" strokeLinecap="round">
                <g stroke="#fff" strokeWidth="22">
                  <path d="M96 124v44" />
                </g>
                <g stroke="#fff" strokeWidth="13">
                  <path d="M94 168l-18 40M98 168l24 38M98 118l34-28M94 120l-26 18" />
                </g>
              </g>
              <circle cx="98" cy="84" r="17" fill="#8d5a3b" />
              <path d="M80 82c0-26 36-26 36 0l16 3H80Z" fill="#a5161d" />
              <g id="cball">
                <circle cx="138" cy="88" r="9" fill="#a5161d" />
                <path d="M132 82q8 6 12 12" stroke="#fff" strokeWidth="2" fill="none" />
              </g>
              <g>
                <rect className="stump s1" x="640" y="140" width="7" height="72" rx="3" fill="#7a4a1f" />
                <rect className="stump s2" x="652" y="140" width="7" height="72" rx="3" fill="#7a4a1f" />
                <rect className="stump s3" x="664" y="140" width="7" height="72" rx="3" fill="#7a4a1f" />
                <rect className="bail b1" x="640" y="134" width="15" height="5" rx="2" fill="#241508" />
                <rect className="bail b2" x="656" y="134" width="15" height="5" rx="2" fill="#241508" />
              </g>
              <g fill="none" strokeLinecap="round">
                <path d="M588 118v48" stroke="#fff" strokeWidth="24" />
                <path d="M584 168l-14 40M592 168l12 40" stroke="#fff" strokeWidth="16" />
                <path d="M588 112l-20 24" stroke="#fff" strokeWidth="13" />
              </g>
              <circle cx="586" cy="80" r="17" fill="#c98a5f" />
              <path d="M568 80c0-28 38-28 38 0v6h-14v-6Z" fill="#0f2b22" />
              <path d="M568 84h-8" stroke="#0f2b22" strokeWidth="4" />
              <g id="bat">
                <path d="M572 118 562 146" stroke="#241508" strokeWidth="7" strokeLinecap="round" />
                <path d="m556 144 14 5-20 58-15-5Z" fill="#d99a4e" />
                <path d="m564 147 6 2-20 58-6-2Z" fill="#b87a32" />
              </g>
            </svg>
          </div>
          <div className="score2">
            <form className="top" id="find" role="search">
              <div id="big" aria-hidden="true"></div>
              <div>
                <label htmlFor="q">Skill or project</label>
                <input id="q" type="search" autoComplete="off" placeholder="Try Python, or P1" />
                <div className="chips" id="kinds" role="group" aria-label="Kind of skill"></div>
              </div>
            </form>
            <p id="called" aria-live="polite"></p>
            <div className="wrap" tabIndex="0" role="region" aria-label="Skills">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Skill</th>
                    <th scope="col">Used in</th>
                    <th scope="col" className="num" style={{ font: '600 16px Barlow' }}>
                      Runs
                    </th>
                  </tr>
                </thead>
                <tbody id="rows">
                  {skills.map((skill) => (
                    <tr key={skill.name}>
                      <th scope="row">{skill.name}</th>
                      <td>{skill.used.join(', ') || 'Not in a project here'}</td>
                      <td className="num">{skill.runs || 'DNB'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div id="none" hidden>
                <p>I haven't used that in a project here. Yet.</p>
                <button type="button" id="reset">
                  Next batter
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
