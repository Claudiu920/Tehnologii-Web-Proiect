import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import styles from "./Layout.module.css";

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

function IPhoneCameraIcon({ isDark, isFlashing }) {
  const bodyFill = isDark ? "#09090b" : "#ffffff";
  const bodyStroke = isDark ? "#4a4a55" : "#d4ccd0";
  const ringFill = isDark ? "#2d2d35" : "#d8dce3";
  const bezelFill = isDark ? "#141418" : "#1f2026";
  const lensFill = isDark ? "#050507" : "#0b0c10";
  const glintOpacity = isDark ? 0.55 : 0.72;
  const flashRing = isDark ? "#52525b" : "#c7ccd4";
  const lidarRing = isDark ? "#52525b" : "#b8bec8";
  const lidarFill = isDark ? "#18181b" : "#27272a";
  const micFill = isDark ? "#71717a" : "#9ca3af";

  const lenses = [
    { cx: 15, cy: 11.5 },
    { cx: 15, cy: 24.5 },
    { cx: 28, cy: 18 },
  ];

  return (
    <svg
      className={styles.cameraIcon}
      viewBox="0 0 84 36"
      width="130"
      height="56"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="81"
        height="33"
        rx="11"
        fill={bodyFill}
        stroke={bodyStroke}
        strokeWidth="1.5"
      />

      {lenses.map((lens) => (
        <g key={`${lens.cx}-${lens.cy}`}>
          <circle cx={lens.cx} cy={lens.cy} r="6" fill={ringFill} />
          <circle cx={lens.cx} cy={lens.cy} r="4.4" fill={bezelFill} />
          <circle cx={lens.cx} cy={lens.cy} r="2.5" fill={lensFill} />
          <circle
            cx={lens.cx + 0.6}
            cy={lens.cy + 0.6}
            r="1.3"
            fill="#2b3d6b"
            opacity="0.7"
          />
          <circle
            cx={lens.cx - 1.1}
            cy={lens.cy - 1.2}
            r="0.85"
            fill="#ffffff"
            opacity={glintOpacity}
          />
        </g>
      ))}

      {/* Bliț LED */}
      <circle cx="69" cy="11.5" r="3.4" fill={flashRing} />
      <circle cx="69" cy="11.5" r="2.5" fill={isFlashing ? "#ffffff" : "#fef3c7"} />
      <circle cx="69" cy="11.5" r="1.2" fill={isFlashing ? "#ffffff" : "#fde68a"} />
      {isFlashing && (
        <circle
          cx="69"
          cy="11.5"
          r="9"
          fill="#fffbe6"
          className={styles.ledBurst}
        />
      )}

      {/* Microfon */}
      <circle cx="61" cy="18" r="1.2" fill={micFill} />

      {/* Senzor LiDAR */}
      <circle cx="69" cy="24.5" r="3.4" fill={lidarRing} />
      <circle cx="69" cy="24.5" r="2.5" fill={lidarFill} />
    </svg>
  );
}

export default function Layout() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  const [isFlashing, setIsFlashing] = useState(false);
  const flashTimerRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    };
  }, []);

  function handleHomeClick() {
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    setIsFlashing(false);
    requestAnimationFrame(() => {
      setIsFlashing(true);
      flashTimerRef.current = setTimeout(() => {
        setIsFlashing(false);
      }, 780);
    });
  }

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.topRow}>
          <Link
            to="/"
            onClick={handleHomeClick}
            className={
              isFlashing
                ? `${styles.homeButton} ${styles.flashing}`
                : styles.homeButton
            }
            aria-label="Înapoi la pagina principală"
          >
            <IPhoneCameraIcon isDark={isDark} isFlashing={isFlashing} />
            <span className={styles.homeLabel}>Home</span>
          </Link>

          <div className={styles.bannerWrapper}>
            <img
              src="/bannersite.jpg"
              alt="Banner PhoneRO"
              className={styles.banner}
            />
          </div>
        </div>

        <div className={styles.inner}>
          <div>
            <span className={styles.logo}>PhoneRO</span>
            <p className={styles.tagline}>
              Cel mai nou magazin de telefoane de pe piața din România.
            </p>
          </div>

          <div className={styles.controls}>
            <nav className={styles.nav} data-testid="nav">
              <NavLink to="/" end className={navClass}>
                Telefoane
              </NavLink>
              <NavLink to="/despre" className={navClass}>
                Despre
              </NavLink>
            </nav>

            <button
              type="button"
              className={styles.themeToggle}
              onClick={() => setIsDark((prev) => !prev)}
            >
              {isDark ? "Mod Luminos ☀️" : "Mod Întunecat 🌙"}
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>Proiect Tehnologii Web</footer>
    </div>
  );
}