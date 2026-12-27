const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"];

/** Spells a count below ten, as the copy does. */
export function numberWord(count: number) {
  return words[count] ?? String(count);
}
