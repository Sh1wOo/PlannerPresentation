import React, { useState, useRef, useCallback, useMemo } from "react";
import ReactDOM from "react-dom";
import { gsap } from "gsap";
import GradientMesh from "../components/GradientMesh";
import signInPhoto from "../assets/sign-in.png";
import signUpPhoto from "../assets/create_account.png";
import gp_1 from "../assets/gp_1.png";
import gp_2 from "../assets/gp_2.png";
import ap_1 from "../assets/ap_1.png";
import ap_2 from "../assets/ap_2.png";

const shots = [
  { url: signInPhoto, label: "localhost:5173 — Вход" },
  { url: signUpPhoto, label: "localhost:5173/register — Регистрация" },
  { url: gp_1, label: "localhost:5173 — Главная страница ч.1" },
  { url: gp_2, label: "localhost:5173 — Главная страница ч.2" },
  { url: ap_1, label: "localhost:5173/tasks — Все задачи ч.1" },
  { url: ap_2, label: "localhost:5173/tasks — Все задачи ч.2" },
];

const Dot: React.FC<{ c: string }> = ({ c }) => (
  <div
    style={{
      width: "clamp(7px, 1vw, 9px)",
      height: "clamp(7px, 1vw, 9px)",
      borderRadius: "50%",
      background: c,
      flex: "0 0 auto",
    }}
  />
);

interface LightboxProps {
  index: number;
  onClose: () => void;
  onSwitch: (i: number) => void;
}

