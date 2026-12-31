import { NewTab } from '../components/NewTab.jsx';
import { drivers } from '../data/drivers.js';
import { site } from '../data/site.js';

export function Race() {
  return (
    <>
      <section className="stage" id="stage">
        <canvas
          id="c"
          role="img"
          aria-label="A floodlit race circuit at night. The track spells ABDUL in block capitals, with flyovers where it crosses itself."
        ></canvas>
        <div className="lights" id="lights" aria-hidden="true">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </div>
        <div id="tags" aria-hidden="true" hidden></div>
        <div className="hello">
          <h1>That's my name. You can race on it.</h1>
          <p>
            I'm Abdul, a software engineer who likes Formula 1, soccer, cricket and hiking. So I built my
            portfolio out of them. Call the podium, or take the wheel.
          </p>
          <p>
            Short on time? <NewTab href={site.resume}>Read my resume</NewTab> for the quick version.
          </p>
          <button id="pause" type="button" hidden>
            Pause the cars
          </button>
        </div>
        <div className="hud" id="hud" hidden>
          <div id="pads" hidden>
            <button type="button" data-steer="left" aria-label="Steer left">
              ◀
            </button>
            <button type="button" data-steer="right" aria-label="Steer right">
              ▶
            </button>
            <button type="button" data-steer="brake">
              Brake
            </button>
            <p>Or use the arrow keys: left, right, and down to brake.</p>
          </div>
          <div className="views">
            <div id="cams" role="group" aria-label="Camera"></div>
            <button type="button" id="hold">
              Pause
            </button>
          </div>
        </div>
        <div className="board" id="board">
          <h2 id="bt">Who's on the podium?</h2>
          <p id="bp" aria-live="polite">
            Pick first, second and third. The drivers are made up.
          </p>
          <div id="setup">
            <div id="style" role="group" aria-label="How to race">
              <button type="button" data-style="watch" aria-pressed="true">
                Watch
              </button>
              <button type="button" data-style="drive" aria-pressed="false">
                Drive
              </button>
            </div>
            <div className="lapset" role="group" aria-label="Race length">
              <button type="button" id="fewer" aria-label="One lap fewer" disabled>
                −
              </button>
              <span id="laps" aria-live="polite">
                1 lap
              </span>
              <button type="button" id="more" aria-label="One more lap">
                +
              </button>
            </div>
          </div>
          <ul id="drivers">
            {drivers.map(([name, color], index) => (
              <li key={name}>
                <button className="d" style={{ '--c': color }} data-i={index} aria-pressed="false">
                  <i></i>
                  {name}
                </button>
              </li>
            ))}
          </ul>
          <ol id="tower" hidden></ol>
          <button className="go" id="go" disabled>
            Pick 3 more
          </button>
          <a id="toscore" href="#scoring" hidden>
            See how your points are worked out
          </a>
        </div>
      </section>
    </>
  );
}
