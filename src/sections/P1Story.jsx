export function P1Story() {
  return (
    <>
      <section className="band under" id="work">
        <div className="in">
          <h2>You just played a tiny P1 Predictions.</h2>
          <div className="cols">
            <div>
              <p>
                The real one runs on real race weekends. Fans of the P1 with Matt &amp; Tommy podcast call
                pole, the podium, a good surprise and a big flop before first practice starts.
              </p>
              <p>
                After the race I enter the results. A scoring job awards the points and updates the race and
                season leaderboards.
              </p>
              <p>I designed and built it alone, with Next.js, TypeScript and Supabase.</p>
              <p>
                <a href="https://www.p1withmattandtommyfanpredictions.com">Play P1 Predictions</a>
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
                alt="P1 Predictions explains its rules: make your picks, submit before first practice, then score points."
              />
              <figcaption>A fan project, not affiliated with Formula 1 or the podcast.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section className="band twice">
        <div className="in pad">
          <div>
            <h3>Score it twice. Nothing breaks.</h3>
            <p>
              Results get corrected, so scoring has to be safe to run again. Each player has one score per
              race. A second run replaces it instead of adding to it.
            </p>
            <button className="go" id="again">
              Run scoring again
            </button>
          </div>
          <div>
            <div className="total" id="total">
              3
            </div>
            <p id="runs" aria-live="polite">
              Example points after 1 scoring run
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