const Lightbox: React.FC<LightboxProps> = ({ index, onClose, onSwitch }) => {
  const backdropRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const mountRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    backdropRef.current = node;
    const box = node.firstElementChild as HTMLDivElement;
    boxRef.current = box;

    gsap.fromTo(
      node,
      { opacity: 0 },
      { opacity: 1, duration: 0.22, ease: "power2.out" }
    );

    gsap.fromTo(
      box,
      { scale: 0.9, y: 18, opacity: 0 },
      { scale: 1, y: 0, opacity: 1, duration: 0.38, ease: "back.out(1.4)" }
    );
  }, []);

  const handleClose = useCallback(() => {
    const backdrop = backdropRef.current;
    const box = boxRef.current;

    if (!backdrop || !box) {
      onClose();
      return;
    }

    gsap.to(box, {
      scale: 0.95,
      y: 12,
      opacity: 0,
      duration: 0.22,
      ease: "power2.in",
    });

    gsap.to(backdrop, {
      opacity: 0,
      duration: 0.22,
      ease: "power2.in",
      onComplete: onClose,
    });
  }, [onClose]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") {
        onSwitch((index - 1 + shots.length) % shots.length);
      }
      if (e.key === "ArrowRight") {
        onSwitch((index + 1) % shots.length);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleClose, index, onSwitch]);

  const prevIdx = useRef(index);

  React.useEffect(() => {
    const img = imgRef.current;
    if (!img || prevIdx.current === index) return;

    const dir = index > prevIdx.current ? 1 : -1;
    prevIdx.current = index;

    gsap.fromTo(
      img,
      { opacity: 0, x: dir * 24 },
      { opacity: 1, x: 0, duration: 0.24, ease: "power2.out" }
    );
  }, [index]);

  const modal = document.getElementById("modal");
  if (!modal) return null;

  const isMobile = window.innerWidth < 768;

  return ReactDOM.createPortal(
    <div
      ref={mountRef}
      onClick={handleClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(5,5,14,0.88)",
        backdropFilter: "blur(16px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(10px, 2vw, 24px)",
        cursor: "zoom-out",
      }}
    >
      <div
        ref={boxRef}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "min(96vw, 1100px)",
          maxHeight: "92vh",
          display: "grid",
          gridTemplateRows: "auto minmax(0, 1fr)",
          cursor: "default",
          borderRadius: "clamp(12px, 2vw, 18px)",
          overflow: "hidden",
          background: "#0b0b18",
          boxShadow: "0 24px 80px rgba(0,0,0,.65), 0 0 40px rgba(124,92,252,.18)",
        }}
      >
        <div
          style={{
            minHeight: "clamp(40px, 5vw, 48px)",
            background: "#0d0d1c",
            padding: "clamp(.45rem, 1.2vw, .7rem) clamp(.7rem, 1.8vw, 1rem)",
            display: "flex",
            alignItems: "center",
            gap: "clamp(4px, .7vw, 6px)",
            borderBottom: "1px solid rgba(124,92,252,.18)",
          }}
        >
          <Dot c="#ff5f57" />
          <Dot c="#ffbd2e" />
          <Dot c="#28c840" />

          <span
            style={{
              fontSize: "clamp(.58rem, 1.4vw, .74rem)",
              color: "var(--text-muted)",
              marginLeft: 8,
              fontFamily: "var(--font-mono)",
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
            }}
          >
            {shots[index].label}
          </span>

          <button
            onClick={handleClose}
            style={{
              marginLeft: "auto",
              background: "rgba(255,95,87,.1)",
              border: "1px solid rgba(255,95,87,.22)",
              borderRadius: 8,
              color: "#ff5f57",
              fontSize: "clamp(.6rem, 1.3vw, .72rem)",
              padding: "clamp(.2rem, .7vw, .32rem) clamp(.45rem, 1.3vw, .75rem)",
              cursor: "pointer",
              fontFamily: "var(--font-mono)",
              flex: "0 0 auto",
            }}
          >
            ✕
          </button>
        </div>

        <div
          style={{
            position: "relative",
            minHeight: 0,
            background: "#090912",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "clamp(8px, 1.2vw, 14px)",
          }}
        >
          <img
            ref={imgRef}
            src={shots[index].url}
            alt={shots[index].label}
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              maxHeight: "calc(92vh - 70px)",
              objectFit: "contain",
              borderRadius: "clamp(8px, 1vw, 12px)",
              border: "1px solid rgba(124,92,252,.18)",
            }}
          />

          {shots.length > 1 && (
            <>
              <button
                onClick={() => onSwitch((index - 1 + shots.length) % shots.length)}
                style={{
                  position: "absolute",
                  left: isMobile ? 10 : 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "clamp(34px, 5vw, 42px)",
                  height: "clamp(34px, 5vw, 42px)",
                  borderRadius: "50%",
                  background: "rgba(124,92,252,.18)",
                  border: "1px solid rgba(124,92,252,.28)",
                  color: "var(--accent2)",
                  fontSize: "clamp(1.2rem, 2vw, 1.5rem)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  backdropFilter: "blur(8px)",
                }}
              >
                ‹
              </button>

              <button
                onClick={() => onSwitch((index + 1) % shots.length)}
                style={{
                  position: "absolute",
                  right: isMobile ? 10 : 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: "clamp(34px, 5vw, 42px)",
                  height: "clamp(34px, 5vw, 42px)",
                  borderRadius: "50%",
                  background: "rgba(124,92,252,.18)",
                  border: "1px solid rgba(124,92,252,.28)",
                  color: "var(--accent2)",
                  fontSize: "clamp(1.2rem, 2vw, 1.5rem)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  backdropFilter: "blur(8px)",
                }}
              >
                ›
              </button>
            </>
          )}
        </div>

        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: "clamp(8px, 1.5vw, 14px)",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 7,
            padding: "6px 10px",
            borderRadius: 999,
            background: "rgba(10,10,20,.42)",
            backdropFilter: "blur(8px)",
          }}
        >
          {shots.map((_, i) => (
            <button
              key={i}
              onClick={() => onSwitch(i)}
              aria-label={`Открыть скриншот ${i + 1}`}
              style={{
                width: i === index ? 18 : 7,
                height: 7,
                borderRadius: 999,
                cursor: "pointer",
                background:
                  i === index ? "var(--accent1)" : "rgba(124,92,252,.3)",
                transition: "all .25s ease",
              }}
            />
          ))}
        </div>
      </div>
    </div>,
    modal
  );
};

