import Pill from "./Pill";

// Hero content contains the brand, launch message, copy, pills, and waitlist form.
function HeroSection({ email, setEmail, status, setStatus, submit }) {
  return (
    <>
      <div id="brand-mark" className="brand-mark a1">
        <span className="brand-name">ping</span>
        <svg width="10" height="10" viewBox="0 0 10 10" className="brand-icon">
          <circle cx="5" cy="5" r="4" fill="#7C3AED" />
          <circle
            cx="5"
            cy="5"
            r="4"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="1"
            opacity="0.4"
            className="brand-ripple"
          />
        </svg>
      </div>

      <div id="launch-badge" className="launch-badge a2">
        <span className="launch-badge-inner">
          <span className="launch-dot" />
          Now launching in Indore
        </span>
      </div>

      <h1 id="hero-title" className="hero-title a3">
        Find your people.
        <br />
        <span className="hero-title-accent">Right now.</span>
      </h1>

      <p id="hero-copy" className="hero-copy a4">
        Ping connects you to friends nearby for spontaneous coffee runs,
        morning jogs, and everything in between — no planning needed.
      </p>

      <div id="hero-pills" className="hero-pills a4">
        <Pill text="☕ Grab Coffee" />
        <Pill text="🏃 Morning Runs" />
        <Pill text="📍 Nearby Now" />
        <Pill text="⚡ Squad Pings" />
      </div>

      {status === "done" ? (
        <div id="success-state" className="success-state a1">
          <p className="success-title">You're on the list! 🎉</p>
          <p className="success-copy">
            We'll ping you the moment we launch in Indore.
          </p>
        </div>
      ) : (
        <form id="notify-form" className="notify-form a5" onSubmit={submit}>
          <input
            id="email-input"
            className={`notify-input ${status === "err" ? "notify-input-error" : ""}`}
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status === "err") {
                setStatus("idle");
              }
            }}
          />
          <button
            id="notify-button"
            className="notify-button"
            type="submit"
            disabled={status === "loading"}
          >
            {status === "loading" ? "..." : "Notify me"}
          </button>
        </form>
      )}

      {status === "err" && (
        <p id="email-error" className="email-error">
          Please enter a valid email or try again.
        </p>
      )}

      <p id="email-note" className="email-note">
        No spam. One email when we launch.
      </p>
    </>
  );
}

export default HeroSection;
