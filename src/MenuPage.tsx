import { useState, useEffect, useRef } from "react";

const LOGO_URL = "/images/logo.png";

/* ─── Menu Data ─── */
const menuItems = [
  {
    id: 1,
    name: "Chicken Skewer with Rice",
    nameAr: "سكه دجاج مع أرز",
    description: "Green / Red / White sauce options",
    price: "18",
    badge: "BEST SELLER",
    badgeColor: "#e63946",
    gradient: "linear-gradient(160deg, #c0392b 0%, #e67e22 100%)",
    image: "/images/chicken-skewer.png",
  },
  {
    id: 2,
    name: "Chicken & Mutton Kebab with Rice",
    nameAr: "كباب دجاج مع أرز",
    description: "Tender grilled chicken kebab",
    price: "25",
    badge: null,
    badgeColor: null,
    gradient: "linear-gradient(160deg, #92400e 0%, #d97706 100%)",
    image: "/images/chicken-mutton-kebab.png",
  },
  {
    id: 3,
    name: "Half Shawaya with Rice",
    nameAr: "نصف شاوية مع أرز",
    description: "Slow roasted half chicken",
    price: "25",
    badge: "POPULAR",
    badgeColor: "#e63946",
    gradient: "linear-gradient(160deg, #b45309 0%, #f59e0b 100%)",
    image: "/images/half-shawaya.png",
  },
  {
    id: 4,
    name: "Half AlFahm with Rice",
    nameAr: "نصف فحم مع أرز",
    description: "Charcoal grilled half chicken",
    price: "28",
    badge: null,
    badgeColor: null,
    gradient: "linear-gradient(160deg, #1c1c1c 0%, #3a3a3a 100%)",
    image: "/images/half-alfahm.png",
  },
  {
    id: 5,
    name: "Half Chicken Madghoot",
    nameAr: "نصف مدغوت دجاج",
    description: "Pressure cooked tender chicken",
    price: "30",
    badge: "SPICY",
    badgeColor: "#e63946",
    gradient: "linear-gradient(160deg, #7f1d1d 0%, #b91c1c 100%)",
    image: "/images/chicken-madghoot.png",
  },
  {
    id: 6,
    name: "Beef & Mutton Chops with Rice",
    nameAr: "ريش لحم بقر مع أرز",
    description: "Grilled beef chops",
    price: "30 / 35",
    badge: null,
    badgeColor: null,
    gradient: "linear-gradient(160deg, #292524 0%, #44403c 100%)",
    image: "/images/beef-mutton-chops.png",
  },
  {
    id: 7,
    name: "Half Beef Madghoot",
    nameAr: "نصف مدغوت لحم بقر",
    description: "Pressure cooked tender beef",
    price: "60",
    badge: null,
    badgeColor: null,
    gradient: "linear-gradient(160deg, #7c2d12 0%, #c2410c 100%)",
    image: "/images/beef-madghoot.png",
  },
  {
    id: 8,
    name: "Mutton Waleema",
    nameAr: "وليمة لحم ضأن",
    description: "Special celebration dish",
    price: "150",
    badge: "PREMIUM",
    badgeColor: "#b45309",
    gradient: "linear-gradient(160deg, #78350f 0%, #d97706 100%)",
    image: "/images/mutton-waleema.png",
  },
];
/* ─── Card Component ─── */
function MenuCard({ item, index }: { item: any; index: number }) {
  const [visible, setVisible] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => setVisible(true), index * 90);
          ob.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="kaka-card"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : "translateY(48px) scale(0.92)",
        transition: `opacity 0.65s ease, transform 0.65s cubic-bezier(0.34,1.5,0.64,1)`,
        borderRadius: 18,
        overflow: "hidden",
        background: "#181818",
        boxShadow: "0 6px 28px rgba(0,0,0,0.55)",
        cursor: "pointer",
        position: "relative",
      }}
    >
      <div style={{ position: "relative", height: 185, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: item.gradient, zIndex: 1 }} />
        <img
          src={item.image}
          alt={item.name}
          onLoad={() => setImgLoaded(true)}
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", zIndex: 2,
            opacity: imgLoaded ? 0.85 : 0,
            transition: "opacity 0.6s ease",
          }}
        />
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: 65,
          background: "linear-gradient(to top, rgba(0,0,0,0.58), transparent)",
          zIndex: 3,
        }} />
        <div style={{
          position: "absolute", top: 10, left: 10, zIndex: 10,
          background: "rgba(0,0,0,0.80)", borderRadius: 10,
          padding: "5px 10px", backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}>
          <div style={{ color: "#888", fontSize: 9, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, letterSpacing: 1.5 }}>SAR</div>
          <div style={{ color: "#fff", fontSize: 19, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, lineHeight: 1 }}>{item.price}</div>
        </div>
        {item.badge && (
          <div style={{
            position: "absolute", top: 10, right: 10, zIndex: 10,
            background: item.badgeColor ?? "#e63946",
            color: "#fff", fontSize: 9,
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 800, letterSpacing: 2,
            padding: "4px 9px", borderRadius: 7,
            animation: "badgePulse 2.4s ease-in-out infinite",
          }}>
            {item.badge}
          </div>
        )}
      </div>
      <div style={{ padding: "13px 13px 15px", background: "#1a1a1a" }}>
        <div style={{
          color: "#f0ece4", fontSize: 12.5,
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700, lineHeight: 1.35, marginBottom: 5,
        }}>
          {item.name}
        </div>
        <div style={{
          color: "#d97706", fontSize: 11.5,
          fontFamily: "'Noto Naskh Arabic', serif",
          fontWeight: 500, direction: "rtl", textAlign: "right", marginBottom: 5,
        }}>
          {item.nameAr}
        </div>
        <div style={{
          color: "#5a5a5a", fontSize: 10.5,
          fontFamily: "'Barlow', sans-serif", fontStyle: "italic",
        }}>
          {item.description}
        </div>
      </div>
    </div>
  );
}