const Slide06Demo: React.FC = () => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const gridStyle = useMemo<React.CSSProperties>(
    () => ({
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))",
      gap: "clamp(.75rem, 1.8vw, 1rem)",
      alignItems: "start",
    }),
    []
  );

  return (
    <>
      <section
        style={{
          width: "100%",
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          padding: "clamp(.75rem, 2vw, 1.5rem) 0",
        }}
      >
        <GradientMesh
          blobs={[
            {
              width: 420,
              height: 420,
              top: "-100px",
              left: "-100px",
              color: "var(--accent1)",
              opacity: 0.11,
            },
            {
              width: 280,
              height: 280,
              bottom: "-70px",
              right: "-50px",
              color: "var(--accent2)",
              opacity: 0.09,
            },
          ]}
        />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            width: "min(100%, 1200px)",
            padding: "clamp(1rem, 3vw, 2.5rem)",
          }}
        >
          <div className="badge reveal">Показ интерфейса</div>

          <h2
            className="font-display reveal"
            style={{
              fontSize: "clamp(1.5rem, 3.5vw, 2.7rem)",
              lineHeight: 1.08,
              fontWeight: 700,
              marginBottom: "clamp(.6rem, 1.2vw, 1rem)",
              maxWidth: "18ch",
            }}
          >
            Демонстрация <em style={{ color: "var(--accent2)" }}>интерфейса</em>
          </h2>

          <p
            className="reveal"
            style={{
              fontSize: "clamp(.72rem, 1.2vw, .9rem)",
              color: "var(--text-muted)",
              marginBottom: "clamp(.9rem, 1.5vw, 1.2rem)",
              letterSpacing: ".04em",
            }}
          >
            Нажми на скриншот, чтобы открыть полноэкранный просмотр
          </p>

          <div className="reveal" style={gridStyle}>
            {shots.map((s, i) => (
              <button
                key={i}
                className="screen-frame"
                onClick={() => setLightboxIdx(i)}
                aria-label={`Открыть: ${s.label}`}
                style={{
                  cursor: "zoom-in",
                  transition: "transform .25s ease, box-shadow .25s ease",
                  overflow: "hidden",
                  borderRadius: "clamp(12px, 1.4vw, 16px)",
                  border: "1px solid rgba(124,92,252,.15)",
                  background: "rgba(12, 12, 24, .82)",
                  boxShadow: "0 6px 22px rgba(0,0,0,.18)",
                  textAlign: "left",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-4px)";
                  el.style.boxShadow = "0 16px 34px rgba(124,92,252,.18)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "0 6px 22px rgba(0,0,0,.18)";
                }}
              >
                <div
                  style={{
                    background: "#0e0e1c",
                    padding: "clamp(.42rem, 1vw, .6rem) clamp(.65rem, 1.4vw, .9rem)",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    borderBottom: "1px solid rgba(124,92,252,.15)",
                    minHeight: "clamp(36px, 4vw, 42px)",
                  }}
                >
                  <Dot c="#ff5f57" />
                  <Dot c="#ffbd2e" />
                  <Dot c="#28c840" />

                  <span
                    style={{
                      fontSize: "clamp(.6rem, 1vw, .7rem)",
                      color: "var(--text-muted)",
                      marginLeft: 5,
                      fontFamily: "var(--font-mono)",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {s.label}
                  </span>

                  <span
                    style={{
                      marginLeft: "auto",
                      color: "rgba(124,92,252,.42)",
                      fontSize: "clamp(.72rem, 1vw, .8rem)",
                      flex: "0 0 auto",
                    }}
                  >
                    ⤢
                  </span>
                </div>

                <div
                  style={{
                    aspectRatio: "16 / 10",
                    width: "100%",
                    background: "#090912",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={s.url}
                    alt={s.label}
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "block",
                      objectFit: "cover",
                      objectPosition: "top center",
                    }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightboxIdx !== null && (
        <Lightbox
          index={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
          onSwitch={setLightboxIdx}
        />
      )}
    </>
  );
};

export default Slide06Demo;