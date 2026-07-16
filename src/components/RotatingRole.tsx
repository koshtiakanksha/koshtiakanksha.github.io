import { useEffect, useState } from "react";
import { profile } from "../content/profile";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

// Lightweight typing effect for the hero. When reduced motion is preferred it
// simply cycles the full words on a slow, non-animated interval.
export function RotatingRole() {
  const reduced = usePrefersReducedMotion();
  const words = profile.roles;
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(reduced ? words[0] : "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) {
      const t = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
      return () => clearInterval(t);
    }
    const current = words[index];
    let delay = deleting ? 45 : 90;
    if (!deleting && text === current) delay = 1500;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(
          deleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1),
        );
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduced]);

  useEffect(() => {
    if (reduced) setText(words[index]);
  }, [index, reduced, words]);

  return (
    <span className="text-saffron-500">
      {text}
      {!reduced && (
        <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-saffron-500 align-middle" aria-hidden="true">
          &nbsp;
        </span>
      )}
    </span>
  );
}
