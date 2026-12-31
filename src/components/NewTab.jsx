/** A link that leaves the page. It opens in a new tab and says so to screen readers. */
export function NewTab({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
      <span className="sr"> (opens in a new tab)</span>
    </a>
  );
}
