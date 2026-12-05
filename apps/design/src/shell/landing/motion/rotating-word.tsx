import { type CSSProperties, useEffect, useState } from "react";

type RotatingWordProps = {
  words: string[];
  firstAt?: number;
  every?: number;
};

type Rotation = { current: number; previous: number | null; turn: number };

function lettersOf(word: string) {
  return Array.from(word, (letter, position) => ({ letter, key: `${position}-${letter}` }));
}

function useRotation(count: number, startAfter: number, every: number) {
  const [rotation, setRotation] = useState<Rotation>({ current: 0, previous: null, turn: 0 });
  useEffect(() => {
    let interval = 0;
    const advance = () =>
      setRotation((state) => ({
        current: (state.current + 1) % count,
        previous: state.current,
        turn: state.turn + 1,
      }));
    const start = window.setTimeout(() => {
      advance();
      interval = window.setInterval(advance, every);
    }, startAfter + every);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [count, startAfter, every]);
  return rotation;
}

function stateOf(index: number, rotation: Rotation) {
  if (index === rotation.current) return "enter";
  if (index === rotation.previous) return "exit";
  return "rest";
}

export function RotatingWord({ words, firstAt = 0, every = 2800 }: RotatingWordProps) {
  const rotation = useRotation(words.length, firstAt, every);
  const enterAt = rotation.turn === 0 ? firstAt : 220;
  return (
    <span className="rotor" style={{ "--rotor-at": `${enterAt}ms` } as CSSProperties}>
      {words.map((word, index) => {
        const state = stateOf(index, rotation);
        return (
          <span
            key={state === "rest" ? word : `${word}-${rotation.turn}`}
            className="rotor-word"
            data-state={state}
          >
            {lettersOf(word).map(({ letter, key }, position) => (
              <span key={key} className="rotor-letter" style={{ "--i": position } as CSSProperties}>
                {letter}
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}
