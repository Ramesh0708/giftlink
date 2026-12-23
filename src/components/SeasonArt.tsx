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

export function HollyGarland() {
  return (
    <svg className="season-holly" viewBox="0 0 220 36" aria-hidden="true">
      <path d="M8 22 C40 8, 70 28, 110 16 C150 6, 180 26, 212 14" fill="none" stroke="#2f6b45" strokeWidth="3" />
      <ellipse cx="42" cy="16" rx="11" ry="6" fill="#1f6b45" transform="rotate(-28 42 16)" />
      <ellipse cx="58" cy="20" rx="11" ry="6" fill="#2f8f5b" transform="rotate(24 58 20)" />
      <ellipse cx="162" cy="14" rx="11" ry="6" fill="#1f6b45" transform="rotate(26 162 14)" />
      <ellipse cx="178" cy="20" rx="11" ry="6" fill="#2f8f5b" transform="rotate(-22 178 20)" />
      <circle cx="50" cy="22" r="3.2" fill="#c1272d" />
      <circle cx="56" cy="24" r="2.6" fill="#9b1c24" />
      <circle cx="170" cy="20" r="3.2" fill="#c1272d" />
      <circle cx="176" cy="22" r="2.6" fill="#9b1c24" />
    </svg>
  )
}

export function SantaClaus() {
  return (
    <svg className="season-santa" viewBox="0 0 220 260" role="img" aria-label="Illustrated Santa Claus">
      <ellipse cx="110" cy="246" rx="62" ry="10" fill="rgba(43,24,16,0.12)" />
      <path d="M58 168 C50 214 70 238 110 240 C150 238 170 214 162 168 Z" fill="#b4232a" />
      <path d="M70 176 C78 214 92 230 110 232 C128 230 142 214 150 176" fill="#9b1c24" />
      <rect x="62" y="168" width="96" height="16" rx="8" fill="#f4efe4" />
      <rect x="96" y="166" width="28" height="20" rx="4" fill="#c4a46b" />
      <path d="M48 150 C42 176 50 196 68 198 L78 156 Z" fill="#b4232a" />
      <path d="M172 150 C178 176 170 196 152 198 L142 156 Z" fill="#b4232a" />
      <circle cx="58" cy="198" r="12" fill="#f4efe4" />
      <circle cx="162" cy="198" r="12" fill="#f4efe4" />
      <path d="M78 92 C70 128 78 158 110 162 C142 158 150 128 142 92 Z" fill="#f3c7a8" />
      <ellipse cx="86" cy="118" rx="8" ry="5" fill="#e89a8a" />
      <ellipse cx="134" cy="118" rx="8" ry="5" fill="#e89a8a" />
      <circle cx="96" cy="108" r="4.2" fill="#2b1810" />
      <circle cx="124" cy="108" r="4.2" fill="#2b1810" />
      <circle cx="97.4" cy="106.6" r="1.4" fill="#fff" />
      <circle cx="125.4" cy="106.6" r="1.4" fill="#fff" />
      <path d="M104 122 Q110 128 116 122" fill="none" stroke="#c47a62" strokeWidth="2" strokeLinecap="round" />
      <path d="M78 118 C74 150 86 176 110 180 C134 176 146 150 142 118 C136 146 124 158 110 160 C96 158 84 146 78 118 Z" fill="#f7f1e6" />
      <path d="M86 132 C90 154 100 166 110 168 C120 166 130 154 134 132" fill="#efe4d2" />
      <path d="M70 78 C78 48 142 48 150 78 L146 92 C132 78 88 78 74 92 Z" fill="#c1272d" />
      <path d="M66 90 C86 78 134 78 154 90 C148 100 72 100 66 90 Z" fill="#f4efe4" />
      <path d="M148 70 C168 62 176 84 160 92 C154 84 150 78 148 70 Z" fill="#c1272d" />
      <circle cx="166" cy="90" r="11" fill="#f4efe4" />
      <path d="M92 78 Q110 70 128 78" fill="none" stroke="#9b1c24" strokeWidth="3" />
      <rect x="168" y="176" width="34" height="28" rx="4" fill="#1f6b45" />
      <rect x="182" y="176" width="6" height="28" fill="#c4a46b" />
      <rect x="168" y="186" width="34" height="6" fill="#c4a46b" />
      <path d="M176 176 C176 168 184 166 185 176 C186 166 194 168 194 176" fill="#c1272d" />
    </svg>
  )
}

