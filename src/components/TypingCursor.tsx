type TypingCursorProps = {
  color?: string | undefined;
};

export function TypingCursor({ color }: TypingCursorProps) {
  return (
    <span
      className="typing-cursor ml-1"
      style={color ? { color } : undefined}
      aria-hidden="true"
    >
      |
    </span>
  );
}
