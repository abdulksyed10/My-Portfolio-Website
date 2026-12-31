import { NewTab } from '../components/NewTab.jsx';
import { projects } from '../data/portfolio.js';

export function Squad() {
  return (
    <>
      <section className="world soccer" id="projects">
        <div className="in">
          <h2>The squad: {projects.length} projects</h2>
          <p className="lead">
            Pass to a player to see the project, change the formation to sort them, or bring someone on from
            the bench.
          </p>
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
          <div className="dugout">
            <h3>The bench</h3>
            <ul id="bench"></ul>
          </div>
          <noscript>
            {projects.map((project) => (
              <div key={project.id} className="plain">
                <h3>{project.name}</h3>
                <p>{project.line}</p>
                <p>{project.tech.join(', ')}</p>
                {project.url[0] !== '#' && <NewTab href={project.url}>Open {project.name}</NewTab>}
              </div>
            ))}
          </noscript>
          {projects
            .filter((project) => project.shots)
            .map(({ id, shots }) => (
              <template key={id} id={`shot-${id}`}>
                <div className="shots">
                  {shots.map(([file, alt], index) => (
                    <button key={file} type="button" className="shot" hidden={index > 0}>
                      <img
                        src={`/images/${file}-1440.webp`}
                        srcSet={`/images/${file}-720.webp 720w, /images/${file}-1440.webp 1440w`}
                        sizes="(max-width: 820px) 92vw, 480px"
                        width="1440"
                        height="900"
                        alt={`${alt} Open larger.`}
                      />
                    </button>
                  ))}
                  {shots.length > 1 && (
                    <div className="thumbs" role="group" aria-label="Pictures">
                      {shots.map(([file], index) => (
                        <button key={file} type="button" aria-pressed={index === 0}>
                          <img
                            src={`/images/${file}-720.webp`}
                            width="720"
                            height="450"
                            alt={`Picture ${index + 1} of ${shots.length}`}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </template>
            ))}
          <dialog id="zoom" aria-label="Larger picture">
            <form method="dialog">
              <button>Close</button>
            </form>
            <img id="zoomimg" src="data:," alt="" />
          </dialog>
        </div>
      </section>
    </>
  );
}
