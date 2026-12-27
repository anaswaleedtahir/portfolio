import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick: () => void;
  /** Set only on a button that switches something on and off. */
  pressed?: boolean;
  /** Quiet buttons sit under a figure, where the drawing should lead. */
  quiet?: boolean;
  className?: string;
};

function stateStyle(pressed: boolean | undefined) {
  if (pressed === undefined) return "hover:bg-ink hover:text-ground";
  return pressed ? "bg-ink text-ground" : "hover:bg-surface";
}

export function Button({ children, onClick, pressed, quiet, className = "" }: ButtonProps) {
  return (
    <button
      aria-pressed={pressed}
      className={`min-h-11 rounded-tr-bar rounded-bl-bar border-[1.5px] whitespace-nowrap ${
        quiet ? "border-mark px-3" : "border-ink px-4"
      } ${stateStyle(pressed)} ${className}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
