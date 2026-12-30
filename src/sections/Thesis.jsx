export function Thesis() {
  return (
    <>
      <section className="hunt" id="thesis">
        <div className="in">
          <h2>Now the software part. Find eight faults.</h2>
          <p className="lead">
            For my master's thesis I checked 780 web pages for problems people don't see. This made-up shop
            has the kinds I kept finding. Click whatever you think would trip up someone using a screen
            reader, or someone who can't see faint text.
          </p>
          <div className="play">
            <div className="shop" id="shop"></div>
            <div className="side">
              <p className="score">
                <span id="n">0</span> of 8<small>faults found</small>
              </p>
              <p id="say" aria-live="polite">
                Start anywhere. Some things in the shop are fine.
              </p>
              <ol id="hear" aria-label="What a screen reader says"></ol>
              <div className="srow">
                <button className="btn" id="speak">
                  Hear it
                </button>
                <button className="btn" id="fix">
                  Fix them all
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="wall">
        <div className="in">
          <h2>AI builders left about nine times the violations.</h2>
          <div className="tiles">
            <figure>
              <div className="grid" id="g1" aria-hidden="true"></div>
              <strong>13.51</strong>
              <figcaption>violations per 100 page elements on sites from AI builders</figcaption>
            </figure>
            <figure>
              <div className="grid" id="g2" aria-hidden="true"></div>
              <strong>1.51</strong>
              <figcaption>on sites from Wix and Squarespace</figcaption>
            </figure>
          </div>
          <p className="note">
            These are medians from 150 public websites I tested, 25 from each of six builders. Automated tools
            catch only some problems, and I didn't test with people who use assistive technology.
          </p>
        </div>
      </section>
    </>
  );
}
