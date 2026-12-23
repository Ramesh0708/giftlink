export function ChristmasLights() {
  const bulbs = ['#d7263d', '#f0c14b', '#2f8f5b', '#f4efe4', '#c43b4a', '#e8c36a']
  return (
    <div className="season-lights" aria-hidden="true">
      <svg viewBox="0 0 1200 54" preserveAspectRatio="none">
        <path
          d="M0 10 C 80 34, 160 6, 240 22 S 400 40, 480 16 S 640 4, 720 24 S 880 42, 960 14 S 1120 8, 1200 20"
          fill="none"
          stroke="#3d6b45"
          strokeWidth="3.2"
        />
        {Array.from({ length: 18 }, (_, index) => {
          const x = 28 + index * 66
          const y = 18 + ((index * 7) % 16)
          return (
            <g key={index} className="season-bulb" style={{ animationDelay: `${index * 0.12}s` }}>
              <rect x={x - 2} y={y - 8} width="4" height="7" rx="1" fill="#6b4a2a" />
              <ellipse cx={x} cy={y + 6} rx="7" ry="9" fill={bulbs[index % bulbs.length]} />
              <ellipse cx={x - 2} cy={y + 3} rx="2.2" ry="2.8" fill="rgba(255,255,255,0.55)" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}
