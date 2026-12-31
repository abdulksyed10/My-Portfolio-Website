import { site } from '../data/site.js';
import { NewTab } from './NewTab.jsx';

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
          <NewTab href={site.resume}>Resume</NewTab>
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
        <NewTab href={site.resume}>Resume (PDF)</NewTab>
        <NewTab href={site.source}>Source for this site</NewTab>
      </footer>
    </>
  );
}
