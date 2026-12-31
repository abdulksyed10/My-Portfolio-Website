import { NewTab } from '../components/NewTab.jsx';

export function Contact() {
  return (
    <>
      <section className="world finish" id="contact">
        <div className="check" aria-hidden="true"></div>
        <div className="in" style={{ paddingTop: '40px' }}>
          <h2>You made it. Say hello.</h2>
          <div className="two">
            <div>
              <p className="lead">
                Email me at <a href="mailto:abdulksyed10@gmail.com">abdulksyed10@gmail.com</a>, or use the
                form. I'm also on{' '}
                <NewTab href="https://www.linkedin.com/in/abdul-kalam-syed/">LinkedIn</NewTab> and{' '}
                <NewTab href="https://github.com/abdulksyed10">GitHub</NewTab>.
              </p>
              <svg id="flag" viewBox="0 0 260 190" aria-hidden="true">
                <path d="M20 4V186" stroke="#17102b" strokeWidth="9" strokeLinecap="round" />
                <g>
                  <path d="M24 8h224v126H24Z" fill="#fff" stroke="#17102b" strokeWidth="4" />
                  <rect x="24" y="8.0" width="32" height="31.5" fill="#17102b" />
                  <rect x="88" y="8.0" width="32" height="31.5" fill="#17102b" />
                  <rect x="152" y="8.0" width="32" height="31.5" fill="#17102b" />
                  <rect x="216" y="8.0" width="32" height="31.5" fill="#17102b" />
                  <rect x="56" y="39.5" width="32" height="31.5" fill="#17102b" />
                  <rect x="120" y="39.5" width="32" height="31.5" fill="#17102b" />
                  <rect x="184" y="39.5" width="32" height="31.5" fill="#17102b" />
                  <rect x="24" y="71.0" width="32" height="31.5" fill="#17102b" />
                  <rect x="88" y="71.0" width="32" height="31.5" fill="#17102b" />
                  <rect x="152" y="71.0" width="32" height="31.5" fill="#17102b" />
                  <rect x="216" y="71.0" width="32" height="31.5" fill="#17102b" />
                  <rect x="56" y="102.5" width="32" height="31.5" fill="#17102b" />
                  <rect x="120" y="102.5" width="32" height="31.5" fill="#17102b" />
                  <rect x="184" y="102.5" width="32" height="31.5" fill="#17102b" />
                </g>
              </svg>
            </div>
            <form id="form" noValidate>
              <label htmlFor="fn">Name</label>
              <input
                id="fn"
                name="name"
                required
                maxLength="100"
                autoComplete="name"
                aria-describedby="fne"
              />
              <p className="er" id="fne"></p>
              <label htmlFor="fe">Email</label>
              <input
                id="fe"
                name="email"
                required
                maxLength="200"
                type="email"
                autoComplete="email"
                aria-describedby="fee"
              />
              <p className="er" id="fee"></p>
              <label htmlFor="fm">Message</label>
              <textarea
                id="fm"
                name="message"
                required
                maxLength="5000"
                rows="5"
                aria-describedby="fme"
              ></textarea>
              <p className="er" id="fme"></p>
              <div className="trap" aria-hidden="true">
                <label htmlFor="fw">Leave this empty</label>
                <input id="fw" name="website" tabIndex="-1" autoComplete="off" />
              </div>
              <button className="go" id="send">
                Send message
              </button>
              <p id="sent" role="status"></p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
