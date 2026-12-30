import { useRef, useState, type CSSProperties } from "react";

export function CreaseClock() {
  const marker = useRef<HTMLSpanElement>(null);
  const [runs, setRuns] = useState<number[]>([]);
  const [bowling, setBowling] = useState(false);
  const duration = 1450 - runs.length * 95;
  const score = runs.reduce((a, b) => a + b, 0);
  function play() {
    if (runs.length === 6) {
      setRuns([]);
      return;
    }
    if (!bowling) {
      setBowling(true);
      return;
    }
    const progress =
      marker.current?.getAnimations()[0]?.effect?.getComputedTiming()
        .progress ?? 1;
    const distance = Math.abs(progress - 0.76);
    setRuns([
      ...runs,
      distance <= 0.045 ? 6 : distance <= 0.095 ? 4 : distance <= 0.17 ? 1 : 0,
    ]);
    setBowling(false);
  }
  return (
    <div className="arcade">
      <h2>Crease Clock</h2>
      <p>
        One over, six deliveries. Swing as the red ball crosses the striped
        crease. The closer you hit its centre, the bigger the score.
      </p>
      <div className="cricket-lane" aria-hidden="true">
        <i className="crease" />
        {bowling && (
          <span
            ref={marker}
            className="delivery"
            style={{ "--delivery-time": duration + "ms" } as CSSProperties}
          />
        )}
      </div>
      <p aria-live="polite">
        {runs.length === 6 ? "Over complete" : `Ball ${runs.length + 1} of 6`} ·{" "}
        {score} runs
      </p>
      <div className="scorecard">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i}>{runs[i] ?? "–"}</span>
        ))}
      </div>
      <button onClick={play}>
        {runs.length === 6
          ? "Play another over"
          : bowling
            ? "Swing bat"
            : "Bowl next ball"}
      </button>
    </div>
  );
}
