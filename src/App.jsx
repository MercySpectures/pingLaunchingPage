import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const P = "#7C3AED";
const PL = "#EDE9FE";
const PM = "#8B5CF6";
const P2 = "#DDD6FE";

function useSEO() {
  useEffect(() => {
    document.title = "Ping – Find your people in Indore";
    const m = (n, c, prop) => {
      let el = document.querySelector(prop ? `meta[property="${n}"]` : `meta[name="${n}"]`);
      if (!el) { el = document.createElement("meta"); prop ? el.setAttribute("property", n) : el.setAttribute("name", n); document.head.appendChild(el); }
      el.setAttribute("content", c);
    };
    m("description", "Ping is launching in Indore — find friends nearby, grab coffee, and join spontaneous meetups. Be first to know.");
    m("robots", "index, follow");
    m("og:title", "Ping – Launching in Indore", true);
    m("og:description", "Spontaneous social coordination. Launching in Indore soon.", true);
    m("og:type", "website", true);
    m("twitter:card", "summary_large_image");
    m("theme-color", "#ffffff");
    m("viewport", "width=device-width, initial-scale=1");
    let c = document.querySelector("link[rel='canonical']");
    if (!c) { c = document.createElement("link"); c.setAttribute("rel", "canonical"); document.head.appendChild(c); }
    c.setAttribute("href", "https://pingapp.in");
    let f = document.querySelector("link[data-ping-font]");
    if (!f) {
      f = document.createElement("link");
      f.setAttribute("data-ping-font", "1");
      f.setAttribute("rel", "stylesheet");
      f.setAttribute("href", "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800&display=swap");
      document.head.appendChild(f);
    }
  }, []);
}

const Pill = ({ text }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 5,
    background: PL, border: `1px solid ${P2}`,
    borderRadius: 100, padding: "4px 12px",
    fontSize: 12, color: "#6d28d9", fontFamily: "'DM Sans', sans-serif", fontWeight: 500
  }}>{text}</span>
);

const createIcon = (emoji, color, label) => {
  return L.divIcon({
    className: 'custom-leaflet-icon',
    html: `
      <div style="display: flex; flex-direction: column; align-items: center; gap: 6px;">
        <span style="
          background: #fff; border: 1px solid #DDD6FE;
          border-radius: 999px; padding: 4px 10px;
          font-size: 10px; color: #6d28d9; font-weight: 700; white-space: nowrap;
          font-family: 'DM Sans', sans-serif; box-shadow: 0 6px 18px #00000012;
        ">${label}</span>
        <div style="
          width: 34px; height: 34px; border-radius: 50%;
          background: #fff; border: 2px solid ${color};
          display: flex; align-items: center; justify-content: center;
          font-size: 15px; box-shadow: 0 2px 12px ${color}44;
        ">${emoji}</div>
      </div>
    `,
    iconSize: [92, 80],
    iconAnchor: [46, 46]
  });
};

const UserIcon = L.divIcon({
  className: 'custom-leaflet-user-icon',
  html: `
    <div style="position: relative; width: 22px; height: 22px;">
      <div style="
        position: absolute; inset: -24px; border-radius: 50%;
        background: ${P}18; border: 1px solid ${P}22;
      "></div>
      <div style="
        position: absolute; inset: -14px; border-radius: 50%;
        background: ${P}28; border: 1px solid ${P}33;
      "></div>
      <div style="
        width: 22px; height: 22px; border-radius: 50%;
        background: ${P}; border: 3px solid #fff;
        box-shadow: 0 0 0 4px ${P}33; position: relative; z-index: 2;
      "></div>
    </div>
  `,
  iconSize: [22, 22],
  iconAnchor: [11, 11]
});

