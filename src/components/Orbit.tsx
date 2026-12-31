/** Fine lines echo the sweep of the two figures on the academy mark. */
export function Orbit() {
  return (
    <svg
      className="orbit-lines"
      viewBox="0 0 580 540"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 22 }, (_, i) => (
        <path
          key={i}
          strokeWidth=".9"
          d={`M-4 ${90 + 12 * i} Q${100 + i * 9} ${480 - i * 5} 592 ${534 - i * 14}`}
        />
      ))}
    </svg>
  );
}
