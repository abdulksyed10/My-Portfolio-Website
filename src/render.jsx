import { renderToStaticMarkup } from 'react-dom/server';
import { Layout } from './components/Layout.jsx';
import { Home } from './pages/Home.jsx';
import { NotFound } from './pages/NotFound.jsx';
import { site } from './data/site.js';

const pages = {
  '/': {
    title: 'Abdul Kalam Syed, software engineer',
    description:
      'Race a circuit that spells a name, then explore the projects, skills and thesis of Abdul Kalam Syed, a software engineer.',
    Page: Home,
  },
};

const notFound = {
  title: 'Page not found, Abdul Kalam Syed',
  description: 'This page does not exist.',
  Page: NotFound,
};

export const paths = Object.keys(pages);

export function renderPage(path, template) {
  const known = Object.hasOwn(pages, path);
  const { title, description, Page } = known ? pages[path] : notFound;
  const head = renderToStaticMarkup(
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {known ? (
        <link rel="canonical" href={new URL(path, site.url).href} />
      ) : (
        <meta name="robots" content="noindex" />
      )}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={new URL('/social.png', site.url).href} />
      <meta name="twitter:card" content="summary_large_image" />
    </>,
  );
  const body = renderToStaticMarkup(
    <Layout plain={!known}>
      <Page />
    </Layout>,
  );
  return {
    status: known ? 200 : 404,
    html: template.replace('<!--page-head-->', () => head).replace('<!--page-body-->', () => body),
  };
}
