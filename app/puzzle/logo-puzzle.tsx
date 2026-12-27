"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Button } from "../button";
import { logoPaths } from "../identity/logo";
import {
  advance,
  canSlide,
  columnOf,
  isSolved,
  openingPuzzle,
  rowOf,
  side,
  slide,
  startShuffle,
  startSolve,
  tileForKey,
  tiles,
  type Game,
} from "./puzzle";

const cellSize = 100 / side;

/** A long game is played back faster, so solving takes about two seconds at most. */
const moveDelay = (running: NonNullable<Game["running"]>) =>
  running.kind === "solve" ? Math.min(110, 2000 / running.moves) : 70;

function runToEnd(game: Game) {
  let current = game;
  while (current.running) current = advance(current);
  return current;
}

const placeName = (cell: number) => `row ${rowOf(cell) + 1}, column ${columnOf(cell) + 1}`;

export function LogoPuzzle() {
  const [game, setGame] = useState<Game>({ puzzle: openingPuzzle });
  const [lastMove, setLastMove] = useState("");
  const board = useRef<HTMLDivElement>(null);
  const { puzzle, running } = game;
  const complete = isSolved(puzzle);

  useEffect(() => {
    if (!game.running) return;
    const timer = setTimeout(() => setGame(advance(game)), moveDelay(game.running));
    return () => clearTimeout(timer);
  }, [game]);

  function start(begin: (current: Game) => Game) {
    const next = begin(game);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setGame(calm ? runToEnd(next) : next);
    setLastMove("");
  }

  function move(tile: number) {
    if (running || !canSlide(puzzle, tile)) return;
    const next = slide(puzzle, tile);
    setGame({ puzzle: next });
    setLastMove(`Tile ${tile + 1} moved to ${placeName(next.places[tile])}.`);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || !event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const tile = tileForKey(puzzle, event.key);
    if (tile === undefined || running) return;
    move(tile);
    board.current?.querySelectorAll("button")[tiles.indexOf(tile)].focus();
  }

  return (
    <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
      <div
        aria-label="Sliding puzzle of the logo"
        className="relative size-64 touch-manipulation"
        onKeyDown={onKeyDown}
        ref={board}
        role="group"
      >
        {tiles.map((tile) => {
          const cell = puzzle.places[tile];
          const movable = canSlide(puzzle, tile);

          return (
            <button
              aria-disabled={!movable}
              aria-label={`Tile ${tile + 1}, ${placeName(cell)}`}
              className={`absolute top-0 left-0 size-16 bg-ground inset-ring ease-out focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ground motion-safe:transition-[transform,box-shadow] motion-safe:duration-170 ${
                complete ? "inset-ring-transparent" : "inset-ring-mark"
              } ${movable ? "" : "cursor-default"}`}
              key={tile}
              onClick={() => move(tile)}
              style={{
                transform: `translate(${columnOf(cell) * 100}%, ${rowOf(cell) * 100}%)`,
              }}
              tabIndex={movable ? 0 : -1}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="block size-full fill-current"
                viewBox={`${columnOf(tile) * cellSize} ${rowOf(tile) * cellSize} ${cellSize} ${cellSize}`}
              >
                {logoPaths.map((path) => (
                  <path d={path} key={path} />
                ))}
              </svg>
            </button>
          );
        })}
      </div>
      <div className="flex-[1_1_220px]">
        <p className="max-w-[36ch]" role="status">
          {complete
            ? "The logo is whole again. The page is still missing."
            : "The logo came apart too. Slide the tiles next to the gap to rebuild it."}
        </p>
        <p className="sr-only" role="status">
          {lastMove}
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Button onClick={() => start(startShuffle)}>Shuffle</Button>
          <Button onClick={() => start(startSolve)}>Solve it</Button>
        </div>
      </div>
    </div>
  );
}
