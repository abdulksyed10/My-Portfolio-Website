export function Radio() {
  return (
    <>
      <button id="rbtn" aria-expanded="false" aria-controls="radio">
        <svg viewBox="0 0 26 26" aria-hidden="true">
          <path
            d="M8 8h11a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3ZM8 8V1"
            fill="none"
            stroke="#ff5a36"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M10 14h7M10 19h7" stroke="#fff" strokeWidth="2.500" strokeLinecap="round" />
        </svg>
        <span>Team radio</span>
      </button>
      <section id="radio" aria-labelledby="rt" hidden>
        <div className="rh">
          <div className="eq" aria-hidden="true">
            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>
          </div>
          <h2 id="rt">Team radio</h2>
          <button id="rclose">Close</button>
        </div>
        <ol id="log" aria-live="polite">
          <li className="it">
            <p>Radio check. Ask me about Abdul's projects, thesis, skills or background.</p>
          </li>
        </ol>
        <div id="sug"></div>
        <form id="rform">
          <input id="rq" aria-label="Your question" autoComplete="off" placeholder="Ask a question" />
          <button>Send</button>
        </form>
      </section>
    </>
  );
}
