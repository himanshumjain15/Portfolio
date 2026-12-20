interface SparkleProps {
  size: number;
  className?: string;
  style?: React.CSSProperties;
}

/** Four-point star used as decoration in the hero. */
export function Sparkle({ size, className = "", style }: SparkleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`sparkle ${className}`}
      style={style}
    >
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
    </svg>
  );
}
