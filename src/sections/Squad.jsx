import { projects } from '../data/portfolio.js';

export function Squad() {
  return (
    <>
      <section className="world soccer" id="projects">
        <div className="in">
          <h2>The squad: seven projects</h2>
          <p className="lead">Pass to a player to see the project. Change the formation to sort them.</p>
          <div className="chips" id="shapes" role="group" aria-label="Formation"></div>
          <div className="match">
            <div id="pitch">
              <svg id="grass" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>
              <div id="zones" aria-hidden="true"></div>
              <ul id="squad"></ul>
              <div id="ball" aria-hidden="true">
                <svg viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="19" fill="#fff" stroke="#17102b" strokeWidth="2" />
                  <path
                    d="m20 11 8 6-3 9H15l-3-9ZM20 11V2M28 17l9-3M25 26l6 8M15 26l-6 8M12 17l-9-3"
                    fill="#17102b"
                    stroke="#17102b"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
            <div id="card" aria-live="polite"></div>
          </div>
          <noscript>
            {projects.map((project) => (
              <div key={project.id} className="plain">
                <h3>{project.name}</h3>
                <p>{project.line}</p>
                <p>{project.tech.join(', ')}</p>
                {project.url && <a href={project.url}>Open {project.name}</a>}
              </div>
            ))}
          </noscript>
          <template id="shot-p1">
            <img
              src="/images/p1-how-it-works-1440.webp"
              srcSet="/images/p1-how-it-works-720.webp 720w, /images/p1-how-it-works-1440.webp 1440w"
              sizes="(max-width: 820px) 92vw, 680px"
              loading="lazy"
              width="1440"
              height="900"
              alt="P1 Predictions explains its rules: pick, submit before first practice, score points."
            />
          </template>
          <template id="shot-sc">
            <img
              src="/images/sharecollectibles-collection-1440.webp"
              srcSet="/images/sharecollectibles-collection-720.webp 720w, /images/sharecollectibles-collection-1440.webp 1440w"
              sizes="(max-width: 820px) 92vw, 680px"
              loading="lazy"
              width="1440"
              height="900"
              alt="A ShareCollectibles collection using demo data, with each entry marked private or public."
            />
          </template>
          <template id="shot-pf">
            <img
              src="/images/paintflow-dashboard-1440.webp"
              srcSet="/images/paintflow-dashboard-720.webp 720w, /images/paintflow-dashboard-1440.webp 1440w"
              sizes="(max-width: 820px) 92vw, 680px"
              loading="lazy"
              width="1440"
              height="900"
              alt="The PaintFlow back office using demo data, with stock counts, sales and recent invoices."
            />
          </template>
        </div>
      </section>
    </>
  );
}