export function ChristmasTree() {
  return (
    <svg className="season-tree" viewBox="0 0 240 280" role="img" aria-label="Decorated Christmas tree">
      <ellipse cx="120" cy="266" rx="78" ry="10" fill="rgba(43,24,16,0.12)" />
      <rect x="108" y="214" width="24" height="42" rx="4" fill="#7a4a28" />
      <path d="M120 18 L168 86 H72 Z" fill="#1f6b45" />
      <path d="M120 58 L186 138 H54 Z" fill="#247a4e" />
      <path d="M120 108 L204 214 H36 Z" fill="#1b5e3b" />
      <path d="M120 18 L138 52 H102 Z" fill="#2f8f5b" />
      <polygon points="120,4 126,18 141,18 129,27 134,42 120,33 106,42 111,27 99,18 114,18" fill="#f0c14b" />
      <circle cx="120" cy="22" r="3" fill="#fff4c8" />
      <path
        className="tree-lights"
        d="M92 78 C108 70 132 70 148 78 M78 118 C100 108 140 108 162 118 M62 164 C96 150 144 150 178 164 M50 200 C90 186 150 186 190 200"
        fill="none"
        stroke="#f0c14b"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {[
        [96, 86, '#d7263d'],
        [120, 74, '#f0c14b'],
        [144, 86, '#f4efe4'],
        [86, 128, '#d7263d'],
        [120, 118, '#7ec8e3'],
        [154, 128, '#f0c14b'],
        [74, 172, '#f4efe4'],
        [108, 160, '#d7263d'],
        [140, 164, '#f0c14b'],
        [172, 176, '#7ec8e3'],
        [88, 204, '#d7263d'],
        [120, 196, '#f4efe4'],
        [154, 206, '#f0c14b'],
      ].map(([cx, cy, fill], index) => (
        <circle
          key={`${cx}-${cy}`}
          className="tree-ornament"
          cx={cx}
          cy={cy}
          r="6.2"
          fill={fill as string}
          style={{ animationDelay: `${index * 0.18}s` }}
        />
      ))}
      <g>
        <rect x="48" y="228" width="34" height="26" rx="3" fill="#c1272d" />
        <rect x="62" y="228" width="6" height="26" fill="#f0c14b" />
        <rect x="48" y="238" width="34" height="6" fill="#f0c14b" />
        <rect x="158" y="232" width="30" height="22" rx="3" fill="#1f6b45" />
        <rect x="170" y="232" width="6" height="22" fill="#f4efe4" />
        <rect x="90" y="236" width="26" height="18" rx="3" fill="#8b2942" />
        <rect x="100" y="236" width="5" height="18" fill="#e8c36a" />
      </g>
    </svg>
  )
}

export function NewYearFireworks({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={`season-fireworks${flip ? ' is-flip' : ''}`}
      viewBox="0 0 220 220"
      role="img"
      aria-label="Gold fireworks"
    >
      <g className="firework firework-a">
        <circle cx="86" cy="78" r="7" fill="#f0c14b" />
        {Array.from({ length: 16 }, (_, index) => {
          const angle = (index * Math.PI) / 8
          const inner = 12
          const outer = index % 2 === 0 ? 58 : 44
          return (
            <g key={index}>
              <line
                x1={86 + Math.cos(angle) * inner}
                y1={78 + Math.sin(angle) * inner}
                x2={86 + Math.cos(angle) * outer}
                y2={78 + Math.sin(angle) * outer}
                stroke="#e8c36a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx={86 + Math.cos(angle) * outer} cy={78 + Math.sin(angle) * outer} r="3.2" fill="#f6e2a8" />
            </g>
          )
        })}
      </g>
      <g className="firework firework-b">
        <circle cx="158" cy="128" r="5.5" fill="#fff4c8" />
        {Array.from({ length: 12 }, (_, index) => {
          const angle = (index * Math.PI) / 6 + 0.2
          const outer = 36
          return (
            <g key={index}>
              <line
                x1={158 + Math.cos(angle) * 10}
                y1={128 + Math.sin(angle) * 10}
                x2={158 + Math.cos(angle) * outer}
                y2={128 + Math.sin(angle) * outer}
                stroke="#c4a46b"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx={158 + Math.cos(angle) * outer} cy={128 + Math.sin(angle) * outer} r="2.6" fill="#f0c14b" />
            </g>
          )
        })}
      </g>
      <g className="firework firework-c">
        <circle cx="70" cy="162" r="4.5" fill="#f0c14b" />
        {Array.from({ length: 10 }, (_, index) => {
          const angle = (index * Math.PI) / 5 + 0.3
          const outer = 26
          return (
            <line
              key={index}
              x1={70 + Math.cos(angle) * 8}
              y1={162 + Math.sin(angle) * 8}
              x2={70 + Math.cos(angle) * outer}
              y2={162 + Math.sin(angle) * outer}
              stroke="#f6e2a8"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          )
        })}
      </g>
    </svg>
  )
}

export function YearBadge() {
  return (
    <svg className="season-year" viewBox="0 0 220 120" role="img" aria-label="2027">
      <rect x="18" y="22" width="184" height="76" rx="22" fill="#5c1a2c" />
      <rect x="26" y="30" width="168" height="60" rx="16" fill="#8b2942" />
      <text
        x="110"
        y="74"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="42"
        fontWeight="700"
        fill="#f0c14b"
      >
        2027
      </text>
    </svg>
  )
}
