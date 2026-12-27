import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick: () => void;
  /** Set only on a button that switches something on and off. */
  pressed?: boolean;
  /** Quiet buttons sit under a figure, where the drawing should lead. */
  quiet?: boolean;
  /** Looks and reads as disabled but keeps focus, so a keyboard user is not thrown off it. */
  unavailable?: boolean;
  className?: string;
};

function stateStyle({ pressed, unavailable }: Pick<ButtonProps, "pressed" | "unavailable">) {
  if (unavailable) return "cursor-default opacity-50";
  if (pressed === undefined) return "hover:bg-ink hover:text-ground";
  return pressed ? "bg-ink text-ground" : "hover:bg-surface";
}

export function Button({
  children,
  onClick,
  pressed,
  quiet,
  unavailable,
  className = "",
}: ButtonProps) {
  return (
    <button
      aria-disabled={unavailable}
      aria-pressed={pressed}
      className={`min-h-11 rounded-tr-bar rounded-bl-bar border-[1.5px] whitespace-nowrap ${
        quiet ? "border-mark px-3" : "border-ink px-4"
      } ${stateStyle({ pressed, unavailable })} ${className}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
