export function Processor() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 350" className="processor">
      <defs>
        <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="var(--line)" />
        </pattern>
      </defs>
      <rect width="400" height="350" fill="url(#dots)" />
      <g stroke="var(--trace)" fill="none" strokeWidth="1.3">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <path
              d={`M ${103 + i * 16} ${202 + i * 9} l -38 22 h -37 l -20 12 M ${221 + i * 16} ${256 - i * 9} l 31 17 h 37 l 28 16`}
            />
            <circle cx={8 + i * 16} cy={236 + i * 9} r="2.5" />
            <circle cx={317 + i * 16} cy={289 - i * 9} r="2.5" />
          </g>
        ))}
      </g>
      {[196, 166, 136, 106].map((y, i) => (
        <g transform={`translate(200 ${y})`} key={y} strokeLinejoin="round">
          <path
            d="M-108 0 0 61 108 0 108 12 0 74 -108 12Z"
            fill="var(--edge)"
            stroke="var(--trace)"
          />
          <path
            d="M-108 0 0 -61 108 0 0 61Z"
            fill={i === 3 ? "var(--chiptop)" : "var(--plate)"}
            stroke="var(--trace)"
          />
          {i === 3 && (
            <g
              transform="matrix(.94 .53 -.94 .53 0 0)"
              stroke="var(--accent)"
              strokeWidth="4"
              fill="none"
            >
              <path d="m-16 -10 -12 10 12 10 m32 -20 12 10 -12 10 m-10 -24 -12 28" />
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}
