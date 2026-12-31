import { site } from '../data/site.js';

export function Layout({ children }) {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header>
        <a href="/">
          <span>
            Abdul<span className="rest"> Kalam Syed</span>
          </span>
        </a>
        <nav aria-label="Main">
          <a href="/#projects">Projects</a>
          <a href="/#skills">Skills</a>
          <a href="/#trail">Trail</a>
          <a href={site.resume}>Resume</a>
          <a href="/#contact">Contact</a>
        </nav>
      </header>
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      <footer>
        <p>
          {site.name}, {new Date().getFullYear()}
        </p>
        <a href={site.resume}>Resume (PDF)</a>
        <a href={site.source}>Source for this site</a>
      </footer>
    </>
  );
}
