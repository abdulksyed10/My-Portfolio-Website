import { renderToStaticMarkup } from 'react-dom/server';
import { Layout } from './components/Layout.jsx';
import { Home } from './pages/Home.jsx';
import { NotFound } from './pages/NotFound.jsx';
import { site } from './data/site.js';

const pages = {
  '/': {
    title: 'Abdul Kalam Syed, software engineer',
    description:
      'Abdul Kalam Syed built an F1 predictions game that more than 100 fans use, and studies how accessible AI-built websites are.',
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
      {known ? <link rel="canonical" href={new URL(path, site.url).href} /> : <meta name="robots" content="noindex" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
    </>,
  );
  const body = renderToStaticMarkup(<Layout><Page /></Layout>);
  return {
    status: known ? 200 : 404,
    html: template.replace('<!--page-head-->', () => head).replace('<!--page-body-->', () => body),
  };
}
