import React from 'react';

interface SportBlueprintProps {
  type: 'pickleball' | 'cricket' | 'athletics' | 'multisport';
  dimensions: string;
}

export const SportBlueprint: React.FC<SportBlueprintProps> = ({ type, dimensions }) => {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#0b1d35] select-none"
      aria-hidden="true"
    >
      {/* Subtle architectural drafting grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-25"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${type}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="#6483a8"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${type})`} />
      </svg>

      {/* Precision court / field blueprint illustration */}
      <svg
        viewBox="0 0 400 300"
        className="relative z-10 h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer architectural frame */}
        <rect
          x="18"
          y="18"
          width="364"
          height="264"
          stroke="#d7b56d"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {type === 'pickleball' && (
          <g>
            {/* Outer court surround */}
            <rect
              x="54"
              y="62"
              width="292"
              height="168"
              rx="2"
              fill="#112b4a"
              stroke="#d7b56d"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {/* Playing surface */}
            <rect
              x="82"
              y="84"
              width="236"
              height="124"
              fill="#193b63"
              stroke="#ffffff"
              strokeWidth="1.8"
            />
            {/* Non-volley kitchen zone */}
            <rect
              x="166"
              y="84"
              width="68"
              height="124"
              fill="#d7b56d"
              fillOpacity="0.18"
              stroke="#d7b56d"
              strokeWidth="1.4"
            />
            {/* Center net line */}
            <line
              x1="200"
              y1="74"
              x2="200"
              y2="218"
              stroke="#d7b56d"
              strokeWidth="2.2"
              strokeDasharray="4 3"
            />
            {/* Left & Right service center lines */}
            <line x1="82" y1="146" x2="166" y2="146" stroke="#ffffff" strokeWidth="1.5" />
            <line x1="234" y1="146" x2="318" y2="146" stroke="#ffffff" strokeWidth="1.5" />
            {/* Dimension callout line */}
            <line x1="82" y1="242" x2="318" y2="242" stroke="#d7b56d" strokeOpacity="0.6" strokeWidth="1" />
            <line x1="82" y1="237" x2="82" y2="247" stroke="#d7b56d" strokeOpacity="0.6" strokeWidth="1" />
            <line x1="318" y1="237" x2="318" y2="247" stroke="#d7b56d" strokeOpacity="0.6" strokeWidth="1" />
          </g>
        )}

        {type === 'cricket' && (
          <g>
            {/* Practice net enclosure */}
            <rect
              x="56"
              y="56"
              width="288"
              height="176"
              fill="#112b4a"
              stroke="#d7b56d"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {/* Three parallel practice turf lanes */}
            {[74, 152, 230].map((yPos, idx) => (
              <g key={yPos}>
                <rect
                  x="76"
                  y={yPos - 6}
                  width="248"
                  height="52"
                  fill={idx === 1 ? '#1c4057' : '#143352'}
                  stroke="#d7b56d"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                {/* Pitch strip */}
                <rect
                  x="114"
                  y={yPos + 10}
                  width="172"
                  height="20"
                  fill="#d7b56d"
                  fillOpacity="0.2"
                  stroke="#ffffff"
                  strokeOpacity="0.85"
                  strokeWidth="1.2"
                />
                {/* Popping creases */}
                <line x1="130" y1={yPos + 5} x2="130" y2={yPos + 35} stroke="#ffffff" strokeWidth="1.5" />
                <line x1="270" y1={yPos + 5} x2="270" y2={yPos + 35} stroke="#ffffff" strokeWidth="1.5" />
                {/* Stump markers */}
                <circle cx="122" cy={yPos + 20} r="2.2" fill="#d7b56d" />
                <circle cx="278" cy={yPos + 20} r="2.2" fill="#d7b56d" />
              </g>
            ))}
          </g>
        )}

        {type === 'athletics' && (
          <g>
            {/* Outer 8-lane track oval */}
            <rect
              x="44"
              y="58"
              width="312"
              height="176"
              rx="88"
              fill="#152f4e"
              stroke="#d7b56d"
              strokeWidth="1.8"
            />
            <rect
              x="58"
              y="72"
              width="284"
              height="148"
              rx="74"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <rect
              x="72"
              y="86"
              width="256"
              height="120"
              rx="60"
              fill="none"
              stroke="#ffffff"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <rect
              x="86"
              y="100"
              width="228"
              height="92"
              rx="46"
              fill="#102944"
              stroke="#d7b56d"
              strokeWidth="1.6"
            />
            {/* Inner field event markings */}
            <line x1="136" y1="146" x2="264" y2="146" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="156" cy="146" r="14" stroke="#d7b56d" strokeOpacity="0.7" strokeWidth="1.2" />
            <rect x="218" y="132" width="42" height="28" stroke="#d7b56d" strokeOpacity="0.7" strokeWidth="1.2" />
            {/* Sprint finish line */}
            <line x1="252" y1="58" x2="252" y2="100" stroke="#ffffff" strokeWidth="2.2" />
          </g>
        )}

        {type === 'multisport' && (
          <g>
            {/* Arena perimeter */}
            <rect
              x="54"
              y="58"
              width="292"
              height="176"
              rx="4"
              fill="#112b4a"
              stroke="#d7b56d"
              strokeWidth="1.6"
            />
            {/* Inner multi-sport boundary */}
            <rect
              x="74"
              y="78"
              width="252"
              height="136"
              fill="#17385c"
              stroke="#ffffff"
              strokeWidth="1.6"
            />
            {/* Center court line and circle */}
            <line x1="200" y1="78" x2="200" y2="214" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="200" cy="146" r="24" stroke="#d7b56d" strokeWidth="1.6" />
            {/* Left & Right volleyball attack lines */}
            <line x1="158" y1="78" x2="158" y2="214" stroke="#d7b56d" strokeOpacity="0.7" strokeWidth="1.2" strokeDasharray="4 3" />
            <line x1="242" y1="78" x2="242" y2="214" stroke="#d7b56d" strokeOpacity="0.7" strokeWidth="1.2" strokeDasharray="4 3" />
            {/* D-arcs for multi-sport handball / basketball overlay */}
            <path d="M 74 104 A 42 42 0 0 1 74 188" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.2" />
            <path d="M 326 104 A 42 42 0 0 0 326 188" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.2" />
          </g>
        )}
      </svg>

      {/* Architectural scale readout */}
      <div className="pointer-events-none absolute right-4 bottom-3 z-20 text-[11px] font-medium tracking-wide text-[#d7b56d]/90 tabular-nums">
        {dimensions}
      </div>
    </div>
  );
};
