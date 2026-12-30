import { RateChart } from '../components/RateChart.jsx';
import { Screenshot } from '../components/Screenshot.jsx';
import { background, earlierWork, publicSiteRates, selectedWork, site, tools } from '../data/site.js';

function WorkEntry({ entry, large }) {
  return (
    <article className={large ? 'entry entry-large' : 'entry'}>
      <div>
        <h3>{entry.title}</h3>
        <p>{entry.text}</p>
        <p className="muted">{entry.tools}</p>
      </div>
      {entry.chart && (
        <RateChart caption="Median accessibility violations per 100 page elements, 25 public websites per builder" groups={publicSiteRates} />
      )}
      {entry.image && (
        <Screenshot image={entry.image} sizes={large ? '(max-width: 760px) 90vw, 620px' : '(max-width: 760px) 90vw, 530px'} />
      )}
    </article>
  );
}

function TextEntry({ title, dates, text }) {
  return (
    <div className="text-entry">
      <h3>{title}</h3>
      {dates && <p className="muted">{dates}</p>}
      <p>{text}</p>
    </div>
  );
}

export function Home() {
  return (
    <>
      <section className="intro">
        <h1>I'm Abdul, a software engineer. I built an F1 predictions game that more than 100 fans use, and I study how accessible AI-built websites are.</h1>
        <p>I finished my master's thesis in software engineering at UC Irvine in December 2026. I also work in IT support at Prime Healthcare, which runs more than 50 hospitals. Python is my strongest language.</p>
        <p className="links">
          <a href="#work">See my work</a>
          <a href={site.resume}>Resume (PDF)</a>
          <a href={site.github}>GitHub</a>
        </p>
      </section>

      <section id="work" aria-labelledby="work-title">
        <h2 id="work-title">Selected work</h2>
        <div className="work">
          {selectedWork.map((entry, index) => <WorkEntry key={entry.id} entry={entry} large={index < 2} />)}
        </div>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Earlier work</h2>
        {earlierWork.map(entry => <TextEntry key={entry.title} {...entry} />)}
      </section>

      <section id="about" aria-labelledby="about-title">
        <h2 id="about-title">Experience and education</h2>
        {background.map(entry => <TextEntry key={entry.title} {...entry} />)}
      </section>

      <section id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Tools</h2>
        {tools.map(([label, list]) => <p key={label}><strong>{label}:</strong> {list}</p>)}
      </section>

      <section id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <p>
          Email is the best way to reach me: <a href={`mailto:${site.email}`}>{site.email}</a>. I'm also on <a href={site.linkedin}>LinkedIn</a> and <a href={site.github}>GitHub</a>.
        </p>
      </section>
    </>
  );
}
