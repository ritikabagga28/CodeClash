import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./SplitText.css";

// Ensure ScrollTrigger is registered safely once
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * SplitText component for character and word-level scroll-triggered animations.
 *
 * @param {string} text - The raw text string to split and animate
 * @param {string} as - The HTML wrapper element tag (e.g. "h1", "h2", "span", "p")
 * @param {string} type - "chars" | "words"
 * @param {string} animation - "slide-up" | "3d-rise" | "fade" | "blur"
 * @param {number} stagger - Delay between animated items (seconds)
 * @param {number} duration - Animation duration (seconds)
 * @param {number} delay - Initial animation delay (seconds)
 * @param {boolean} triggerOnScroll - Whether to trigger via ScrollTrigger
 * @param {object} scrollTriggerOptions - Custom ScrollTrigger options
 * @param {string} className - Additional CSS classes
 */
export default function SplitText({
  text = "",
  as = "span",
  type = "chars",
  animation = "slide-up",
  stagger = 0.022,
  duration = 0.65,
  delay = 0,
  triggerOnScroll = true,
  scrollTriggerOptions = {},
  className = "",
  glowOnComplete = false,
  ...props
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !text) return;

    const targets =
      type === "chars"
        ? containerRef.current.querySelectorAll(".split-char")
        : containerRef.current.querySelectorAll(".split-word");

    if (!targets.length) return;

    // Determine starting animation states
    let initialVars = { opacity: 0 };
    let targetVars = {
      opacity: 1,
      duration,
      delay,
      stagger: {
        each: stagger,
        from: "start",
      },
      ease: "power3.out",
    };

    switch (animation) {
      case "3d-rise":
        initialVars = {
          opacity: 0,
          y: 35,
          rotateX: -45,
          transformPerspective: 600,
        };
        targetVars.y = 0;
        targetVars.rotateX = 0;
        targetVars.ease = "back.out(1.4)";
        break;
      case "fade":
        initialVars = { opacity: 0, y: 15 };
        targetVars.y = 0;
        break;
      case "blur":
        initialVars = { opacity: 0, filter: "blur(8px)", y: 20 };
        targetVars.opacity = 1;
        targetVars.filter = "blur(0px)";
        targetVars.y = 0;
        break;
      case "slide-up":
      default:
        initialVars = { opacity: 0, y: "115%" };
        targetVars.y = "0%";
        break;
    }

    if (glowOnComplete) {
      targetVars.onComplete = () => {
        containerRef.current?.classList.add("glow-reveal");
      };
    }

    // ScrollTrigger or instant tween
    let tween;
    if (triggerOnScroll) {
      tween = gsap.fromTo(targets, initialVars, {
        ...targetVars,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 88%",
          toggleActions: "play none none none",
          once: true,
          ...scrollTriggerOptions,
        },
      });
    } else {
      tween = gsap.fromTo(targets, initialVars, targetVars);
    }

    return () => {
      if (tween?.scrollTrigger) {
        tween.scrollTrigger.kill();
      }
      tween?.kill();
    };
  }, [
    text,
    type,
    animation,
    stagger,
    duration,
    delay,
    triggerOnScroll,
    scrollTriggerOptions,
    glowOnComplete,
  ]);

  // Split string into words and characters structure
  const words = String(text).split(" ");

  const content = words.map((word, wIdx) => {
    if (type === "words") {
      return (
        <span key={wIdx} className="split-word-wrapper">
          <span className="split-word">{word}</span>
          {wIdx < words.length - 1 && <span className="split-space"> </span>}
        </span>
      );
    }

    // type === "chars"
    const chars = Array.from(word);
    return (
      <span key={wIdx} className="split-word-wrapper">
        {chars.map((char, cIdx) => (
          <span key={cIdx} className="split-char-wrapper">
            <span className="split-char">{char}</span>
          </span>
        ))}
        {wIdx < words.length - 1 && <span className="split-space"> </span>}
      </span>
    );
  });

  const Component = as;

  return (
    <Component
      ref={containerRef}
      className={`split-text-root ${className}`.trim()}
      aria-label={text}
      {...props}
    >
      {content}
    </Component>
  );
}
