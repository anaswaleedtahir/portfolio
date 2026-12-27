/** The logo is a 4 by 4 map with one free cell, so it plays as a 15-puzzle. */
export const side = 4;
const freeCell = 10;
const cells = Array.from({ length: side * side }, (_, cell) => cell);

/** Named after the cell each one belongs in. */
export const tiles = cells.filter((cell) => cell !== freeCell);

export type Puzzle = {
  /** The cell each piece is in now. The entry at `freeCell` is the gap. */
  places: readonly number[];
  /** Every cell the gap has left, oldest first. Going back along it solves the puzzle. */
  trail: readonly number[];
};

export const rowOf = (cell: number) => Math.floor(cell / side);
export const columnOf = (cell: number) => cell % side;

export const gapOf = ({ places }: Puzzle) => places[freeCell];

export const isSolved = ({ places }: Puzzle) => places.every((cell, piece) => cell === piece);

const touches = (a: number, b: number) =>
  Math.abs(rowOf(a) - rowOf(b)) + Math.abs(columnOf(a) - columnOf(b)) === 1;

export const canSlide = (puzzle: Puzzle, tile: number) =>
  touches(puzzle.places[tile], gapOf(puzzle));

function moveGap(puzzle: Puzzle, cell: number): Puzzle {
  const gap = gapOf(puzzle);
  const places = puzzle.places.map((place) => {
    if (place === gap) return cell;
    return place === cell ? gap : place;
  });
  const undoesLastMove = puzzle.trail.at(-1) === cell;
  return { places, trail: undoesLastMove ? puzzle.trail.slice(0, -1) : [...puzzle.trail, gap] };
}

/** Slides a tile into the gap. A tile that does not touch the gap stays where it is. */
export const slide = (puzzle: Puzzle, tile: number) =>
  canSlide(puzzle, tile) ? moveGap(puzzle, puzzle.places[tile]) : puzzle;

const directions = {
  ArrowUp: [1, 0],
  ArrowDown: [-1, 0],
  ArrowLeft: [0, 1],
  ArrowRight: [0, -1],
} as const;

/** The tile that would move that way into the gap, if there is one. */
export function tileForKey(puzzle: Puzzle, key: string) {
  if (!(key in directions)) return undefined;
  const [rows, columns] = directions[key as keyof typeof directions];
  const gap = gapOf(puzzle);
  const row = rowOf(gap) + rows;
  const column = columnOf(gap) + columns;
  return tiles.find(
    (tile) => rowOf(puzzle.places[tile]) === row && columnOf(puzzle.places[tile]) === column,
  );
}

const solved: Puzzle = { places: cells, trail: [] };

/** Always the same, so the server and the browser draw the same puzzle. */
export const openingPuzzle = [6, 5, 9, 13, 14, 15, 11, 7, 3, 2, 6, 10, 9, 8].reduce(
  moveGap,
  solved,
);

export type Game = {
  puzzle: Puzzle;
  /** What is moving the tiles without the visitor, if anything. */
  running?: { kind: "shuffle"; movesLeft: number } | { kind: "solve"; moves: number };
};

const shuffleMoves = 14;

export const startShuffle = ({ puzzle }: Game): Game => ({
  puzzle,
  running: { kind: "shuffle", movesLeft: shuffleMoves },
});

export const startSolve = ({ puzzle }: Game): Game =>
  isSolved(puzzle)
    ? { puzzle }
    : { puzzle, running: { kind: "solve", moves: puzzle.trail.length } };

/** Makes the next automatic move. Every one is legal, so a shuffle can always be solved. */
export function advance({ puzzle, running }: Game): Game {
  if (running?.kind === "shuffle") {
    const last = puzzle.trail.at(-1);
    const options = cells.filter((cell) => touches(cell, gapOf(puzzle)) && cell !== last);
    const next = moveGap(puzzle, options[Math.floor(Math.random() * options.length)]);
    const movesLeft = running.movesLeft - 1;
    const goesOn = movesLeft > 0 || isSolved(next);
    return { puzzle: next, running: goesOn ? { kind: "shuffle", movesLeft } : undefined };
  }

  const back = puzzle.trail.at(-1);
  if (back === undefined) return { puzzle };
  const next = moveGap(puzzle, back);
  return { puzzle: next, running: next.trail.length > 0 ? running : undefined };
}
