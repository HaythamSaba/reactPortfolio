import { motion, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// How far (in px) below the viewport the deck can be before the remaining
// photos (index >= EAGER_COUNT) start fetching. Large enough that they're
// ready well before scroll reaches them, small enough that they don't load
// on initial page view like the eager ones do.
const LAZY_ROOT_MARGIN = "0px";
const EAGER_COUNT = 2;

const pad = (n) => String(n).padStart(2, "0");
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/**
 * Pose of a card based on its distance `d` from the active slot.
 *   d > 0  → still waiting in the deck: lifted, pushed back, tilted flat
 *   d = 0  → the crest: upright, facing the viewer
 *   d < 0  → folded forward and dropping into the pit below
 *
 * `visibleAhead` caps how many cards can be visible ahead of the crest at
 * once. It used to be a flat 4 — fine for a long deck, but with only 5
 * photos the first-to-last distance is *also* 4, so the whole deck
 * (including the final card) was simultaneously visible from the very
 * start: scrolling off card 1 already showed card 5 fading in. Deriving it
 * from the actual photo count keeps a multi-card peek while guaranteeing
 * the window can never span the entire deck.
 */
function cardPose(d, visibleAhead) {
  if (d >= 0) {
    const tilt = clamp(d, 0, 1);
    return {
      // lift so each waiting card peeks above the one in front of it
      y: -(tilt * 70 + d * 34),
      z: -(tilt * 170 + d * 50), // deep enough that tilted cards never intersect
      rotateX: tilt * 58,
      scale: 1 - Math.min(d, 4) * 0.035,
      opacity: clamp(visibleAhead - d, 0, 1),
    };
  }

  const t = -d;
  return {
    y: t * 340,
    z: t * 30,
    rotateX: -clamp(t, 0, 1.2) * 70,
    scale: 1,
    opacity: clamp(1.6 - t, 0, 1),
  };
}

const CARD_FACE_CLASSES =
  "photo-cascade__card rounded-3xl overflow-hidden";

function CascadeCard({ photo, index, count, active, canLoadRest }) {
  const d = useTransform(active, (a) => index - a);
  // Keep at least 1.5 "active steps" of buffer before the deck's final card
  // can start appearing, however short the deck is.
  const visibleAhead = Math.max(1, count - 2.5);

  const y = useTransform(d, (v) => cardPose(v, visibleAhead).y);
  const z = useTransform(d, (v) => cardPose(v, visibleAhead).z);
  const rotateX = useTransform(d, (v) => cardPose(v, visibleAhead).rotateX);
  const scale = useTransform(d, (v) => cardPose(v, visibleAhead).scale);
  const opacity = useTransform(d, (v) => cardPose(v, visibleAhead).opacity);
  // Fallback for browsers that flatten the 3D context
  const zIndex = useTransform(d, (v) => 100 - Math.round(Math.abs(v) * 10));
  // Caption/title fade faster than the card body: once a card tilts back
  // into the waiting stack (or has folded forward past the crest), its
  // rotateX swings the bottom-anchored figcaption into view again, making
  // text from a card 1-2 steps away appear to float in front of its
  // neighbor. Cutting text opacity to 0 well before the card itself fades
  // keeps only the upright (near-crest) card's text legible.
  const textOpacity = useTransform(d, (v) => clamp(1 - Math.abs(v) * 3.2, 0, 1));

  return (
    <motion.figure
      className={CARD_FACE_CLASSES}
      style={{ y, z, rotateX, scale, opacity, zIndex }}
    >
      <CardFace
        photo={photo}
        index={index}
        count={count}
        textOpacity={textOpacity}
        canLoadRest={canLoadRest}
      />
    </motion.figure>
  );
}

function CardFace({ photo, index, count, textOpacity, canLoadRest = true }) {
  const shouldLoad = index < EAGER_COUNT || canLoadRest;

  return (
    <>
      <img
        {...(shouldLoad ? { src: photo.src } : {})}
        alt={photo.alt}
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full select-none object-cover"
      />
      <div className="photo-cascade__shade pointer-events-none absolute inset-0" aria-hidden="true" />

      <span
        className="absolute left-4 top-4 rounded-full bg-darkBackground/35 px-2.5 py-1 text-xs tracking-widest text-background/90 uppercase backdrop-blur-sm tabular-nums"
        aria-hidden="true"
      >
        {pad(index + 1)} / {pad(count)}
      </span>
      {photo.tag ? (
        <span
          className="absolute right-[18px] top-[21px] text-xs tracking-widest text-background/90 uppercase"
          aria-hidden="true"
        >
          {photo.tag}
        </span>
      ) : null}

      <motion.figcaption
        className="absolute inset-x-5 bottom-5 text-left text-background"
        style={{ opacity: textOpacity }}
      >
        {photo.place ? (
          <span className="mb-1 block text-xs tracking-widest text-primary-400 uppercase">
            {photo.place}
            {photo.year ? ` · ${photo.year}` : ""}
          </span>
        ) : null}
        <strong className="block text-2xl leading-tight tracking-tight">
          {photo.title}
        </strong>
        {photo.caption ? (
          <p className="hidden lg:block mt-1.5 text-sm leading-relaxed text-background/70">
            {photo.caption}
          </p>
        ) : null}
      </motion.figcaption>
    </>
  );
}

/**
 * Scroll-driven 3D card deck. Pass the scroll progress (0 → 1) of the
 * pinned section; the first card is upright at 0, the last one at ~0.95.
 */
function PhotoCascade({ photos, progress }) {
  const reducedMotion = useReducedMotion();
  const count = photos.length;

  const active = useTransform(progress, [0.04, 0.95], [0, count - 1]);
  const counter = useTransform(active, (a) => pad(Math.round(a) + 1));
  const place = useTransform(active, (a) => photos[Math.round(a)]?.place ?? "");

  const rootRef = useRef(null);
  const [canLoadRest, setCanLoadRest] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setCanLoadRest(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCanLoadRest(true);
          observer.disconnect();
        }
      },
      { rootMargin: LAZY_ROOT_MARGIN },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (reducedMotion) {
    return (
      <ul
        ref={rootRef}
        className="grid w-full max-w-[340px] grid-cols-2 list-none gap-3 p-0"
        role="list"
      >
        {photos.map((photo, index) => (
          <li key={photo.src}>
            <figure className={`${CARD_FACE_CLASSES} relative inset-auto aspect-[4/5] h-auto w-full`}>
              <CardFace photo={photo} index={index} count={count} canLoadRest={canLoadRest} />
            </figure>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div ref={rootRef} className="photo-cascade w-[450px] max-w-[90vw] h-[350px]">
      <div className="mb-1 hidden items-baseline gap-2 text-xs tracking-widest text-slate-400 uppercase md:flex">
        <motion.span className="text-3xl font-bold tracking-tight text-primary-400 tabular-nums">
          {counter}
        </motion.span>
        <span>/ {pad(count)}</span>
        <motion.span className="ml-auto normal-case tracking-normal text-secondary-400">
          {place}
        </motion.span>
      </div>

      <div className="photo-cascade__deck">
        <div
          className="photo-cascade__card-slot rounded-3xl bg-transparent opacity-50"
          aria-hidden="true"
        />

        <div className="photo-cascade__stack">
          {photos.map((photo, index) => (
            <CascadeCard
              key={photo.src}
              photo={photo}
              index={index}
              count={count}
              active={active}
              canLoadRest={canLoadRest}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PhotoCascade;
