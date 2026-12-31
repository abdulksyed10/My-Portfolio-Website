import { NewTab } from '../components/NewTab.jsx';

export function P1Story() {
  return (
    <>
      <section className="band under" id="work">
        <div className="in">
          <h2>The real one runs every race week.</h2>
          <div className="cols">
            <div>
              <p>
                P1 Predictions follows the real Formula 1 season. Each race week, fans of the P1 with Matt
                &amp; Tommy podcast predict pole, the podium, a good surprise and a big flop. Predictions
                close before first practice.
              </p>
              <p>
                Once the race is over, I enter the results and score everyone. The race and season
                leaderboards update from there.
              </p>
              <p>I designed and built it alone, with Next.js, TypeScript and Supabase.</p>
              <p>
                <NewTab href="https://www.p1withmattandtommyfanpredictions.com">Visit P1 Predictions</NewTab>
              </p>
            </div>
            <figure>
              <img
                src="/images/p1-how-it-works-1440.webp"
                srcSet="/images/p1-how-it-works-720.webp 720w, /images/p1-how-it-works-1440.webp 1440w"
                sizes="(max-width: 820px) 92vw, 680px"
                loading="lazy"
                width="1440"
                height="900"
                alt="P1 Predictions explains how it works: predict, submit before first practice, then score points."
              />
              <figcaption>A fan project, not affiliated with Formula 1 or the podcast.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="band twice" id="scoring">
        <div className="in pad">
          <div>
            <h3>Score a race twice. The points stay right.</h3>
            <p>
              Race results sometimes get corrected, so I need to score the same race again safely. Each run
              replaces the last one instead of adding to it.
            </p>
            <p>
              Try it on the race at the top of this page. An exact place earns 3 points, and a podium driver
              in the wrong place earns 1.
            </p>
            <button className="go" id="again">
              Run the scoring again
            </button>
            <p id="runs" aria-live="polite">
              Scored once: 4 points.
            </p>
          </div>
          <div id="ledger">
            <p id="from">Example race, until you call one</p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Place</th>
                  <th scope="col">You said</th>
                  <th scope="col">Finished</th>
                  <th scope="col">Points</th>
                </tr>
              </thead>
              <tbody id="calls">
                {[
                  ['Marlow', 'Marlow', 3],
                  ['Reyes', 'Tanaka', 1],
                  ['Okafor', 'Reyes', 0],
                ].map(([said, finished, won], index) => (
                  <tr key={said}>
                    <th scope="row">P{index + 1}</th>
                    <td>{said}</td>
                    <td>{finished}</td>
                    <td className="won" data-won={won}>
                      +{won}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <dl>
              <div>
                <dt>My scoring</dt>
                <dd id="total">4</dd>
              </div>
              <div>
                <dt>If runs added up</dt>
                <dd id="added">4</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
