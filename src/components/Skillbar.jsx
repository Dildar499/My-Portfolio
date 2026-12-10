import { useEffect, useId, useRef, useState } from "react";
import "./Skillbar.css";

const SIZE = 140;
const STROKE = 10;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const clamp = (value) => Math.max(0, Math.min(100, Number(value) || 0));

function SkillBar({ name, percentage }) {
  const [progress, setProgress] = useState(0);
  const cardRef = useRef(null);
  const gradientId = `skill-gradient-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    const target = clamp(percentage);
    let frameId;
    let observer;

    if (typeof window === "undefined") {
      setProgress(target);
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(target);
      return undefined;
    }

    setProgress(0);

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        observer.disconnect();

        const duration = 1600;
        const startTime = performance.now();

        const tick = (currentTime) => {
          const elapsed = Math.min((currentTime - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - elapsed, 3);

          setProgress(target * eased);

          if (elapsed < 1) {
            frameId = requestAnimationFrame(tick);
          }
        };

        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [percentage]);

  const displayValue = Math.round(progress);
  const dashOffset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;
  const skillName = name || "Skill";

  return (
    <article className="skill-card" ref={cardRef}>
      <div
        className="skill-ring"
        role="progressbar"
        aria-label={`${skillName} proficiency`}
        aria-valuenow={displayValue}
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <svg className="skill-ring__svg" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          <defs>
            <linearGradient
              id={gradientId}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2={SIZE}
              y2={SIZE}
            >
              <stop offset="0%" stopColor="#00c0ff" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>

          <circle
            className="skill-ring__track"
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            strokeWidth={STROKE}
            fill="none"
          />

          <circle
            className="skill-ring__value"
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            strokeWidth={STROKE}
            stroke={`url(#${gradientId})`}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        <span className="skill-ring__percent">
          {displayValue}
          <small>%</small>
        </span>
      </div>

      <h3 className="skill-card__name">{skillName}</h3>
    </article>
  );
}

export default SkillBar;
