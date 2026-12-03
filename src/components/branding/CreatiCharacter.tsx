"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

export const CREATI_COLORS = {
  blue: "#1560F6",
  blueLight: "#DCEAFF",
  blueMid: "#7DB1FF",
  orange: "#F78C0B",
  orangeDeep: "#EE7A00",
  navy: "#0D1B4C",
  white: "#FFFFFF",
} as const;

export type CreatiStateId =
  | "idle"
  | "thinking"
  | "creating"
  | "writing"
  | "designing"
  | "generating_images"
  | "organizing"
  | "building"
  | "reviewing"
  | "success"
  | "completed"
  | "error";

export type CreatiExpression =
  | "satisfied"
  | "grabbing"
  | "recovering"
  | "wink"
  | "idea"
  | "squint"
  | "vibing"
  | null;

export const CREATI_STATES: {
  id: CreatiStateId;
  label: string;
  caption: string;
}[] = [
  { id: "idle", label: "Idle", caption: "Gentle floating, breathing & blinking" },
  { id: "thinking", label: "Thinking", caption: "Chin tap, speech dots & scanning ideas" },
  { id: "creating", label: "Creating", caption: "Orbital swoosh & sparkle as concepts form" },
  { id: "writing", label: "Writing", caption: "Drafting structured text onto a page card" },
  { id: "designing", label: "Designing", caption: "Grabbing, moving & aligning visual blocks" },
  { id: "generating_images", label: "Generating", caption: "Revealing custom artwork onto canvas" },
  { id: "organizing", label: "Organizing", caption: "Stacking & structuring layered page blocks" },
  { id: "building", label: "Building", caption: "Assembling full product pages with progress" },
  { id: "reviewing", label: "Reviewing", caption: "Inspecting layout, copy & spacing" },
  { id: "success", label: "Success", caption: "Celebration burst & satisfied smile" },
  { id: "completed", label: "Completed", caption: "Framed final badge with verified mark" },
  { id: "error", label: "Recovering", caption: "Subtle puzzled look & helpful recovery" },
];

const STATES_HIDING_BOTTOM_RIGHT_CORNER = new Set<CreatiStateId>([
  "writing",
  "designing",
  "generating_images",
  "reviewing",
]);

const HAPPY_ARC_EYE_STATES = new Set<CreatiStateId>(["idle", "thinking"]);

interface CreatiCharacterProps {
  state?: CreatiStateId;
  size?: number;
  lookAt?: { x: number; y: number } | null;
  trackCursor?: boolean;
  expressionOverride?: CreatiExpression;
  progress?: number;
  fillFace?: boolean;
  forceReducedMotion?: boolean;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
}

