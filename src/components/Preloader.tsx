/**
 * Intro that cycles four words and lifts away. Pure CSS (see .preloader in
 * globals.css): it never waits on hydration, never blocks clicks
 * (pointer-events: none), is skipped with prefers-reduced-motion and only
 * plays once per session (html[data-intro-seen]).
 */
const WORDS = ['Frontend', 'Liferay', 'React', 'Iker'];

export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-words">
        <div className="stack">
          {WORDS.map((word) => (
            <span key={word}>{word}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
