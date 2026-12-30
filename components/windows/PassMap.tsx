import { useState } from "react";
const lanes = [
  [0, 1, 2, 6, 7, 12, 11, 16, 21, 22, 23, 24, 5, 15],
  [0, 5, 10, 11, 12, 7, 8, 9, 14, 19, 24, 1, 17, 16],
  [0, 1, 2, 3, 8, 13, 12, 17, 22, 23, 24, 5, 10, 11, 18],
];
const neighbors = (a: number, b: number) =>
  Math.abs((a % 5) - (b % 5)) +
    Math.abs(Math.floor(a / 5) - Math.floor(b / 5)) ===
  1;
export function PassMap() {
  const [round, setRound] = useState(0),
    [route, setRoute] = useState([0]);
  const ball = route[route.length - 1],
    won = ball === 24,
    lane = lanes[round];
  const defenders = [4, 15, 18].filter((i) => !lane.includes(i));
  function change() {
    setRoute([0]);
    if (won) setRound((round + 1) % lanes.length);
  }
  return (
    <div className="arcade">
      <h2>Pass Map</h2>
      <p>
        Pass to a teammate one square away, horizontally or vertically. Find a
        route to the flag. Use Undo to take a pass back.
      </p>
      <div className="football-field" role="group" aria-label="Passing pitch">
        {Array.from({ length: 25 }, (_, i) => {
          const player = lane.includes(i),
            visited = route.includes(i),
            available = player && !visited && !won && neighbors(i, ball);
          return (
            <button
              key={i}
              className={
                i === ball
                  ? "has-ball"
                  : visited
                    ? "past-pass"
                    : available
                      ? "pass-option"
                      : ""
              }
              disabled={!available}
              aria-label={`Pass to row ${1 + Math.floor(i / 5)}, column ${1 + (i % 5)}`}
              onClick={() => setRoute([...route, i])}
            >
              {i === ball
                ? "⚽"
                : i === 24
                  ? "⚑"
                  : player
                    ? "●"
                    : defenders.includes(i)
                      ? "×"
                      : "·"}
            </button>
          );
        })}
      </div>
      <p aria-live="polite">
        {won ? "Goal!" : "Pitch " + (round + 1)} · {route.length - 1} passes
      </p>
      <button
        disabled={route.length < 2 || won}
        onClick={() => setRoute(route.slice(0, -1))}
      >
        Undo pass
      </button>{" "}
      <button onClick={change}>{won ? "Next pitch" : "Restart pitch"}</button>
    </div>
  );
}
