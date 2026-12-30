import { drivers } from '../data/drivers.js';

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
        <div className="hello">
          <h1>That's my name. You can race on it.</h1>
          <p>
            I'm Abdul, a software engineer who likes Formula 1, soccer, cricket and hiking. So I built my
            portfolio out of them. Call the podium to start.
          </p>
          <button id="pause" type="button" hidden>
            Pause the cars
          </button>
        </div>
        <div className="board" id="board">
          <h2 id="bt">Who's on the podium?</h2>
          <p id="bp" aria-live="polite">
            Pick first, second and third. The drivers are made up.
          </p>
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
        </div>
      </section>
    </>
  );
}