export function CreatiCharacter({
  state = "idle",
  size = 88,
  lookAt = null,
  trackCursor = false,
  expressionOverride = null,
  progress = 0.62,
  fillFace = true,
  forceReducedMotion = false,
  onClick,
  className = "",
  style = {},
  ariaLabel,
}: CreatiCharacterProps) {
  const systemReducedMotion = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setHasMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const hardStatic = Boolean(forceReducedMotion);
  const calmMotion = hasMounted && !hardStatic && Boolean(systemReducedMotion);
  const reduced = hardStatic;
  const svgRef = useRef<SVGSVGElement | null>(null);

  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, {
    stiffness: calmMotion ? 180 : 260,
    damping: calmMotion ? 26 : 24,
  });
  const eyeY = useSpring(rawEyeY, {
    stiffness: calmMotion ? 180 : 260,
    damping: calmMotion ? 26 : 24,
  });
  const mouthX = useTransform(eyeX, (v) => v * 0.42);
  const mouthY = useTransform(eyeY, (v) => v * 0.35);

  const [isBlinking, setIsBlinking] = useState(false);
  const [idleQuirk, setIdleQuirk] = useState<
    null | "glanceLeft" | "glanceRight" | "wink" | "tilt"
  >(null);

  useEffect(() => {
    if (reduced) return;
    let blinkTimeout: ReturnType<typeof setTimeout>;
    let closeTimeout: ReturnType<typeof setTimeout>;
    let cancelled = false;

    function scheduleBlink() {
      const delay = 2400 + Math.random() * 2600;
      blinkTimeout = setTimeout(() => {
        if (cancelled) return;
        setIsBlinking(true);
        closeTimeout = setTimeout(() => {
          if (cancelled) return;
          setIsBlinking(false);
          scheduleBlink();
        }, 125);
      }, delay);
    }

    scheduleBlink();
    return () => {
      cancelled = true;
      clearTimeout(blinkTimeout);
      clearTimeout(closeTimeout);
    };
  }, [reduced]);

  useEffect(() => {
    if (reduced || state !== "idle" || expressionOverride) {
      const id = requestAnimationFrame(() => setIdleQuirk(null));
      return () => cancelAnimationFrame(id);
    }

    let startTimer: ReturnType<typeof setTimeout>;
    let endTimer: ReturnType<typeof setTimeout>;
    let cancelled = false;
    const quirks: Array<"glanceLeft" | "glanceRight" | "wink" | "tilt"> =
      calmMotion
        ? ["wink"]
        : trackCursor
          ? ["wink", "tilt"]
          : ["glanceLeft", "glanceRight", "wink", "tilt"];

    function scheduleQuirk() {
      const wait = 3000 + Math.random() * 2200;
      startTimer = setTimeout(() => {
        if (cancelled) return;
        const pick = quirks[Math.floor(Math.random() * quirks.length)];
        setIdleQuirk(pick);
        endTimer = setTimeout(() => {
          if (cancelled) return;
          setIdleQuirk(null);
          scheduleQuirk();
        }, pick === "wink" ? 650 : 1150);
      }, wait);
    }

    scheduleQuirk();
    return () => {
      cancelled = true;
      clearTimeout(startTimer);
      clearTimeout(endTimer);
    };
  }, [reduced, calmMotion, state, expressionOverride, lookAt, trackCursor]);

  const activeExpr = expressionOverride || (idleQuirk === "wink" ? "wink" : null);
  const isRecovering = activeExpr === "recovering";
  const isWinking = activeExpr === "wink";
  const isIdea = activeExpr === "idea";
  const isSquinting = activeExpr === "squint";
  const isVibing = activeExpr === "vibing";
  const isSatisfied =
    activeExpr === "satisfied" || isVibing || isRecovering;
  const isError = state === "error" && !isRecovering;
  const isGrabbing = activeExpr === "grabbing";
  const showBlush = isSatisfied || isWinking || isVibing || state === "success";
  const trackingActive =
    hasMounted && trackCursor && !reduced && HAPPY_ARC_EYE_STATES.has(state);
  const useArcEyes =
    !isError &&
    !isGrabbing &&
    !isWinking &&
    !isIdea &&
    !isSquinting &&
    (isSatisfied ||
      (HAPPY_ARC_EYE_STATES.has(state) &&
        !lookAt &&
        !idleQuirk &&
        !trackingActive));

  const clampedX = lookAt ? Math.max(-1, Math.min(1, Number(lookAt.x) || 0)) : 0;
  const clampedY = lookAt ? Math.max(-1, Math.min(1, Number(lookAt.y) || 0)) : 0;

  let defaultGazeX = 0;
  let defaultGazeY = 0;
  if (!lookAt) {
    if (idleQuirk === "glanceLeft") {
      defaultGazeX = -0.68;
      defaultGazeY = -0.15;
    } else if (idleQuirk === "glanceRight") {
      defaultGazeX = 0.68;
      defaultGazeY = -0.15;
    } else if (isIdea) {
      defaultGazeX = 0.15;
      defaultGazeY = -0.35;
    } else if (
      state === "designing" ||
      state === "writing" ||
      state === "generating_images" ||
      state === "reviewing"
    ) {
      defaultGazeX = 0.28;
      defaultGazeY = 0.2;
    } else if (state === "thinking" && !trackCursor) {
      defaultGazeX = 0.22;
      defaultGazeY = -0.15;
    }
  }

  useEffect(() => {
    if (reduced) {
      rawEyeX.set(0);
      rawEyeY.set(0);
      eyeX.jump(0);
      eyeY.jump(0);
      return;
    }
    if (lookAt) {
      rawEyeX.set(clampedX * 5.2);
      rawEyeY.set(clampedY * 3.8);
      return;
    }
    if (!trackCursor) {
      rawEyeX.set(defaultGazeX * 5.2);
      rawEyeY.set(defaultGazeY * 3.8);
    }
  }, [
    reduced,
    lookAt,
    trackCursor,
    clampedX,
    clampedY,
    defaultGazeX,
    defaultGazeY,
    rawEyeX,
    rawEyeY,
    eyeX,
    eyeY,
  ]);

  useEffect(() => {
    if (!reduced && trackCursor && !lookAt) {
      rawEyeX.set(0);
      rawEyeY.set(0);
    }
  }, [reduced, trackCursor, lookAt, rawEyeX, rawEyeY]);

  useEffect(() => {
    if (
      !hasMounted ||
      !trackCursor ||
      reduced ||
      lookAt ||
      typeof window === "undefined"
    )
      return;
    const finePointer =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(pointer: fine)").matches
        : true;
    if (!finePointer) return;

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType === "touch" || !svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const nx = Math.tanh((event.clientX - centerX) / 240);
      const ny = Math.tanh((event.clientY - centerY) / 170);
      rawEyeX.set(nx * 5.8);
      rawEyeY.set(ny * 4.4);
    }

    function resetGaze() {
      rawEyeX.set(0);
      rawEyeY.set(0);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", resetGaze);
    window.addEventListener("blur", resetGaze);
    document.documentElement?.addEventListener("pointerleave", resetGaze);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", resetGaze);
      window.removeEventListener("blur", resetGaze);
      document.documentElement?.removeEventListener("pointerleave", resetGaze);
    };
  }, [hasMounted, trackCursor, reduced, lookAt, rawEyeX, rawEyeY]);

  const hideBottomRightCorner = STATES_HIDING_BOTTOM_RIGHT_CORNER.has(state);

  const bodyMotion = reduced
    ? { animate: { y: 0, x: 0, rotate: 0, scale: 1 }, transition: { duration: 0 } }
    : calmMotion
      ? {
          animate: { y: [0, -2.5, 0], x: 0, rotate: 0, scale: 1 },
          transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" as const },
        }
      : (() => {
          switch (state) {
            case "idle":
              if (idleQuirk === "tilt") {
                return {
                  animate: { y: -3.5, x: 0, rotate: -5.5, scale: 1.02 },
                  transition: { type: "spring" as const, stiffness: 260, damping: 18 },
                };
              }
              return {
                animate: {
                  y: [0, -5.5, 0],
                  x: 0,
                  rotate: [-1.4, 1.4, -1.4],
                  scale: [1, 1.02, 1],
                },
                transition: { duration: 3.1, repeat: Infinity, ease: "easeInOut" as const },
              };
            case "thinking":
              return {
                animate: { x: [-2, 2, -2], y: [0, -4, 0], rotate: [-3.5, 3.5, -3.5], scale: 1 },
                transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" as const },
              };
            case "creating":
              return {
                animate: { y: [0, -4.5, 0], x: 0, rotate: [-2.2, 2.2, -2.2], scale: [1, 1.025, 1] },
                transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" as const },
              };
            case "writing":
              return {
                animate: { x: [0, 2, -1.5, 2, 0], y: [0, -2.5, 0], rotate: [-1, 1, -1], scale: 1 },
                transition: { duration: 1.7, repeat: Infinity, ease: "easeInOut" as const },
              };
            case "designing":
            case "generating_images":
              return {
                animate: { y: [0, -4, 0], x: [-1.5, 1.5, -1.5], rotate: [-2.4, 2, -2.4], scale: [1, 1.02, 1] },
                transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" as const },
              };
            case "organizing":
            case "building":
              return {
                animate: { y: [0, -3.8, 0], x: 0, rotate: [-1.2, 1.2, -1.2], scale: 1 },
                transition: { duration: 1.9, repeat: Infinity, ease: "easeInOut" as const },
              };
            case "reviewing":
              return {
                animate: { x: [-2.5, 2.5, -2.5], y: [0, -2, 0], rotate: [-2, 2.2, -2], scale: 1 },
                transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" as const },
              };
            case "success":
            case "completed":
              return {
                animate: { y: [0, -5.5, 0, -2.5, 0], x: 0, rotate: 0, scale: [1, 1.05, 0.99, 1.02, 1] },
                transition: { duration: 1.5, repeat: Infinity, repeatDelay: 1.4, ease: "easeOut" as const },
              };
            case "error":
              return isRecovering
                ? { animate: { y: [0, -3, 0], x: 0, rotate: 0, scale: 1 }, transition: { duration: 0.65, ease: "easeOut" as const } }
                : {
                    animate: { rotate: [0, -5.5, 4.5, -2.5, 0], x: [0, -2, 2, -1, 0], y: 0, scale: 1 },
                    transition: { duration: 0.9, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" as const },
                  };
            default:
              return { animate: { y: 0, x: 0, rotate: 0, scale: 1 }, transition: { duration: 0.25 } };
          }
        })();

  const frameShiftY = state === "organizing" || state === "building" ? -8 : 0;
  const coreScale = state === "completed" ? 0.76 : 1;

  const mouthPath = (() => {
    if (isError) return "M 51 69 Q 55.5 65.5 60 69 Q 64.5 72.5 69 69";
    if (isSquinting) return "M 54 68.5 L 66 67";
    if (isGrabbing) return "M 54.5 68.5 Q 60 72.5 65.5 68.5";
    if (isIdea) return "M 51 66 Q 60 78 69 66";
    if (isWinking) return "M 51 66 Q 61 76.5 70 64.5";
    if (state === "idle" || state === "success" || isSatisfied)
      return "M 50.5 65.5 Q 60 76.5 69.5 65.5";
    if (
      state === "thinking" ||
      state === "creating" ||
      state === "reviewing" ||
      state === "building"
    )
      return "M 54 67.5 Q 60 73 66 67.5";
    return "M 52 66.5 Q 60 74.5 68 66.5";
  })();

  const clampedProgress = Math.max(0.08, Math.min(1, progress));
  const bracketPull =
    isGrabbing && !reduced && !calmMotion
      ? 1.8
      : isSquinting && !reduced && !calmMotion
        ? -2.2
        : 0;

  return (
    <motion.svg
      ref={svgRef}
      data-creati-state={state}
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={ariaLabel || `Creati AI: ${state}`}
      className={className}
      onClick={onClick || undefined}
      whileTap={onClick && !reduced ? { scale: 0.9 } : undefined}
      style={{
        display: "block",
        overflow: "visible",
        userSelect: "none",
        flexShrink: 0,
        cursor: onClick ? "pointer" : undefined,
        ...style,
      }}
      animate={bodyMotion.animate}
      transition={bodyMotion.transition}
    >
      {/* COMPLETED: Outer rounded blue container */}
      <AnimatePresence>
        {state === "completed" && (
          <motion.rect
            key="completed-outer-frame"
            x="18"
            y="18"
            width="84"
            height="84"
            rx="22"
            stroke={CREATI_COLORS.blue}
            strokeWidth="5.5"
            fill={CREATI_COLORS.white}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            style={{ transformOrigin: "60px 60px" }}
          />
        )}
      </AnimatePresence>

      {/* CREATING: Back segment of orange orbital ring */}
      <AnimatePresence>
        {state === "creating" && (
          <motion.path
            key="creating-orbit-back"
            d="M 27 65 C 12 73, 14 87, 36 86"
            stroke={CREATI_COLORS.orange}
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
            style={{ transformOrigin: "60px 62px" }}
          />
        )}
      </AnimatePresence>

      {/* ORGANIZING: Stacked isometric layers underneath Creati */}
      <AnimatePresence>
        {state === "organizing" && (
          <motion.g
            key="organizing-layers"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25 }}
          >
            <motion.path
              d="M 60 112 L 29 98 L 60 85 L 91 98 Z"
              fill={CREATI_COLORS.white}
              stroke={CREATI_COLORS.navy}
              strokeWidth="3.5"
              strokeLinejoin="round"
              animate={reduced ? {} : { y: [0, 1.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M 60 103 L 29 89 L 60 76 L 91 89 Z"
              fill={CREATI_COLORS.orange}
              stroke={CREATI_COLORS.orange}
              strokeWidth="2"
              strokeLinejoin="round"
              animate={reduced ? {} : { y: [0, -1.5, 0] }}
              transition={{ duration: 2, delay: 0.15, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path
              d="M 60 94 L 29 80 L 60 67 L 91 80 Z"
              fill={CREATI_COLORS.white}
              stroke={CREATI_COLORS.navy}
              strokeWidth="3.5"
              strokeLinejoin="round"
              animate={reduced ? {} : { y: [0, -3, 0] }}
              transition={{ duration: 2, delay: 0.3, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.g>
        )}
      </AnimatePresence>

      {/* MASTER CREATI CORE */}
      <motion.g
        animate={{
          y: frameShiftY,
          scale:
            isIdea && !reduced && !calmMotion
              ? [coreScale, coreScale * 1.05, coreScale]
              : coreScale,
        }}
        transition={
          isIdea && !reduced && !calmMotion
            ? { duration: 0.55, ease: "easeOut" }
            : { type: "spring", stiffness: 260, damping: 24 }
        }
        style={{ transformOrigin: "60px 60px" }}
      >
        {fillFace && (
          <rect
            x="30"
            y="29"
            width="60"
            height="61"
            rx="13"
            fill={CREATI_COLORS.white}
          />
        )}
        <g
          stroke={CREATI_COLORS.blue}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <motion.path
            d="M 30 48 V 41 C 30 34.4 35.4 29 42 29 H 49"
            animate={bracketPull !== 0 ? { x: -bracketPull, y: -bracketPull } : { x: 0, y: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
          />
          <motion.path
            d="M 71 29 H 78 C 84.6 29 90 34.4 90 41 V 48"
            animate={bracketPull !== 0 ? { x: bracketPull, y: -bracketPull } : { x: 0, y: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
          />
          <motion.path
            d="M 30 71 V 78 C 30 84.6 35.4 90 42 90 H 49"
            animate={bracketPull !== 0 ? { x: -bracketPull, y: bracketPull } : { x: 0, y: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
          />
          <motion.path
            d="M 90 71 V 78 C 90 84.6 84.6 90 78 90 H 71"
            initial={false}
            animate={{
              opacity: hideBottomRightCorner ? 0 : 1,
              scale: hideBottomRightCorner ? 0.85 : 1,
              x: bracketPull,
              y: bracketPull,
            }}
            transition={{ duration: 0.18 }}
            style={{ transformOrigin: "82px 82px" }}
          />
        </g>

        {/* EYES */}
        <motion.g data-creati-eyes="true" style={{ x: eyeX, y: eyeY }}>
          {isWinking ? (
            <g>
              <circle cx="48.5" cy="54" r="4.5" fill={CREATI_COLORS.navy} />
              <path
                d="M 66.5 56 C 68.2 49.8 75.8 49.8 77.5 56"
                stroke={CREATI_COLORS.navy}
                strokeWidth="4.6"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ) : isSquinting ? (
            <g stroke={CREATI_COLORS.navy} strokeWidth="4.4" strokeLinecap="round" fill="none">
              <line x1="43" y1="53.5" x2="53" y2="55" />
              <line x1="67" y1="55" x2="77" y2="53.5" />
            </g>
          ) : useArcEyes ? (
            <motion.g
              stroke={CREATI_COLORS.navy}
              strokeWidth="4.6"
              strokeLinecap="round"
              fill="none"
              animate={{ scaleY: isBlinking ? 0.15 : 1 }}
              transition={{ duration: 0.08 }}
              style={{ transformOrigin: "60px 54px" }}
            >
              <path d="M 42.5 56 C 44.2 50 51.8 50 53.5 56" />
              <path d="M 66.5 56 C 68.2 50 75.8 50 77.5 56" />
            </motion.g>
          ) : isError ? (
            <g fill={CREATI_COLORS.navy}>
              <circle cx="48" cy="54.5" r="4.3" />
              <circle cx="72" cy="52.5" r="3.6" />
              <path
                d="M 67.5 45.5 Q 72 43.2 76.5 46"
                stroke={CREATI_COLORS.navy}
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ) : (
            <motion.g
              fill={CREATI_COLORS.navy}
              animate={{ scaleY: isBlinking ? 0.12 : 1 }}
              transition={{ duration: 0.08 }}
              style={{ transformOrigin: "60px 54px" }}
            >
              <circle data-creati-pupil="true" cx="48.5" cy="54" r={isIdea ? 5.1 : isGrabbing ? 4.8 : 4.4} />
              <circle data-creati-pupil="true" cx="71.5" cy="54" r={isIdea ? 5.1 : isGrabbing ? 4.8 : 4.4} />
            </motion.g>
          )}
        </motion.g>

        {/* CHEEKS */}
        <AnimatePresence>
          {showBlush && (
            <motion.g
              key="creator-blush"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              fill={CREATI_COLORS.orange}
            >
              <ellipse cx="42" cy="64" rx="4.2" ry="2.2" />
              <ellipse cx="78" cy="64" rx="4.2" ry="2.2" />
            </motion.g>
          )}
        </AnimatePresence>

        {/* MOUTH */}
        <motion.g data-creati-mouth="true" style={{ x: mouthX, y: mouthY }}>
          <motion.path
            d={mouthPath}
            stroke={CREATI_COLORS.orange}
            strokeWidth="5.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </motion.g>
      </motion.g>

      {/* IDEA SPARK */}
      <AnimatePresence>
        {isIdea && (
          <motion.g
            key="idea-sparks"
            stroke={CREATI_COLORS.orange}
            strokeWidth="4.6"
            strokeLinecap="round"
            initial={{ opacity: 0, scale: 0.5, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: "spring", stiffness: 360, damping: 16 }}
            style={{ transformOrigin: "60px 14px" }}
          >
            <line x1="60" y1="16" x2="60" y2="5" />
            <line x1="48" y1="19" x2="42" y2="10" />
            <line x1="72" y1="19" x2="78" y2="10" />
          </motion.g>
        )}
      </AnimatePresence>

      {/* IDLE RAYS */}
      <AnimatePresence>
        {state === "idle" && (
          <motion.g
            key="idle-rays"
            stroke={CREATI_COLORS.orange}
            strokeWidth="5.2"
            strokeLinecap="round"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={
              reduced
                ? { opacity: 1, scale: 1 }
                : { opacity: [0.85, 1, 0.85], scale: [0.95, 1.06, 0.95] }
            }
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "92px 24px" }}
          >
            <line x1="89" y1="22" x2="94.5" y2="11" />
            <line x1="97" y1="27" x2="107" y2="21.5" />
          </motion.g>
        )}
      </AnimatePresence>

      {/* THINKING */}
      <AnimatePresence>
        {state === "thinking" && (
          <motion.g
            key="thinking-acc"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.25 }}
          >
            <motion.g
              animate={reduced ? {} : { y: [0, -2, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M 76 16 C 76 9.5 82.5 5 92 5 C 101.5 5 108 9.5 108 16 C 108 22.5 101.5 27 92 27 C 89.2 27 86.6 26.5 84.4 25.6 L 78.5 29.5 L 80.5 23.6 C 77.7 21.7 76 19 76 16 Z"
                fill={CREATI_COLORS.blueLight}
                stroke={CREATI_COLORS.navy}
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
              {[85.5, 92, 98.5].map((cx, i) => (
                <motion.circle
                  key={cx}
                  cx={cx}
                  cy="16"
                  r="2.1"
                  fill={CREATI_COLORS.navy}
                  animate={reduced ? {} : { y: [0, -2, 0], opacity: [0.45, 1, 0.45] }}
                  transition={{ duration: 1.1, delay: i * 0.18, repeat: Infinity, ease: "easeInOut" }}
                />
              ))}
            </motion.g>
            <motion.g
              animate={reduced ? {} : { rotate: [-4, 4, -4] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "62px 92px" }}
            >
              <ellipse cx="60" cy="92" rx="9.5" ry="7.2" fill={CREATI_COLORS.orange} />
              <path d="M 64 89 L 73.5 80.5" stroke={CREATI_COLORS.orange} strokeWidth="6" strokeLinecap="round" />
            </motion.g>
          </motion.g>
        )}
      </AnimatePresence>

      {/* CREATING */}
      <AnimatePresence>
        {state === "creating" && (
          <motion.g
            key="creating-front"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
          >
            <motion.path
              d="M 22 76 C 17 95, 62 99, 95 79 C 109 70, 108 55, 92 53"
              stroke={CREATI_COLORS.orange}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
              animate={reduced ? {} : { rotate: [-2, 2, -2] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "60px 72px" }}
            />
            <motion.path
              d="M 96 10 L 99 18.5 L 107.5 21.5 L 99 24.5 L 96 33 L 93 24.5 L 84.5 21.5 L 93 18.5 Z"
              fill={CREATI_COLORS.orange}
              animate={reduced ? {} : { scale: [0.88, 1.14, 0.88], rotate: [0, 14, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "96px 21.5px" }}
            />
          </motion.g>
        )}
      </AnimatePresence>

      {/* WRITING */}
      <AnimatePresence>
        {state === "writing" && (
          <motion.g
            key="writing-card"
            initial={{ opacity: 0, scale: 0.8, y: 6 }}
            animate={reduced ? { opacity: 1, scale: 1, y: 0 } : { opacity: 1, scale: 1, y: [0, -2, 0] }}
            exit={{ opacity: 0, scale: 0.8, y: 6 }}
            transition={{ duration: 1.8, repeat: reduced ? 0 : Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "84px 86px" }}
          >
            <g transform="translate(56, 65) skewX(-12)">
              <rect x="0" y="0" width="46" height="34" rx="7" fill={CREATI_COLORS.white} stroke={CREATI_COLORS.navy} strokeWidth="3.6" />
              <motion.line
                x1="9" y1="11" x2="36" y2="11"
                stroke={CREATI_COLORS.blue} strokeWidth="3.5" strokeLinecap="round"
                animate={reduced ? {} : { pathLength: [0.3, 1, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.line
                x1="9" y1="18.5" x2="33" y2="18.5"
                stroke={CREATI_COLORS.blue} strokeWidth="3.5" strokeLinecap="round"
                animate={reduced ? {} : { pathLength: [0.1, 1, 1] }}
                transition={{ duration: 1.8, delay: 0.25, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.line
                x1="9" y1="26" x2="24" y2="26"
                stroke={CREATI_COLORS.blue} strokeWidth="3.5" strokeLinecap="round"
                animate={reduced ? {} : { pathLength: [0.1, 1, 1] }}
                transition={{ duration: 1.8, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
              />
            </g>
          </motion.g>
        )}
      </AnimatePresence>

      {/* DESIGNING & GENERATING IMAGES */}
      <AnimatePresence>
        {(state === "designing" || state === "generating_images") && (
          <motion.g
            key="media-card"
            initial={{ opacity: 0, scale: 0.78, y: 8 }}
            animate={
              reduced
                ? { opacity: 1, scale: 1, y: 0 }
                : state === "designing"
                  ? { opacity: 1, scale: 1, x: [0, 2.5, -1, 0], y: [0, -3, -1, 0] }
                  : { opacity: 1, scale: [0.96, 1.03, 1], y: [2, -2, 0] }
            }
            exit={{ opacity: 0, scale: 0.78, y: 8 }}
            transition={{ duration: 2.2, repeat: reduced ? 0 : Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "82px 84px" }}
          >
            <g transform="translate(55, 62) skewX(-12)">
              <rect x="0" y="0" width="50" height="37" rx="7" fill={CREATI_COLORS.white} stroke={CREATI_COLORS.navy} strokeWidth="3.6" />
              <rect x="4.5" y="4.5" width="41" height="28" rx="3.5" fill={CREATI_COLORS.blueLight} />
              <motion.path
                d="M 6 32 L 19 16.5 L 28.5 26.5 L 35 20.5 L 44.5 32 Z"
                initial={{ opacity: 1 }}
                fill={state === "generating_images" ? CREATI_COLORS.blueMid : CREATI_COLORS.blue}
                animate={state === "generating_images" && !reduced ? { opacity: [0.45, 1, 0.85] } : { opacity: 1 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                cx="36.5" cy="12" r="4.5" fill={CREATI_COLORS.orange}
                animate={state === "generating_images" && !reduced ? { scale: [0.75, 1.18, 1] } : { scale: 1 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "36.5px 12px" }}
              />
            </g>

            {state === "generating_images" && (
              <motion.path
                d="M 103 44 L 105 49.5 L 110.5 51.5 L 105 53.5 L 103 59 L 101 53.5 L 95.5 51.5 L 101 49.5 Z"
                fill={CREATI_COLORS.orange}
                initial={{ opacity: 0.8, scale: 0.9 }}
                animate={reduced ? {} : { scale: [0.7, 1.15, 0.7], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "103px 51.5px" }}
              />
            )}
          </motion.g>
        )}
      </AnimatePresence>

      {/* BUILDING */}
      <AnimatePresence>
        {state === "building" && (
          <motion.g
            key="building-bar"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25 }}
          >
            <rect x="14" y="92" width="92" height="16" rx="8" fill={CREATI_COLORS.blueLight} stroke={CREATI_COLORS.navy} strokeWidth="3.5" />
            <motion.rect
              x="17.5" y="95.5" width={85 * clampedProgress} height="9" rx="4.5" fill={CREATI_COLORS.orange}
              initial={{ width: Math.max(18, 85 * clampedProgress * 0.65) }}
              animate={
                reduced
                  ? { width: 85 * clampedProgress }
                  : { width: [Math.max(18, 85 * clampedProgress * 0.65), 85 * clampedProgress, Math.max(22, 85 * clampedProgress * 0.78)] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.g>
        )}
      </AnimatePresence>

      {/* REVIEWING */}
      <AnimatePresence>
        {state === "reviewing" && (
          <motion.g
            key="reviewing-lens"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={reduced ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, x: [-2, 3, -2], y: [1, -2.5, 1] }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 2.5, repeat: reduced ? 0 : Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "84px 84px" }}
          >
            <line x1="93" y1="93" x2="106" y2="106" stroke={CREATI_COLORS.orange} strokeWidth="7.2" strokeLinecap="round" />
            <circle cx="82" cy="82" r="15" fill={CREATI_COLORS.blueLight} stroke={CREATI_COLORS.orange} strokeWidth="5.2" />
            <path d="M 75 76.5 A 9 9 0 0 1 84 73.5" stroke={CREATI_COLORS.white} strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </motion.g>
        )}
      </AnimatePresence>

      {/* SUCCESS */}
      <AnimatePresence>
        {state === "success" && (
          <motion.g
            key="success-rays"
            stroke={CREATI_COLORS.orange}
            strokeWidth="5.4"
            strokeLinecap="round"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={reduced ? { opacity: 1, scale: 1 } : { opacity: [0.8, 1, 0.8], scale: [0.92, 1.1, 0.92] }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "60px 24px" }}
          >
            <line x1="30" y1="21" x2="24" y2="10" />
            <line x1="22" y1="29" x2="11" y2="24" />
            <line x1="90" y1="21" x2="96" y2="10" />
            <line x1="98" y1="29" x2="109" y2="24" />
          </motion.g>
        )}
      </AnimatePresence>

      {/* COMPLETED */}
      <AnimatePresence>
        {state === "completed" && (
          <motion.g
            key="completed-badge"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
            style={{ transformOrigin: "92px 92px" }}
          >
            <circle cx="92" cy="92" r="17" fill={CREATI_COLORS.orange} stroke={CREATI_COLORS.white} strokeWidth="3" />
            <path d="M 85.5 92 L 90 96.5 L 99 87" stroke={CREATI_COLORS.white} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </motion.g>
        )}
      </AnimatePresence>

      {/* ERROR / RECOVERY */}
      <AnimatePresence>
        {state === "error" && (
          <motion.g
            key={isRecovering ? "error-recover" : "error-question"}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.22 }}
            style={{ transformOrigin: "96px 22px" }}
          >
            {isRecovering ? (
              <g>
                <circle cx="96" cy="22" r="11" fill={CREATI_COLORS.blueLight} stroke={CREATI_COLORS.blue} strokeWidth="2.6" />
                <path d="M 91.5 22 L 95 25.5 L 101 19" stroke={CREATI_COLORS.blue} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </g>
            ) : (
              <g>
                <circle cx="96" cy="22" r="12" fill="#FFF1E2" stroke={CREATI_COLORS.orange} strokeWidth="2.8" />
                <path d="M 92.8 18.5 C 92.8 16.4 94.3 15.2 96.1 15.2 C 98 15.2 99.4 16.4 99.4 18.1 C 99.4 19.8 97.6 20.6 96.2 21.7 L 96.2 23.3" stroke={CREATI_COLORS.navy} strokeWidth="2.7" strokeLinecap="round" fill="none" />
                <circle cx="96.2" cy="27.2" r="1.5" fill={CREATI_COLORS.navy} />
              </g>
            )}
          </motion.g>
        )}
      </AnimatePresence>
    </motion.svg>
  );
}