/* ─── SVG Icons ─── */
const IgIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

const WebIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

/* ─── Animated RICE MENU letters ─── */
function RiceMenuTitle({ heroIn }: { heroIn: boolean }) {
  const letters = "RICE MENU".split("");
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 28 }}>
      {/* Letter-by-letter drop-in */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        {letters.map((char, i) => (
          <span
            key={i}
            style={{
              display: "inline-block",
              color: "#f0ece4",
              fontSize: char === " " ? 12 : 30,
              width: char === " " ? 12 : "auto",
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
              letterSpacing: char === " " ? 0 : 7,
              opacity: heroIn ? 1 : 0,
              transform: heroIn
                ? "translateY(0) scale(1)"
                : "translateY(-28px) scale(0.5)",
              transition: heroIn
                ? `opacity 0.45s ease ${0.4 + i * 0.07}s, transform 0.55s cubic-bezier(0.34,1.7,0.64,1) ${0.4 + i * 0.07}s`
                : "none",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>

      {/* Expanding glow line */}
      <div style={{
        marginTop: 12,
        height: 2,
        width: heroIn ? "70%" : "0%",
        background: "linear-gradient(90deg, transparent, #e8a45a, transparent)",
        transition: "width 1.1s cubic-bezier(0.22,1,0.36,1) 1.1s",
        animation: heroIn ? "glowLine 3s ease-in-out infinite 1.6s" : "none",
      }} />

      {/* Subtitle shimmer tag */}
      <div
        className={heroIn ? "shimmer-tag" : ""}
        style={{
          marginTop: 14,
          padding: "5px 18px",
          border: "1px solid rgba(232,164,90,0.3)",
          borderRadius: 30,
          opacity: heroIn ? 1 : 0,
          transform: heroIn ? "scale(1)" : "scale(0.7)",
          transition: `opacity 0.5s ease 1.3s, transform 0.5s cubic-bezier(0.34,1.5,0.64,1) 1.3s`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span style={{
          color: "#b07830",
          fontSize: 9,
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 700,
          letterSpacing: 4,
          textTransform: "uppercase",
        }}>
          ✦ &nbsp; KAKA GRILL &nbsp; ✦
        </span>
      </div>
    </div>
  );
}

/* ─── Page ─── */
export default function KakaGrillMenu() {
  const [headerIn, setHeaderIn] = useState(false);
  const [heroIn, setHeroIn] = useState(false);

  useEffect(() => {
    setTimeout(() => setHeaderIn(true), 80);
    setTimeout(() => setHeroIn(true), 320);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#0e0e0e", maxWidth: 480, margin: "0 auto", position: "relative", overflowX: "hidden" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Barlow+Condensed:wght@400;600;700;800&family=Barlow:ital,wght@0,400;0,500;1,400&family=Noto+Naskh+Arabic:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0e0e0e; }

        .kaka-card { transition: transform 0.28s ease, box-shadow 0.28s ease; }
        .kaka-card:hover { transform: translateY(-5px) scale(1.015) !important; box-shadow: 0 18px 50px rgba(0,0,0,0.75) !important; }

        @keyframes badgePulse {
          0%,100% { box-shadow: 0 2px 10px rgba(230,57,70,0.38); }
          50%      { box-shadow: 0 2px 22px rgba(230,57,70,0.8); }
        }
        @keyframes glowLine {
          0%,100% { opacity: 0.45; }
          50%      { opacity: 1; }
        }
        @keyframes spinArc {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes shimmerMove {
          0%   { left: -100%; }
          100% { left: 160%; }
        }

        .shimmer-tag::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(232,164,90,0.18), transparent);
          animation: shimmerMove 2.2s ease-in-out infinite 1.8s;
        }

        .social-btn {
          display: inline-flex; align-items: center; gap: 9px;
          padding: 11px 22px; border-radius: 50px;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 13px; font-weight: 700; letter-spacing: 1.8px;
          text-decoration: none; cursor: pointer;
          transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease, color 0.22s ease;
          text-transform: uppercase;
        }
        .social-btn:active { transform: scale(0.96) !important; }

        .btn-ig {
          background: linear-gradient(135deg, #833ab4 0%, #fd1d1d 50%, #fcb045 100%);
          color: #fff;
          box-shadow: 0 4px 18px rgba(253,29,29,0.32);
        }
        .btn-ig:hover { transform: translateY(-3px); box-shadow: 0 8px 28px rgba(253,29,29,0.52); }

        .btn-web {
          background: transparent;
          color: #d4a017;
          border: 1.5px solid #d4a017;
          box-shadow: 0 2px 12px rgba(212,160,23,0.18);
        }
        .btn-web:hover { background: #d4a017; color: #000; box-shadow: 0 6px 22px rgba(212,160,23,0.42); }
      `}</style>

      {/* Ambient glow */}
      <div style={{
        position: "fixed", top: -70, left: "50%", transform: "translateX(-50%)",
        width: 520, height: 360, borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(180,65,12,0.12) 0%, transparent 68%)",
        pointerEvents: "none", zIndex: 0,
      }} />

      {/* ── HEADER ── */}
      <header style={{
        position: "sticky", top: 0, zIndex: 200,
        background: "rgba(8,8,8,0.93)",
        backdropFilter: "blur(22px)",
        borderBottom: "1px solid rgba(255,255,255,0.055)",
        padding: "10px 20px",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 13,
        opacity: headerIn ? 1 : 0,
        transform: headerIn ? "translateY(0)" : "translateY(-24px)",
        transition: "opacity 0.55s ease, transform 0.55s ease",
      }}>
        <img
          src={LOGO_URL}
          alt="Kaka Grill"
          style={{
            width: 52, height: 52, objectFit: "contain", flexShrink: 0,
            filter: "drop-shadow(0 0 12px rgba(230,57,70,0.4))",
          }}
        />
        <div style={{ color: "#4a4a4a", fontSize: 9, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, letterSpacing: 5, textTransform: "uppercase" }}>
          RICE MENU
        </div>
      </header>

      {/* ── HERO ── */}
      <section style={{ padding: "44px 20px 48px", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 1 }}>

        {/* Logo + spinning arc */}
        <div style={{
          position: "relative",
          width: 234,
          height: 234,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: heroIn ? 1 : 0,
          transition: "opacity 0.9s ease",
        }}>
          <svg
            width="234"
            height="234"
            viewBox="0 0 234 234"
            style={{
              position: "absolute",
              top: 0, left: 0,
              animation: "spinArc 14s linear infinite",
              transformOrigin: "117px 117px",
            }}
          >
            <defs>
              <path id="top-arc" d="M 24,117 A 93,93 0 0,1 210,117" />
              <path id="bot-arc" d="M 24,117 A 93,93 0 0,0 210,117" />
            </defs>

            {/* Glow / shadow duplicate slightly offset for boldness */}
            <text fill="rgba(160,90,0,0.5)" fontSize="14" fontFamily="'Barlow Condensed', sans-serif" fontWeight="900" letterSpacing="5.5">
              <textPath href="#top-arc" startOffset="50%" textAnchor="middle">AUTHENTIC FLAVOR ONLY</textPath>
            </text>
            <text fill="rgba(160,90,0,0.5)" fontSize="14" fontFamily="'Barlow Condensed', sans-serif" fontWeight="900" letterSpacing="5.5">
              <textPath href="#bot-arc" startOffset="50%" textAnchor="middle">AT KAKA GRILL ✦</textPath>
            </text>

            {/* Main text — bright gold, heavy weight */}
            <text fill="#f5c842" fontSize="14" fontFamily="'Barlow Condensed', sans-serif" fontWeight="900" letterSpacing="5.5">
              <textPath href="#top-arc" startOffset="50%" textAnchor="middle">AUTHENTIC FLAVOR ONLY</textPath>
            </text>
            <text fill="#f5c842" fontSize="14" fontFamily="'Barlow Condensed', sans-serif" fontWeight="900" letterSpacing="5.5">
              <textPath href="#bot-arc" startOffset="50%" textAnchor="middle">AT KAKA GRILL ✦</textPath>
            </text>
          </svg>

          {/* Logo centred */}
          <img
            src={LOGO_URL}
            alt="Kaka Grill"
            style={{
              width: 134, height: 134,
              objectFit: "contain",
              position: "relative", zIndex: 1,
              transform: heroIn ? "scale(1) rotate(0deg)" : "scale(0.5) rotate(-18deg)",
              transition: "transform 0.9s cubic-bezier(0.34,1.56,0.64,1)",
              filter: "drop-shadow(0 0 40px rgba(220,90,20,0.25))",
            }}
          />
        </div>

        {/* Animated RICE MENU */}
        <RiceMenuTitle heroIn={heroIn} />
      </section>

      {/* ── GRID ── */}
      <main style={{ padding: "0 14px 44px", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
          {menuItems.map((item, i) => (
            <MenuCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer style={{
        textAlign: "center",
        padding: "30px 24px 38px",
        borderTop: "1px solid rgba(255,255,255,0.055)",
        background: "#090909",
        position: "relative", zIndex: 1,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, justifyContent: "center" }}>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, rgba(255,255,255,0.08))" }} />
          <span style={{ color: "#333", fontSize: 16 }}>✦</span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, rgba(255,255,255,0.08))" }} />
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginBottom: 24 }}>
          <a
            href="https://www.instagram.com/kakagrilljubail?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn btn-ig"
          >
            <IgIcon />
            @kakagrilljubail
          </a>
          <a
            href="https://www.kakagrill.com"
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn btn-web"
          >
            <WebIcon />
            www.kakagrill.com
          </a>
        </div>

        <div style={{
          color: "#2e2e2e", fontSize: 10,
          fontFamily: "'Barlow Condensed', sans-serif",
          letterSpacing: 2.5, textTransform: "uppercase",
        }}>
          © 2026 Kaka Grill · All rights reserved
        </div>
      </footer>
    </div>
  );
}