export default function PingLaunch() {
  useSEO();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const submit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus("err"); setTimeout(() => setStatus("idle"), 2000); return; }
    setStatus("loading");
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/app.ping.official@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ email, _subject: "New Ping Launch Waitlist Sign-up!" })
      });
      if (response.ok) {
        setStatus("done");
      } else {
        setStatus("err");
        setTimeout(() => setStatus("idle"), 2000);
      }
    } catch (err) {
      setStatus("err");
      setTimeout(() => setStatus("idle"), 2000);
    }
  };

  const indoreCenter = [22.7196, 75.8577];

  return (
    <>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0;}
        html,body{height:100%;overflow:hidden;}
        body{font-family:'DM Sans',sans-serif;background:#faf9ff;}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes ripple{0%{transform:scale(1);opacity:.5}100%{transform:scale(2.8);opacity:0}}
        .a1{animation:fadeUp .5s ease both}
        .a2{animation:fadeUp .5s .1s ease both;opacity:0}
        .a3{animation:fadeUp .5s .2s ease both;opacity:0}
        .a4{animation:fadeUp .5s .3s ease both;opacity:0}
        .a5{animation:fadeUp .5s .4s ease both;opacity:0}
        .inp{
          flex:1;border:1.5px solid ${P2};border-radius:100px;
          padding:13px 20px;font-size:14px;font-family:'DM Sans',sans-serif;
          background:#fff;color:#1a1a2e;outline:none;transition:border-color .2s;
        }
        .inp::placeholder{color:#c4b5fd}
        .inp:focus{border-color:${PM}}
        .btn{
          background:${P};border:none;border-radius:100px;
          color:#fff;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:700;
          padding:13px 24px;cursor:pointer;white-space:nowrap;
          transition:background .15s,transform .1s,box-shadow .15s;
        }
        .btn:hover{background:${PM};transform:translateY(-1px);box-shadow:0 6px 20px ${P}44;}
        .btn:active{transform:scale(.97);}
        .custom-leaflet-icon { background: transparent; border: none; }
        .custom-leaflet-user-icon { background: transparent; border: none; }
        .leaflet-container { font-family: 'DM Sans', sans-serif; }
        .page-shell{
          height: 100vh;
          width: 100vw;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #faf9ff;
          position: relative;
        }
        .left-panel{
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 64px;
          position: relative;
          z-index: 2;
        }
        .email-form{
          display: flex;
          gap: 10px;
          max-width: 420px;
        }
        .right-panel{
          position: relative;
          overflow: hidden;
          background: #faf9ff;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .map-card{
          width: 360px;
          height: 480px;
          position: relative;
          background: #fff;
          border-radius: 28px;
          box-shadow: 0 24px 70px ${P}24, 0 8px 24px ${P}14;
          overflow: hidden;
          z-index: 1;
        }
        .map-bottom-bar{
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: #fff;
          border-top: 1px solid ${PL};
          padding: 14px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          z-index: 1000;
        }
        .floating-card{
          position: absolute;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 8px 32px ${P}20;
          padding: 12px 16px;
          border: 1px solid ${PL};
          z-index: 2;
        }
        .feature-card{top: 12%; right: 6%; max-width: 150px;}
        .tip-card{bottom: 40%; left: 5%; max-width: 160px;}
        .footer-strip{
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 12px 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid ${PL};
          background: #faf9ff;
          z-index: 10;
        }
        @media (max-width: 1024px) {
          html, body { overflow-x: hidden; overflow-y: auto; }
          .page-shell {
            height: auto;
            min-height: 100vh;
            overflow: visible;
            grid-template-columns: 1fr;
            padding-bottom: 16px;
          }
          .left-panel { padding: 40px 24px 24px; }
          .right-panel { min-height: 520px; padding: 0 16px 24px; align-items: stretch; justify-content: flex-start; }
          .map-card {
            width: min(92vw, 420px);
            height: clamp(320px, 64vh, 460px);
            margin: 0 auto;
          }
          .map-bottom-bar {
            padding: 12px 16px;
            flex-direction: column;
            align-items: flex-start;
          }
          .map-bottom-bar > div:last-child {
            width: 100%;
            text-align: center;
          }
          .floating-card {
            position: static;
            max-width: none;
            width: min(92vw, 420px);
            margin: 12px auto 0;
          }
          .feature-card, .tip-card { margin-top: 12px; }
          .footer-strip {
            position: static;
            padding: 16px 24px;
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
        }
        @media (max-width: 640px) {
          .left-panel { padding: 32px 18px 20px; }
          .email-form { flex-direction: column; }
          .email-form .inp,
          .email-form .btn { width: 100%; }
          .right-panel { padding: 0 12px 20px; }
          .map-card { width: 100%; height: 300px; border-radius: 22px; }
          .map-bottom-bar {
            padding: 12px;
            gap: 10px;
          }
          .map-bottom-bar p:first-child { font-size: 11px; }
          .map-bottom-bar p:last-child { font-size: 10px; }
          .floating-card { width: 100%; border-radius: 18px; }
          .footer-strip { padding: 14px 18px; }
        }
      `}</style>

      <div className="page-shell">

        {/* ── LEFT PANEL ── */}
        <div className="left-panel">

          {/* Logo */}
          <div className="a1" style={{ marginBottom: 40, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 28, fontWeight: 900, color: "#1a1a2e", letterSpacing: "-1px", fontFamily: "'DM Sans', sans-serif" }}>ping</span>
            <svg width="10" height="10" viewBox="0 0 10 10" style={{ marginTop: -8 }}>
              <circle cx="5" cy="5" r="4" fill={P} />
              <circle cx="5" cy="5" r="4" fill="none" stroke={P} strokeWidth="1" opacity=".4" style={{ animation: "ripple 2s ease-out infinite" }} />
            </svg>
          </div>

          {/* Badge */}
          <div className="a2" style={{ marginBottom: 20 }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "#fff", border: `1px solid ${P2}`,
              borderRadius: 100, padding: "5px 14px",
              fontSize: 12, color: P, fontWeight: 600, boxShadow: `0 2px 8px ${P}18`
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
              Now launching in Indore
            </span>
          </div>

          {/* Headline */}
          <h1 className="a3" style={{
            fontSize: "clamp(36px, 4vw, 54px)", fontWeight: 900, lineHeight: 1.05,
            letterSpacing: "-0.03em", color: "#0f0a1e", marginBottom: 16
          }}>
            Find your people.<br />
            <span style={{ color: P }}>Right now.</span>
          </h1>

          <p className="a4" style={{
            fontSize: 15, color: "#6b7280", lineHeight: 1.7, marginBottom: 28, maxWidth: 380
          }}>
            Ping connects you to friends nearby for spontaneous coffee runs, morning jogs, and everything in between — no planning needed.
          </p>

          {/* Pills */}
          <div className="a4" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 36 }}>
            <Pill text="☕ Grab Coffee" />
            <Pill text="🏃 Morning Runs" />
            <Pill text="📍 Nearby Now" />
            <Pill text="⚡ Squad Pings" />
          </div>

          {/* Email form */}
          {status === "done" ? (
            <div className="a1" style={{
              background: "#f0fdf4", border: "1.5px solid #bbf7d0",
              borderRadius: 16, padding: "20px 24px"
            }}>
              <p style={{ fontWeight: 700, color: "#15803d", fontSize: 15, marginBottom: 4 }}>You're on the list! 🎉</p>
              <p style={{ color: "#4ade80", fontSize: 13 }}>We'll ping you the moment we launch in Indore.</p>
            </div>
          ) : (
            <form className="a5 email-form" onSubmit={submit}>
              <input
                className="inp"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => { setEmail(e.target.value); if (status === "err") setStatus("idle"); }}
                style={status === "err" ? { borderColor: "#f87171" } : {}}
              />
              <button className="btn" type="submit" disabled={status === "loading"}>
                {status === "loading" ? "..." : "Notify me"}
              </button>
            </form>
          )}

          {status === "err" && (
            <p style={{ marginTop: 8, fontSize: 12, color: "#f87171" }}>Please enter a valid email or try again.</p>
          )}

          <p style={{ marginTop: 12, fontSize: 12, color: "#c4b5fd" }}>No spam. One email when we launch.</p>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="right-panel">

          {/* Soft circle bg deco */}
          <div style={{
            position: "absolute", width: 500, height: 500, borderRadius: "50%",
            background: "#fff", opacity: 0.25, top: "-10%", right: "-15%"
          }} />
          <div style={{
            position: "absolute", width: 300, height: 300, borderRadius: "50%",
            background: P, opacity: 0.06, bottom: "5%", left: "0%"
          }} />

          {/* Map card */}
          <div className="map-card">
            
            <MapContainer 
              center={indoreCenter} 
              zoom={14} 
              style={{ width: "100%", height: "100%" }}
              zoomControl={false}
              attributionControl={false}
            >
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              />
              
              <Marker position={indoreCenter} icon={UserIcon} />

              {/* Activity dots */}
              <Marker position={[22.723, 75.850]} icon={createIcon("☕", "#7c3aed", "Grab Coffee")} />
              <Marker position={[22.715, 75.865]} icon={createIcon("🏃", "#8b5cf6", "Morning Run")} />
              <Marker position={[22.710, 75.845]} icon={createIcon("📚", "#a78bfa", "Study")} />
              <Marker position={[22.728, 75.860]} icon={createIcon("💪", "#6d28d9", "Workout")} />
              <Marker position={[22.734, 75.862]} icon={createIcon("🎉", "#c084fc", "Beach Party")} />
              <Marker position={[22.706, 75.872]} icon={createIcon("🍔", "#f97316", "Food Run")} />
              <Marker position={[22.719, 75.828]} icon={createIcon("🎧", "#60a5fa", "Music Meetup")} />
              <Marker position={[22.735, 75.835]} icon={createIcon("📸", "#f472b6", "Photo Walk")} />
              <Marker position={[22.712, 75.839]} icon={createIcon("🧘", "#10b981", "Group Yoga")} />

            </MapContainer>

            {/* Bottom bar overlay */}
            <div className="map-bottom-bar">
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: "#0f0a1e", fontFamily: "'DM Sans', sans-serif" }}>Nearby in Indore</p>
                <p style={{ fontSize: 11, color: "#a78bfa", fontFamily: "'DM Sans', sans-serif" }}>24 people active now</p>
              </div>
              <div style={{
                background: P, borderRadius: 100, padding: "7px 16px",
                fontSize: 12, fontWeight: 700, color: "#fff",
                fontFamily: "'DM Sans', sans-serif", cursor: "pointer",
                boxShadow: `0 4px 12px ${P}44`, width: "100%", textAlign: "center"
              }}>
                Send Ping →
              </div>
            </div>
          </div>

          {/* Floating feature card */}
          <div className="floating-card feature-card">
            <p style={{ fontSize: 11, fontWeight: 700, color: "#0f0a1e", marginBottom: 2, fontFamily: "'DM Sans', sans-serif" }}>Activity Squads</p>
            <p style={{ fontSize: 10, color: "#a78bfa", fontFamily: "'DM Sans', sans-serif" }}>Build trust, meet regularly</p>
            <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
              {["#7c3aed","#8b5cf6","#a78bfa"].map((c, i) => (
                <div key={i} style={{ width: 22, height: 22, borderRadius: "50%", background: c, border: "2px solid #fff", marginLeft: i > 0 ? -6 : 0 }} />
              ))}
            </div>
          </div>

          {/* Bottom floating card */}
          <div className="floating-card tip-card">
            <p style={{ fontSize: 11, fontWeight: 700, color: "#0f0a1e", marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>⚡ Real-time sharing</p>
            <p style={{ fontSize: 10, color: "#a78bfa", fontFamily: "'DM Sans', sans-serif" }}>Seamlessly meet up, no DMs needed</p>
          </div>
        </div>

        {/* Footer strip */}
        <div className="footer-strip">
          <p style={{ fontSize: 11, color: "#c4b5fd" }}>© 2025 Ping · Indore, Madhya Pradesh</p>
        </div>

      </div>
    </>
  );
}
