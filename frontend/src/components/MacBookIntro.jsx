import { useEffect, useRef, useState } from "react";
import styles from "./MacBookIntro.module.css";

const INTRO_SESSION_KEY = "phonestore_intro_seen";

export default function MacBookIntro({ onEnter }) {
  const [phase, setPhase] = useState("opening");
  const enterTimerRef = useRef(null);

  useEffect(() => {
    const powerTimer = setTimeout(() => setPhase("poweron"), 1250);
    const readyTimer = setTimeout(() => setPhase("ready"), 1950);

    return () => {
      clearTimeout(powerTimer);
      clearTimeout(readyTimer);
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    };
  }, []);

  function handleEnter() {
    if (phase === "entering") return;
    setPhase("entering");
    sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    enterTimerRef.current = setTimeout(() => {
      onEnter();
    }, 620);
  }

  const isLit = phase === "poweron" || phase === "ready" || phase === "entering";
  const isReady = phase === "ready" || phase === "entering";
  const isEntering = phase === "entering";

  return (
    <div
      className={
        isEntering ? `${styles.overlay} ${styles.entering}` : styles.overlay
      }
      role="dialog"
      aria-modal="true"
      aria-label="Introducere PhoneStore"
    >
      <div className={styles.scene}>
        <div
          className={
            isEntering ? `${styles.macbook} ${styles.macbookZoom}` : styles.macbook
          }
        >
          {/* Capacul cu ecranul MacBook */}
          <div className={styles.lid}>
            {/* Spatele metalic vizibil cât capacul e închis / în deschidere */}
            <div className={styles.lidBack} aria-hidden="true">
              <div className={styles.backEmblem} />
            </div>

            {/* Fața ecranului */}
            <div className={styles.lidFront}>
              <div className={styles.bezel}>
                <div className={styles.notch} aria-hidden="true">
                  <span className={styles.webcam} />
                </div>

                <div
                  className={
                    isLit ? `${styles.screen} ${styles.screenLit}` : styles.screen
                  }
                >
                  <div className={styles.bootFlash} aria-hidden="true" />

                  <button
                    type="button"
                    className={
                      isReady
                        ? `${styles.logoButton} ${styles.logoVisible}`
                        : styles.logoButton
                    }
                    onClick={handleEnter}
                    disabled={!isReady}
                    aria-label="Intră în magazinul PhoneStore"
                  >
                    <img
                      src="/phonestore-logo.jpg"
                      alt="Sigla PhoneStore"
                      className={styles.logoImage}
                    />
                    <span className={styles.enterHint}>
                      Apasă pe siglă pentru a intra
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Baza MacBook-ului */}
          <div className={styles.base} aria-hidden="true">
            <div className={styles.hinge} />
            <div
              className={
                isLit
                  ? `${styles.baseDeck} ${styles.baseDeckLit}`
                  : styles.baseDeck
              }
            >
              <div className={styles.keyboardArea} />
              <div className={styles.trackpad} />
            </div>
            <div className={styles.baseFront}>
              <div className={styles.thumbNotch} />
            </div>
          </div>

          <div className={styles.floorShadow} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
