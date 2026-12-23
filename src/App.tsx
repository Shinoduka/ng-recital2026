import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { performances, type Performance } from "./performances";
import { texts } from "./texts";
import "./App.css";
import "./OverdriveBackground.css";
import { LeaveNote, NoteTrigger } from "./LeaveNote";

const INITIAL = {
  left: { x1: 158, y1: 170, x2: 30, y2: 569 },
  right: { x1: 162, y1: 170, x2: 290, y2: 569 },
};

export default function App() {
  const stageRef = useRef<HTMLElement>(null);

  const pointer = useRef<{
    id: number;
    startY: number;
    lastY: number;
    lastTime: number;
    velocity: number;
    startPosition: number;
  } | null>(null);

  const positionRef = useRef(0);
  const motionRef = useRef<gsap.core.Tween | null>(null);
  const wheelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blockTapUntil = useRef(0);

  const [position, setPosition] = useState(0);
  const [dragging, setDragging] = useState(false);

  const activeRef = useRef(0);

  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<Performance | null>(null);
  const [showCards, setShowCards] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const closingNoteRef = useRef(false);


  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => setReduceMotion(mq.matches);

    update();

    mq.addEventListener("change", update);

    return () => mq.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const stage = stageRef.current;

    if (!stage) return;

    const ctx = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.set(".road-left", { attr: INITIAL.left });
      gsap.set(".road-right", { attr: INITIAL.right });
      if (!reduced) {
        const intro = gsap.timeline();
        intro.fromTo(".road-left, .road-right", { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0);
        intro.fromTo(".road-reveal", { attr: { y: 569, height: 0 } }, { attr: { y: 145, height: 424 }, duration: 1.15, ease: "power3.inOut" }, 0);
        intro.fromTo(".road-title", { opacity: 0 }, { opacity: 1, duration: 0.65, ease: "power2.out", clearProps: "opacity" }, 0.8);
        intro.fromTo(".start-controls", { opacity: 0, visibility: "hidden" }, { opacity: 1, visibility: "visible", duration: 0.45, clearProps: "opacity,visibility" }, 1.25);
      }

      gsap.set(".horizon", {
        opacity: 0.45,
      });

      gsap.set(".cross-glow", {
        opacity: 0,
        scale: 0,
        transformOrigin: "50% 50%",
      });
    }, stage);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!selected || noteOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDetail();
        return;
      }
      if (event.key === "Tab") {
        const nodes = stageRef.current?.querySelectorAll<HTMLElement>(".collaboration-detail button:not([disabled]), .collaboration-detail a[href], .collaboration-detail [tabindex='0']");
        if (!nodes?.length) return;
        const first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && (document.activeElement === first || !stageRef.current?.querySelector(".collaboration-detail")?.contains(document.activeElement))) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !stageRef.current?.querySelector(".collaboration-detail")?.contains(document.activeElement))) {
          event.preventDefault(); first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);

    return () =>
      document.removeEventListener("keydown", onKey);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, noteOpen]);

  const isAnniversary = selected?.id === "M10";

  // OP (M01) is a collaboration between its choreographer and the instructors.
  const collaborationNames = selected
    ? [
        ...selected.instructors.map((member) => member.name),
        ...(selected.id === "M01" && selected.type === "official" &&
        selected.instructors.length === 1 ? ["講師陣"] : []),
      ]
    : [];

  useLayoutEffect(() => {
    if (!selected || (!isAnniversary && selected.type !== "official") || !stageRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const crosses = stageRef.current?.querySelectorAll<SVGSVGElement>(".collaboration-cross");
      crosses?.forEach((cross) => {
        const a = cross.querySelectorAll<SVGLineElement>(".collaboration-line-a line");
        const b = cross.querySelectorAll<SVGLineElement>(".collaboration-line-b line");
        // Keep the road's endpoint orientation continuous through the crossing.
        const roadA = { x1: 15, y1: -30, x2: -29, y2: 61 };
        const roadB = { x1: 17, y1: -30, x2: 61, y2: 61 };
        const bigA = isAnniversary
          ? { x1: 5, y1: -6, x2: 5, y2: 38 }
          : { x1: -6, y1: -6, x2: 38, y2: 38 };
        const bigB = isAnniversary
          ? { x1: 27, y1: -6, x2: 27, y2: 38 }
          : { x1: 38, y1: -6, x2: -6, y2: 38 };
        const endA = isAnniversary
          ? { x1: 10, y1: 3, x2: 10, y2: 29 }
          : { x1: 6, y1: 6, x2: 26, y2: 26 };
        const endB = isAnniversary
          ? { x1: 22, y1: 3, x2: 22, y2: 29 }
          : { x1: 26, y1: 6, x2: 6, y2: 26 };
        gsap.set(a, { attr: roadA });
        gsap.set(b, { attr: roadB });
        const tl = gsap.timeline();
        tl.to(a, { attr: bigA, duration: .6, ease: "power2.inOut" }, 0)
          .to(b, { attr: bigB, duration: .6, ease: "power2.inOut" }, 0)
          .to(a, { attr: endA, duration: .4, ease: "power2.out" }, .6)
          .to(b, { attr: endB, duration: .4, ease: "power2.out" }, .6)
          .fromTo(cross.querySelectorAll(".collaboration-glow-a, .collaboration-glow-b"),
            { opacity: .55 }, { opacity: .9, duration: .15 }, .45)
          .to(cross.querySelectorAll(".collaboration-glow-a, .collaboration-glow-b"),
            { opacity: .55, duration: .4 }, .6);
        if (isAnniversary) {
          const label = stageRef.current?.querySelector(".anniversary-text");
          if (label) tl.fromTo(label, { opacity: 0, x: 8 },
            { opacity: 1, x: 0, duration: .4, ease: "power2.out" }, .6);
        }
      });
    }, stageRef);
    return () => ctx.revert();
  }, [selected, isAnniversary]);

  const clamp = (value: number) =>
    Math.max(
      0,
      Math.min(performances.length - 1, value),
    );

  const updatePosition = (value: number) => {
    const next = clamp(value);

    positionRef.current = next;
    setPosition(next);

    const nearest = Math.round(next);

    activeRef.current = nearest;
    setActive(nearest);
  };

  const snapTo = (
    target: number,
    velocity = 0,
  ) => {
    motionRef.current?.kill();

    const model = {
      value: positionRef.current,
    };

    const destination = clamp(
      Math.round(target),
    );

    if (reduceMotion) {
      updatePosition(destination);
      return;
    }

    motionRef.current = gsap.to(model, {
      value: destination,

      duration: Math.min(
        0.85,
        Math.max(
          0.25,
          0.38 +
            Math.abs(
              destination - model.value,
            ) *
              0.13,
        ),
      ),

      ease:
        Math.abs(velocity) > 0.002
          ? "power3.out"
          : "power2.out",

      onUpdate: () =>
        updatePosition(model.value),

      onComplete: () =>
        updatePosition(destination),
    });
  };

  const goTo = (index: number) => {
    if (
      selected ||
      !showCards
    ) {
      return;
    }

    snapTo(index);
  };

  useEffect(
    () => () => {
      motionRef.current?.kill();

      if (wheelTimer.current) {
        clearTimeout(wheelTimer.current);
      }
    },
    [],
  );

  const returnFocusRef = useRef<HTMLElement | null>(null);
  const closingDetailRef = useRef(false);

  // Keep the browser history in sync with the three pamphlet screens.
  useEffect(() => {
    const history = window.history;

    const restoreScreen = () => {
      closingDetailRef.current = false;
      motionRef.current?.kill();
      if (wheelTimer.current) clearTimeout(wheelTimer.current);
      pointer.current = null;
      setDragging(false);

      const state = history.state?.overdrive;
      closingNoteRef.current = false;
      setNoteOpen(state?.noteOpen === true);
      if (state?.screen === "detail") {
        const index = performances.findIndex((p) => p.id === state.performanceId);
        if (index >= 0) {
          positionRef.current = index;
          activeRef.current = index;
          setPosition(index);
          setActive(index);
          setShowCards(true);
          setSelected(performances[index]);
          return;
        }
      }
      setSelected(null);
      setShowCards(state?.screen === "cards");
      if (state?.screen === "cards" && typeof state.index === "number") {
        const index = Math.max(0, Math.min(performances.length - 1, state.index));
        positionRef.current = index;
        activeRef.current = index;
        setPosition(index);
        setActive(index);
      }
    };

    // Preserve existing entries on reload and React StrictMode remounts.
    if (!history.state?.overdrive) {
      history.replaceState({ ...history.state, overdrive: { screen: "home" } }, "");
    }
    restoreScreen();
    window.addEventListener("popstate", restoreScreen);
    return () => window.removeEventListener("popstate", restoreScreen);
  }, []);

  const openNote = () => {
    const history = window.history;
    const state = history.state?.overdrive;
    if (state?.noteOpen || closingDetailRef.current || closingNoteRef.current) return;
    motionRef.current?.kill();
    if (wheelTimer.current) clearTimeout(wheelTimer.current);
    const screen = selected
      ? { screen: "detail", performanceId: selected.id }
      : { screen: showCards ? "cards" : "home", index: activeRef.current };
    history.replaceState({ ...history.state, overdrive: screen }, "");
    history.pushState({ ...history.state, overdrive: { ...screen, noteOpen: true } }, "");
    setNoteOpen(true);
  };

  const closeNote = () => {
    if (closingNoteRef.current) return;
    if (window.history.state?.overdrive?.noteOpen) {
      closingNoteRef.current = true;
      window.history.back();
    } else {
      setNoteOpen(false);
    }
  };

  const enterCards = () => {
    const history = window.history;
    if (history.state?.overdrive?.screen !== "cards") {
      history.pushState({ ...history.state, overdrive: { screen: "cards", index: activeRef.current } }, "");
    }
    setShowCards(true);
  };

  const openDetail = (performance: Performance, card?: HTMLElement) => {
    if (Date.now() < blockTapUntil.current || selected) return;
    motionRef.current?.kill();
    if (wheelTimer.current) clearTimeout(wheelTimer.current);
    const history = window.history;
    if (history.state?.overdrive?.screen === "detail" || closingDetailRef.current) return;
    returnFocusRef.current = card ?? null;
    const index = performances.findIndex((p) => p.id === performance.id);
    history.replaceState({ ...history.state, overdrive: { screen: "cards", index } }, "");
    history.pushState({ ...history.state, overdrive: { screen: "detail", performanceId: performance.id } }, "");
    setSelected(performance);
  };

  const closeDetail = () => {
    if (closingDetailRef.current || noteOpen) return;
    if (window.history.state?.overdrive?.screen === "detail") {
      closingDetailRef.current = true;
      window.history.back();
    } else {
      setSelected(null);
    }
  };

  useLayoutEffect(() => {
    if (selected) {
      stageRef.current?.querySelector<HTMLButtonElement>(".close-button")?.focus({ preventScroll: true });
    } else if (returnFocusRef.current) {
      returnFocusRef.current.focus({ preventScroll: true });
      returnFocusRef.current = null;
    }
  }, [selected]);

  const onPointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    if (
      selected ||
      !showCards ||
      event.button !== 0
    ) {
      return;
    }

    motionRef.current?.kill();

    if (wheelTimer.current) {
      clearTimeout(wheelTimer.current);
    }

    pointer.current = {
      id: event.pointerId,
      startY: event.clientY,
      lastY: event.clientY,
      lastTime: performance.now(),
      velocity: 0,
      startPosition: positionRef.current,
    };

    setDragging(false);
  };

  const onPointerMove = (
    event: React.PointerEvent<HTMLDivElement>,
  ) => {
    const p = pointer.current;

    if (!p || p.id !== event.pointerId) {
      return;
    }

    const now = performance.now();

    const elapsed = Math.max(
      1,
      now - p.lastTime,
    );

    const delta =
      event.clientY - p.startY;

    const pxPerCard = Math.max(
      125,
      Math.min(
        240,
        window.innerHeight * 0.28,
      ),
    );

    const next =
      p.startPosition - delta / pxPerCard;

    if (Math.abs(delta) > 7) {
      blockTapUntil.current =
        Date.now() + 400;

      if (
        !event.currentTarget.hasPointerCapture(
          event.pointerId,
        )
      ) {
        event.currentTarget.setPointerCapture(
          event.pointerId,
        );
      }

      setDragging(true);
    } else if (
      !event.currentTarget.hasPointerCapture(
        event.pointerId,
      )
    ) {
      return;
    }

    p.velocity =
      p.velocity * 0.35 +
      ((p.lastY - event.clientY) /
        pxPerCard /
        elapsed) *
        0.65;

    p.lastY = event.clientY;
    p.lastTime = now;

    updatePosition(next);
  };

  const finishPointer = (
    event: React.PointerEvent<HTMLDivElement>,
    cancelled = false,
  ) => {
    const p = pointer.current;

    if (!p || p.id !== event.pointerId) {
      return;
    }

    pointer.current = null;

    setDragging(false);

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId,
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId,
      );
    }

    const moved =
      Math.abs(
        event.clientY - p.startY,
      ) > 7;

    if (moved) {
      blockTapUntil.current =
        Date.now() + 400;
    }

    if (!moved) {
      return;
    }

    const age =
      performance.now() - p.lastTime;

    const velocity =
      cancelled || age > 100
        ? 0
        : p.velocity;

    const projected =
      positionRef.current +
      velocity * 230;

    snapTo(projected, velocity);
  };

  const onWheel = (
    event: React.WheelEvent<HTMLDivElement>,
  ) => {
    if (
      selected ||
      !showCards
    ) {
      return;
    }

    event.preventDefault();

    motionRef.current?.kill();

    const normalized =
      event.deltaMode === 1
        ? event.deltaY * 16
        : event.deltaMode === 2
          ? event.deltaY *
            window.innerHeight
          : event.deltaY;

    updatePosition(
      positionRef.current +
        Math.max(
          -130,
          Math.min(130, normalized),
        ) /
          220,
    );

    if (wheelTimer.current) {
      clearTimeout(wheelTimer.current);
    }

    wheelTimer.current = setTimeout(
      () =>
        snapTo(positionRef.current),
      140,
    );
  };

  const onJourneyKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
  ) => {
    if (
      selected
    ) {
      return;
    }

    if (
      [
        "ArrowDown",
        "PageDown",
        "ArrowUp",
        "PageUp",
      ].includes(event.key)
    ) {
      event.preventDefault();

      goTo(
        activeRef.current +
          ([
            "ArrowDown",
            "PageDown",
          ].includes(event.key)
            ? 1
            : -1),
      );
    }
  };

  return (
    <main
      className={`stage overdrive-stage${showCards ? " overdrive-stage--cards" : ""}`}
      ref={stageRef}
    >
      <div
        className="overdrive-background"
        aria-hidden="true"
      />

      {!selected && (
        <header
          className={`site-header ${
            showCards ? "site-header--notes" : ""
          }`}
        >
          {showCards ? (
            <>
              <div className="ng-header-meta">
                <span>{texts.date}</span>
                <span>{texts.years}</span>
              </div>

              <NoteTrigger
                variant={
                  active === performances.length - 1
                    ? "final"
                    : "floating"
                }
                onClick={openNote}
              />
            </>
          ) : (
            <>
              <span>{texts.date}</span>
              <span>{texts.years}</span>
            </>
          )}
        </header>
      )}

      <div
        className={`road-title ${
          showCards
            ? "road-title--small"
            : ""
        } ${
          selected
            ? "road-title--hidden"
            : ""
        }`}
      >
        <span className="eyebrow">NEXT GROOOVE SHOWCASE 2027</span>

        <h1>{texts.title}</h1>

        <p>{texts.subtitle}</p>
      </div>

      <svg
        className="motion-svg"
        viewBox="0 0 320 569"
        preserveAspectRatio="none"
        role="img"
        aria-label="水平線へ続く2本の道"
      >
        <defs>
          <clipPath id="road-intro-clip" clipPathUnits="userSpaceOnUse">
            <rect className="road-reveal" x="0" y="145" width="320" height="424" />
          </clipPath>
          <filter id="road-wide-blur" filterUnits="userSpaceOnUse" x="-160" y="0" width="640" height="720" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="15" />
          </filter>
          <filter id="road-near-blur" filterUnits="userSpaceOnUse" x="-80" y="0" width="480" height="680" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
          <filter id="road-core-blur" filterUnits="userSpaceOnUse" x="-40" y="0" width="400" height="640">
            <feGaussianBlur stdDeviation="0.65" />
          </filter>
          <linearGradient id="road-left-color" gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="569">
            <stop offset="0" stopColor="#8ce9cd" stopOpacity="0" />
            <stop offset=".35" stopColor="#21d2b6" stopOpacity=".65" />
            <stop offset="1" stopColor="#00b5b5" />
          </linearGradient>
          <linearGradient id="road-right-color" gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="569">
            <stop offset="0" stopColor="#ffe4b8" stopOpacity="0" />
            <stop offset=".5" stopColor="#ff9c48" stopOpacity=".95" />
            <stop offset="1" stopColor="#e02b69" />
          </linearGradient>
          <linearGradient id="road-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="569">
            <stop offset="0" stopColor="#fff" stopOpacity=".12" />
            <stop offset=".38" stopColor="#fff" stopOpacity=".8" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <radialGradient id="glow-gradient">
            <stop
              offset="0%"
              stopColor="#fff"
              stopOpacity=".9"
            />

            <stop
              offset="100%"
              stopColor="#fff"
              stopOpacity="0"
            />
          </radialGradient>
        </defs>

        <line
          className="horizon"
          x1="0"
          y1="153"
          x2="320"
          y2="153"
          stroke="#fff"
          strokeWidth=".5"
        />

        <g clipPath="url(#road-intro-clip)">
          {/* 遠方を細く、手前を太くした光の面。座標取得用の線と同じ端点を使う。 */}
          {(["left", "right"] as const).map((side) => {
            const { x1, y1, x2, y2 } = INITIAL[side];
            const wedge = (near: number, far: number) =>
              `${x1 - far},${y1} ${x1 + far},${y1} ${x2 + near},${y2} ${x2 - near},${y2}`;
            return (
              <g key={side} className={`road-light-${side}`}>
                <polygon points={wedge(31, 0.5)} fill={`url(#road-${side}-color)`} filter="url(#road-wide-blur)" />
                <polygon points={wedge(7, 0.25)} fill="url(#road-gradient)" opacity=".65" filter="url(#road-near-blur)" />
                <polygon points={wedge(2.4, 0.12)} fill="url(#road-gradient)" filter="url(#road-core-blur)" />
              </g>
            );
          })}
          <line className="road-left" {...INITIAL.left} stroke="transparent" />
          <line className="road-right" {...INITIAL.right} stroke="transparent" />
        </g>

        <circle
          className="cross-glow"
          cx="160"
          cy="284.5"
          r="25"
          fill="url(#glow-gradient)"
        />
      </svg>

      {!showCards && (
        <div className="start-controls">
          <button
            type="button"
            onClick={enterCards}
          >
            INTO THE GROOOVE{" "}
            <span aria-hidden="true">
              ↗
            </span>
          </button>
        </div>
      )}

      {showCards && (
        <>
          <div
            className={`card-scene ${
              selected
                ? "card-scene--hidden"
                : ""
            } ${
              dragging
                ? "card-scene--dragging"
                : ""
            }`}
            onPointerDown={
              onPointerDown
            }
            onPointerMove={
              onPointerMove
            }
            onPointerUp={(event) =>
              finishPointer(event)
            }
            onPointerCancel={(event) =>
              finishPointer(
                event,
                true,
              )
            }
            onWheel={onWheel}
            onKeyDown={
              onJourneyKeyDown
            }
            tabIndex={0}
            aria-label="演目一覧。上下スワイプまたは矢印キーで移動"
          >
            {performances.map(
              (p, i) => {
                const offset =
                  i - position;

                const behind =
                  offset < 0;

                const depth =
                  Math.abs(offset);

                const visible =
                  offset >= -2.7 &&
                  offset <= 1.8;

                const isActive =
                  i === active &&
                  Math.abs(offset) <
                    0.32 &&
                  !dragging;

                const backY =
                  (-29 *
                    (1 -
                      Math.exp(
                        -depth *
                          0.88,
                      ))) /
                  (1 -
                    Math.exp(-1.76));

                const y = behind
                  ? Math.max(
                      -33,
                      backY,
                    )
                  : offset * 68;

                const scale =
                  behind
                    ? Math.max(
                        0.16,
                        Math.exp(
                          -depth *
                            0.47,
                        ),
                      )
                    : 1 +
                      offset * 0.12;

                const opacity =
                  !visible
                    ? 0
                    : behind
                      ? Math.max(
                          0,
                          1 -
                            depth *
                              0.34,
                        )
                      : Math.max(
                          0.22,
                          1 -
                            offset *
                              0.55,
                        );

                const brightness =
                  behind
                    ? Math.max(
                        0.35,
                        1 -
                          depth *
                            0.26,
                      )
                    : Math.max(
                        0.4,
                        1 -
                          offset *
                            0.4,
                      );

                const cardStyle = {
                  "--accent":
                    p.accent,

                  "--card-y":
                    `${y}vh`,

                  "--card-scale":
                    scale,

                  "--card-opacity":
                    opacity,

                  "--card-filter":
                    `brightness(${brightness}) saturate(${Math.max(
                      0.5,
                      1 -
                        depth *
                          0.18,
                    )})`,

                  zIndex:
                    Math.round(
                      100 -
                        depth * 10 +
                        (behind
                          ? 0
                          : 1),
                    ),

                  visibility:
                    visible
                      ? "visible"
                      : "hidden",
                } as React.CSSProperties;

                return (
                  <button
                    key={p.id}
                    data-index={i}
                    type="button"
                    className={`number-card ${
                      isActive
                        ? "number-card--active"
                        : ""
                    }`}
                    style={cardStyle}
                    aria-label={`${p.id} ${p.title} 詳細を開く`}
                    tabIndex={
                      isActive
                        ? 0
                        : -1
                    }
                    aria-hidden={
                      !isActive
                    }
                    disabled={
                      !isActive
                    }
                    onClick={(
                      event,
                    ) => {
                      if (
                        !pointer.current &&
                        !dragging
                      ) {
                        openDetail(
                          p,
                          event.currentTarget,
                        );
                      }
                    }}
                  >
                    <span className="card-photo" aria-hidden="true" style={p.cover ? { backgroundImage: `url(${p.cover})`, backgroundPosition: p.coverPosition ?? "center" } : undefined} />
                    <span className="card-main">
                      <span className="card-genre">{p.genre}</span>
                      <strong>{p.title}</strong>
                    </span>
                  </button>
                );
              },
            )}
          </div>

          {!selected && (
            <div
              className="journey-controls"
              aria-live="polite"
            >
              <div className="journey-status">
                <span>
                  {String(
                    active + 1,
                  ).padStart(
                    2,
                    "0",
                  )}{" "}
                  /{" "}
                  {String(
                    performances.length,
                  ).padStart(
                    2,
                    "0",
                  )}
                </span>

                {/* <small>
                  ↑ DRAG / SWIPE /
                  SCROLL ↓
                </small> */}
              </div>
            </div>
          )}
        </>
      )}

      {selected && (
        <div
          className="detail-overlay detail-overlay--open collaboration-detail"
          role="dialog"
          aria-modal="true"
          aria-label={`${selected.title} の詳細`}
        >
          <div
            className="detail-backdrop"
            style={
              {
                "--accent":
                  selected.accent,
              } as React.CSSProperties
            }
          />

          <section className="detail-panel">
            <button
              type="button"
              className="close-button"
              onClick={
                closeDetail
              }
              aria-label="詳細を閉じる"
            >
              <span>
                CLOSE
              </span>
            </button>

            <div
              className="detail-hero"
              style={
                {
                  "--accent":
                    selected.accent,
                } as React.CSSProperties
              }
            >
              {selected.cover && (
                <img
                  src={
                    selected.cover
                  }
                  alt=""
                  className="detail-cover"
                />
              )}

              <div className="detail-hero-content">
                <span className="detail-kicker">
                  {selected.id} /{" "}
                  {selected.type ===
                  "official"
                    ? "OFFICIAL NUMBER"
                    : "VOLUNTARY NUMBER"}
                </span>

                <h2>
                  {selected.title}
                </h2>

                <p>
                  {selected.genre}
                </p>
              </div>
            </div>
            <div className="detail-body">
              {isAnniversary ? (
                <section className="collaboration" aria-label="11周年企画">
                  <div className="collaboration-label">ANNIVERSARY SPECIAL</div>
                  <div className="collaboration-names">
                    <span className="collaboration-unit" style={{ gap: ".1em" }} aria-hidden="true">
                      <svg className="collaboration-cross" style={{ width: "1em", height: "1em", flex: "0 0 1em" }} viewBox="0 0 32 32" focusable="false">
                        <g className="collaboration-line collaboration-line-a">
                          <line className="collaboration-glow-a" x1="10" y1="3" x2="10" y2="29" />
                          <line x1="10" y1="3" x2="10" y2="29" />
                        </g>
                        <g className="collaboration-line collaboration-line-b">
                          <line className="collaboration-glow-b" x1="22" y1="3" x2="22" y2="29" />
                          <line x1="22" y1="3" x2="22" y2="29" />
                        </g>
                      </svg>
                      <span className="anniversary-text">周年企画</span>
                    </span>
                  </div>
                </section>
              ) : collaborationNames.length > 0 && (
                <section className="collaboration" aria-label="コレオグラファー">
                  <div className="collaboration-label">CHOREOGRAPHERS</div>
                  <div className="collaboration-names" aria-label={collaborationNames.join(selected.type === "official" ? " × " : "・")}>
                    {collaborationNames.map((name, i) => (
                      <span className="collaboration-unit" key={`${i}-${name}`}>
                        {i > 0 && (selected.type === "official" ? (
                          <svg className="collaboration-cross" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
                            <g className="collaboration-line collaboration-line-a">
                              <line className="collaboration-glow-a" x1="6" y1="6" x2="26" y2="26" />
                              <line x1="6" y1="6" x2="26" y2="26" />
                            </g>
                            <g className="collaboration-line collaboration-line-b">
                              <line className="collaboration-glow-b" x1="26" y1="6" x2="6" y2="26" />
                              <line x1="26" y1="6" x2="6" y2="26" />
                            </g>
                          </svg>
                        ) : <span aria-hidden="true">・</span>)}
                        <span className={`collaboration-name ${selected.type === "official" && collaborationNames.length > 1 ? (i % 2 === 0 ? "collaboration-name-left" : "collaboration-name-right") : ""}`}>{name}</span>
                      </span>
                    ))}
                  </div>
                </section>
              )}
              

              <div className="detail-section-label">
                ABOUT THE NUMBER{" "}
              </div>

              <p className="detail-description">
                {
                  selected.description
                }
              </p>

              <div className="detail-section-label">
                MEMBERS{" "}
                <span>
                  {String(
                    selected
                      .members
                      .length,
                  ).padStart(
                    2,
                    "0",
                  )}
                </span>
              </div>

              <ul className="member-name-list" aria-label="出演メンバー">
                {selected.members.map((member) => (
                  <li key={member.id}>{member.name}</li>
                ))}
              </ul>

              <p className="detail-end">
                Next grooove
              </p>
            </div>
          </section>
        </div>
      )}
    <LeaveNote
      open={noteOpen}
      performanceId={null}
      onClose={closeNote}
    />
    </main>
  );
}
