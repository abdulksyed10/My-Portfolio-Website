/** Attributes for a link built in the browser: anything that leaves the page opens in a new tab. */
export const leaves = (href) => !href.startsWith('#');
export const linkHtml = (href, text) =>
  leaves(href)
    ? `<a href="${href}" target="_blank" rel="noopener">${text}<span class="sr"> (opens in a new tab)</span></a>`
    : `<a href="${href}">${text}</a>`;
