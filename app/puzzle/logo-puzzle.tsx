"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Button } from "../button";
import { logoPaths } from "../identity/logo";
import {
  canSlide,
  columnOf,
  isSolved,
  isStuck,
  openingGame,
  rowOf,
  side,
  slide,
  solveOneMove,
  startSolving,
  tileForKey,
  tiles,
  type Game,
} from "./puzzle";

const cellSize = 100 / side;

/** A long game is played back faster, so solving takes about two seconds at most. */
const moveDelay = (solvingMoves: number) => Math.min(110, 2000 / solvingMoves);

function solveAtOnce(game: Game) {
  let current = game;
  while (current.solvingMoves) current = solveOneMove(current);
  return current;
}

function hint(game: Game) {
  if (isSolved(game.puzzle)) return "The logo is whole again. The page is still missing.";
  if (isStuck(game)) return "Keep going, or let it solve itself.";
  return "The logo came apart too. Slide the tiles next to the gap to rebuild it.";
}

const placeName = (cell: number) => `row ${rowOf(cell) + 1}, column ${columnOf(cell) + 1}`;

/** `children` sits between the logo and the hint. */
export function LogoPuzzle({ children }: { children: ReactNode }) {
  const [game, setGame] = useState(openingGame);
  const [lastMove, setLastMove] = useState("");
  const board = useRef<HTMLDivElement>(null);
  const { puzzle, solvingMoves } = game;
  const complete = isSolved(puzzle);

  useEffect(() => {
    if (!game.solvingMoves) return;
    const timer = setTimeout(() => setGame(solveOneMove(game)), moveDelay(game.solvingMoves));
    return () => clearTimeout(timer);
  }, [game]);

  function solve() {
    const next = startSolving(game);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setGame(calm ? solveAtOnce(next) : next);
    setLastMove("");
    // The button goes away when the logo is whole, so focus must not stay on it.
    board.current?.focus();
  }

  function move(tile: number) {
    if (solvingMoves || !canSlide(puzzle, tile)) return;
    const next = slide(game, tile);
    setGame(next);
    setLastMove(`Tile ${tile + 1} moved to ${placeName(next.puzzle.places[tile])}.`);
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || !event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const tile = tileForKey(puzzle, event.key);
    if (tile === undefined || solvingMoves) return;
    move(tile);
    board.current?.querySelectorAll("button")[tiles.indexOf(tile)].focus();
  }

  return (
    <div className="grid justify-items-center text-center">
      <div
        aria-label="Sliding puzzle of the logo"
        className="relative size-64 touch-manipulation outline-none"
        onKeyDown={onKeyDown}
        ref={board}
        role="group"
        tabIndex={-1}
      >
        {tiles.map((tile) => {
          const cell = puzzle.places[tile];
          const movable = canSlide(puzzle, tile);

          return (
            <button
              aria-disabled={!movable}
              aria-label={`Tile ${tile + 1}, ${placeName(cell)}`}
              className={`group absolute top-0 left-0 size-16 bg-ground focus-visible:z-10 focus-visible:ring-3 focus-visible:ring-ground motion-safe:transition-transform motion-safe:duration-(--duration-quick) motion-safe:ease-(--motion-ease) ${
                movable ? "" : "cursor-default"
              }`}
              key={tile}
              onClick={() => move(tile)}
              style={{
                transform: `translate(${columnOf(cell) * 100}%, ${rowOf(cell) * 100}%)`,
              }}
              tabIndex={movable ? 0 : -1}
              type="button"
            >
              <span
                aria-hidden="true"
                className={`t-tile-border pointer-events-none absolute inset-0 border border-mark ${
                  complete ? "opacity-0" : movable ? "group-hover:border-muted" : ""
                }`}
              />
              <svg
                aria-hidden="true"
                className="relative block size-full fill-current"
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
      {children}
      {/* Room for two lines and the button, so the centred page stays still when they change. */}
      <p className="mt-5 min-h-[2lh] max-w-[38ch] text-muted" role="status">
        {hint(game)}
      </p>
      <div className="mt-3 min-h-11">
        {isStuck(game) ? (
          <Button className="motion-safe:animate-enter" onClick={solve}>
            Solve it
          </Button>
        ) : null}
      </div>
      <p className="sr-only" role="status">
        {lastMove}
      </p>
    </div>
  );
}
