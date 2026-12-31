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
              <div id="say" aria-live="polite">
                <p>Start anywhere. Everything in the shop can be clicked, and some of it is fine.</p>
              </div>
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
          <div className="find">
            <div>
              <h2>AI builders left about nine times the violations.</h2>
              <p>
                A violation is one accessibility rule broken in one place, like a button with no name. I
                counted them for every 100 elements on a page, so long and short pages compare fairly.
              </p>
              <p>
                A typical site from Lovable, Base44, Framer or Manus AI had 13 or 14. A typical Wix or
                Squarespace site had one or two.
              </p>
              <p>
                On the AI-built sites, 89% came down to three habits: missing text alternatives, missing
                structure and low contrast. All three are in the shop above.
              </p>
            </div>
            <div className="tiles">
              <figure>
                <div className="grid" id="g1" aria-hidden="true"></div>
                <strong>13.51</strong>
                <figcaption>violations per 100 elements, AI builders</figcaption>
              </figure>
              <figure>
                <div className="grid" id="g2" aria-hidden="true"></div>
                <strong>1.51</strong>
                <figcaption>violations per 100 elements, Wix and Squarespace</figcaption>
              </figure>
            </div>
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
