import { site } from '../data/site.js';

export function Layout({ children }) {
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <header className="header wrap">
        <a className="name" href="/">{site.name}</a>
        <nav aria-label="Main">
          <a href="/#work">Work</a>
          <a href="/#about">About</a>
          <a href={site.resume}>Resume</a>
          <a href="/#contact">Contact</a>
        </nav>
      </header>
      <main id="content" className="wrap" tabIndex={-1}>{children}</main>
      <footer className="footer wrap">
        <p>{site.name}, {new Date().getFullYear()}</p>
        <a href={site.source}>Source for this site</a>
      </footer>
    </>
  );
}
