/** The logo is a 4 by 4 map with one free cell, so it plays as a 15-puzzle. */
export const side = 4;
const freeCell = 10;
const cells = Array.from({ length: side * side }, (_, cell) => cell);

/** Named after the cell each one belongs in. */
export const tiles = cells.filter((cell) => cell !== freeCell);

type Puzzle = {
  /** The cell each piece is in now. The entry at `freeCell` is the gap. */
  places: readonly number[];
  /** Every cell the gap has left, oldest first. Going back along it solves the puzzle. */
  trail: readonly number[];
};

export const rowOf = (cell: number) => Math.floor(cell / side);
export const columnOf = (cell: number) => cell % side;

const gapOf = ({ places }: Puzzle) => places[freeCell];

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
const openingMoves = [6, 5, 9, 13, 14, 15, 11, 7];

export type Game = {
  puzzle: Puzzle;
  /** Moves the visitor has made since the logo was last whole. */
  tries: number;
  /** Set while the puzzle solves itself: how many moves that takes in total. */
  solvingMoves?: number;
};

/** Always the same, so the server and the browser draw the same puzzle. */
export const openingGame: Game = { puzzle: openingMoves.reduce(moveGap, solved), tries: 0 };

/** Help is offered after twice as many moves as the opening needs. */
export const isStuck = ({ puzzle, tries }: Game) =>
  tries >= openingMoves.length * 2 && !isSolved(puzzle);

/** The visitor slides a tile that touches the gap. */
export function slide({ puzzle, tries }: Game, tile: number): Game {
  const next = moveGap(puzzle, puzzle.places[tile]);
  return isSolved(next) ? { puzzle: solved, tries: 0 } : { puzzle: next, tries: tries + 1 };
}

export const startSolving = (game: Game): Game => ({
  ...game,
  solvingMoves: game.puzzle.trail.length,
});

/** Takes back the last move that is still on the trail. */
export function solveOneMove(game: Game): Game {
  const back = game.puzzle.trail.at(-1);
  const puzzle = back === undefined ? solved : moveGap(game.puzzle, back);
  return isSolved(puzzle) ? { puzzle: solved, tries: 0 } : { ...game, puzzle };
}
