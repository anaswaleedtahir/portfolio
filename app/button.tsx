import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick: () => void;
  /** Set only on a button that switches something on and off. */
  pressed?: boolean;
  className?: string;
};

export function Button({ children, onClick, pressed, className = "" }: ButtonProps) {
  return (
    <button
      aria-pressed={pressed}
      className={`t-press min-h-11 rounded-tr-bar rounded-bl-bar border-[1.5px] px-4 whitespace-nowrap ${
        pressed ? "border-ink bg-line text-ink" : "border-mark hover:bg-surface"
      } ${className}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}
