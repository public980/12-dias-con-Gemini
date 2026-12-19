"use client";

const SNOWFLAKES = [
  { left: "4%", size: 4, duration: "11s", delay: "0s", opacity: 0.7 },
  { left: "9%", size: 3, duration: "14s", delay: "-3s", opacity: 0.55 },
  { left: "15%", size: 5, duration: "12s", delay: "-6s", opacity: 0.75 },
  { left: "21%", size: 3, duration: "15s", delay: "-2s", opacity: 0.5 },
  { left: "27%", size: 4, duration: "10s", delay: "-5s", opacity: 0.65 },
  { left: "33%", size: 5, duration: "13s", delay: "-8s", opacity: 0.7 },
  { left: "39%", size: 3, duration: "16s", delay: "-1s", opacity: 0.5 },
  { left: "45%", size: 4, duration: "11.5s", delay: "-4s", opacity: 0.65 },
  { left: "51%", size: 5, duration: "13.5s", delay: "-9s", opacity: 0.75 },
  { left: "57%", size: 3, duration: "15.5s", delay: "-2.5s", opacity: 0.5 },
  { left: "63%", size: 4, duration: "12.5s", delay: "-7s", opacity: 0.7 },
  { left: "69%", size: 5, duration: "10.5s", delay: "-3.5s", opacity: 0.75 },
  { left: "75%", size: 3, duration: "14.5s", delay: "-6.5s", opacity: 0.55 },
  { left: "81%", size: 4, duration: "11.8s", delay: "-1.5s", opacity: 0.65 },
  { left: "87%", size: 5, duration: "13.2s", delay: "-8.5s", opacity: 0.7 },
  { left: "93%", size: 3, duration: "15s", delay: "-4.5s", opacity: 0.55 },
  { left: "97%", size: 4, duration: "12s", delay: "-7.5s", opacity: 0.65 },
];

const STARS = [
  { cx: 110, cy: 55, r: 1.8, delay: "0s" },
  { cx: 240, cy: 90, r: 1.4, delay: "0.8s" },
  { cx: 380, cy: 42, r: 2.1, delay: "1.5s" },
  { cx: 520, cy: 78, r: 1.5, delay: "0.4s" },
  { cx: 690, cy: 38, r: 2.0, delay: "1.9s" },
  { cx: 830, cy: 85, r: 1.6, delay: "1.1s" },
  { cx: 980, cy: 50, r: 2.2, delay: "0.3s" },
  { cx: 1140, cy: 92, r: 1.5, delay: "1.7s" },
  { cx: 1290, cy: 46, r: 1.9, delay: "0.9s" },
];

const PINE_LIGHTS_LEFT = [
  { cx: 132, cy: 528, color: "#ef4444", delay: "0s" },
  { cx: 156, cy: 545, color: "#facc15", delay: "0.4s" },
  { cx: 124, cy: 565, color: "#38bdf8", delay: "0.8s" },
  { cx: 162, cy: 582, color: "#22c55e", delay: "1.2s" },
  { cx: 138, cy: 604, color: "#fb7185", delay: "0.2s" },
  { cx: 230, cy: 500, color: "#facc15", delay: "0.6s" },
  { cx: 255, cy: 522, color: "#ef4444", delay: "1.1s" },
  { cx: 218, cy: 548, color: "#22c55e", delay: "0.3s" },
  { cx: 262, cy: 566, color: "#38bdf8", delay: "0.9s" },
  { cx: 235, cy: 590, color: "#facc15", delay: "1.4s" },
  { cx: 205, cy: 612, color: "#ef4444", delay: "0.5s" },
];

const PINE_LIGHTS_RIGHT = [
  { cx: 1148, cy: 502, color: "#38bdf8", delay: "0.2s" },
  { cx: 1175, cy: 526, color: "#ef4444", delay: "0.7s" },
  { cx: 1136, cy: 550, color: "#facc15", delay: "1.1s" },
  { cx: 1184, cy: 572, color: "#22c55e", delay: "0.4s" },
  { cx: 1152, cy: 598, color: "#fb7185", delay: "1.3s" },
  { cx: 1265, cy: 530, color: "#facc15", delay: "0.1s" },
  { cx: 1292, cy: 552, color: "#38bdf8", delay: "0.9s" },
  { cx: 1255, cy: 574, color: "#ef4444", delay: "0.5s" },
  { cx: 1298, cy: 596, color: "#22c55e", delay: "1.2s" },
];

export function SantaLandscapeBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-gradient-to-b from-[#0f223d] via-[#1b3a5c] to-[#dce8f2]"
    >
      {/* Resplandor sutil de aurora boreal */}
      <div className="aurora-glow absolute -top-24 left-1/4 h-72 w-[55%] rounded-full bg-gradient-to-r from-emerald-400/15 via-teal-300/20 to-amber-200/10 blur-3xl" />

      {/* Paisaje SVG: estrellas, montañas nevadas, taller de Santa y pinos iluminados */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="mountainBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#355070" />
            <stop offset="100%" stopColor="#223752" />
          </linearGradient>
          <linearGradient id="mountainMid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#26405e" />
            <stop offset="100%" stopColor="#182b42" />
          </linearGradient>
          <linearGradient id="snowSlope" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#dbeafe" />
          </linearGradient>
          <radialGradient id="workshopWarmth" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Estrellas parpadeantes */}
        {STARS.map((star, idx) => (
          <circle
            key={idx}
            cx={star.cx}
            cy={star.cy}
            r={star.r}
            fill="#fef3c7"
            className="star-twinkle"
            style={{ animationDelay: star.delay }}
          />
        ))}

        {/* Luna invernal */}
        <circle cx="1220" cy="115" r="34" fill="#fef3c7" fillOpacity="0.9" />
        <circle cx="1220" cy="115" r="56" fill="#fef3c7" fillOpacity="0.14" />

        {/* Montañas lejanas cubiertas de nieve */}
        <path
          d="M0 520 L180 310 L350 455 L560 270 L770 460 L980 285 L1190 440 L1360 320 L1440 390 L1440 720 L0 720 Z"
          fill="url(#mountainBack)"
        />
        {/* Cumbres nevadas traseras */}
        <path
          d="M180 310 L132 366 L165 358 L185 378 L215 354 L235 368 Z"
          fill="#eef6ff"
        />
        <path
          d="M560 270 L498 342 L536 332 L565 356 L598 330 L626 346 Z"
          fill="#f1f7fe"
        />
        <path
          d="M980 285 L922 352 L958 344 L984 366 L1015 340 L1042 355 Z"
          fill="#eef6ff"
        />
        <path
          d="M1360 320 L1315 372 L1348 364 L1365 382 L1392 362 L1412 372 Z"
          fill="#e2effc"
        />

        {/* Montañas medias */}
        <path
          d="M0 565 L120 420 L290 540 L470 395 L660 550 L870 405 L1060 545 L1280 410 L1440 520 L1440 720 L0 720 Z"
          fill="url(#mountainMid)"
        />
        <path
          d="M470 395 L425 446 L458 438 L474 456 L502 436 L520 448 Z"
          fill="#e8f2fc"
        />
        <path
          d="M870 405 L825 455 L856 446 L876 466 L904 444 L922 456 Z"
          fill="#e8f2fc"
        />
        <path
          d="M1280 410 L1234 460 L1264 452 L1284 470 L1312 450 L1330 462 Z"
          fill="#e2effc"
        />

        {/* Colinas nevadas del valle */}
        <path
          d="M0 600 Q360 545 720 585 Q1080 620 1440 565 L1440 720 L0 720 Z"
          fill="url(#snowSlope)"
        />
        <path
          d="M0 635 Q420 605 820 630 Q1140 650 1440 615 L1440 720 L0 720 Z"
          fill="#ffffff"
          fillOpacity="0.85"
        />

        {/* Resplandor cálido alrededor del Taller de Santa */}
        <circle cx="720" cy="565" r="145" fill="url(#workshopWarmth)" />

        {/* Taller de Santa en el centro del valle */}
        <g transform="translate(625, 480)">
          {/* Humo animado de la chimenea */}
          <circle
            cx="153"
            cy="-12"
            r="7"
            fill="#f1f5f9"
            className="chimney-smoke"
            style={{ animationDelay: "0s" }}
          />
          <circle
            cx="159"
            cy="-26"
            r="9"
            fill="#e2e8f0"
            className="chimney-smoke"
            style={{ animationDelay: "1.4s" }}
          />
          <circle
            cx="151"
            cy="-40"
            r="11"
            fill="#f8fafc"
            className="chimney-smoke"
            style={{ animationDelay: "2.8s" }}
          />

          {/* Chimenea de piedra */}
          <rect x="142" y="2" width="22" height="38" rx="2" fill="#64748b" />
          <rect x="139" y="0" width="28" height="6" rx="2" fill="#f8fafc" />

          {/* Cuerpo principal del taller */}
          <rect x="20" y="45" width="150" height="72" rx="4" fill="#991b1b" />
          {/* Ala lateral izquierda */}
          <rect x="-15" y="65" width="42" height="52" rx="3" fill="#7f1d1d" />
          <polygon points="-24,66 30,66 10,44" fill="#14532d" />
          <path d="M-24,66 L10,44 L30,66 L22,66 L10,51 L-16,66 Z" fill="#f8fafc" />

          {/* Techo nevado principal */}
          <polygon points="8,48 95,-4 182,48" fill="#14532d" />
          <path
            d="M4,49 Q45,22 95,-8 Q145,22 186,49 L174,54 Q135,28 95,4 Q55,28 16,54 Z"
            fill="#ffffff"
          />

          {/* Puerta de madera */}
          <rect x="81" y="75" width="28" height="42" rx="14" fill="#451a03" />
          <circle cx="103" cy="97" r="2.2" fill="#facc15" />

          {/* Ventanas cálidas iluminadas */}
          <g className="window-glow">
            <rect x="36" y="68" width="26" height="24" rx="3" fill="#fde047" />
            <rect x="128" y="68" width="26" height="24" rx="3" fill="#fde047" />
            <rect x="-6" y="78" width="18" height="18" rx="2" fill="#fde047" />
            <circle cx="95" cy="24" r="9" fill="#fde047" />
          </g>
          {/* Marcos de ventanas */}
          <path
            d="M49 68 V92 M36 80 H62 M141 68 V92 M128 80 H154 M3 78 V96 M-6 87 H12"
            stroke="#78350f"
            strokeWidth="2"
          />
        </g>

        {/* Pinos silvestres a la izquierda */}
        <g>
          {/* Pino izquierdo 1 */}
          <rect x="136" y="612" width="12" height="22" fill="#451a03" />
          <polygon points="142,495 102,555 182,555" fill="#14532d" />
          <polygon points="142,530 92,588 192,588" fill="#166534" />
          <polygon points="142,562 84,618 200,618" fill="#14532d" />

          {/* Pino izquierdo 2 (más alto) */}
          <rect x="230" y="616" width="14" height="24" fill="#451a03" />
          <polygon points="237,462 192,532 282,532" fill="#134e2a" />
          <polygon points="237,502 180,572 294,572" fill="#15803d" />
          <polygon points="237,544 170,620 304,620" fill="#14532d" />

          {/* Pino pequeño frente */}
          <rect x="70" y="625" width="10" height="16" fill="#451a03" />
          <polygon points="75,548 45,595 105,595" fill="#166534" />
          <polygon points="75,576 38,628 112,628" fill="#14532d" />
        </g>

        {/* Pinos silvestres a la derecha */}
        <g>
          {/* Pino derecho 1 (alto) */}
          <rect x="1152" y="610" width="14" height="24" fill="#451a03" />
          <polygon points="1159,466 1114,536 1204,536" fill="#134e2a" />
          <polygon points="1159,506 1102,576 1216,576" fill="#15803d" />
          <polygon points="1159,548 1094,616 1224,616" fill="#14532d" />

          {/* Pino derecho 2 */}
          <rect x="1268" y="612" width="12" height="22" fill="#451a03" />
          <polygon points="1274,496 1234,556 1314,556" fill="#14532d" />
          <polygon points="1274,532 1224,588 1324,588" fill="#166534" />
          <polygon points="1274,564 1216,618 1332,618" fill="#14532d" />

          {/* Pino pequeño derecha */}
          <rect x="1358" y="620" width="10" height="16" fill="#451a03" />
          <polygon points="1363,544 1334,592 1392,592" fill="#166534" />
          <polygon points="1363,572 1328,624 1398,624" fill="#14532d" />
        </g>

        {/* Luces navideñas de colores en los pinos silvestres */}
        {[...PINE_LIGHTS_LEFT, ...PINE_LIGHTS_RIGHT].map((light, idx) => (
          <g key={idx}>
            <circle
              cx={light.cx}
              cy={light.cy}
              r="7"
              fill={light.color}
              fillOpacity="0.28"
              className="pine-light-twinkle"
              style={{ animationDelay: light.delay }}
            />
            <circle
              cx={light.cx}
              cy={light.cy}
              r="3.2"
              fill={light.color}
              className="pine-light-twinkle"
              style={{ animationDelay: light.delay }}
            />
          </g>
        ))}
      </svg>

      {/* Copos de nieve cayendo suavemente */}
      <div className="absolute inset-0">
        {SNOWFLAKES.map((flake, idx) => (
          <span
            key={idx}
            className="snowflake-fall absolute -top-4 rounded-full bg-white"
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
          />
        ))}
      </div>

      {/* Trineo pequeño de Santa con renos en loop continuo */}
      <div className="santa-sleigh-loop absolute top-[14%] left-0 w-28 sm:w-36 opacity-90">
        <svg
          viewBox="0 0 180 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto drop-shadow-sm"
        >
          {/* Riendas */}
          <path
            d="M58 34 L145 27 M58 37 L110 29"
            stroke="#facc15"
            strokeWidth="1.2"
            strokeOpacity="0.85"
          />

          {/* Trineo */}
          <path
            d="M14 43 H56 C62 43 65 39 63 34"
            stroke="#facc15"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M20 43 L24 38 M48 43 L45 38"
            stroke="#facc15"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M16 26 C18 35 23 39 34 39 H54 C57 39 58 33 54 29 L46 31 L36 26 H16 Z"
            fill="#991b1b"
            stroke="#facc15"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          {/* Bolsa de regalos */}
          <circle cx="26" cy="24" r="6" fill="#14532d" />
          <rect x="22" y="19" width="5" height="5" rx="1" fill="#facc15" />

          {/* Santa en el trineo */}
          <circle cx="40" cy="23" r="5" fill="#b91c1c" />
          <circle cx="40" cy="16" r="3.5" fill="#fde68a" />
          <path d="M36.5 17 C37 21 43 21 43.5 17 Z" fill="#ffffff" />
          <path d="M36 14 L40 8 L45 14 Z" fill="#991b1b" />
          <circle cx="40" cy="8" r="1.5" fill="#ffffff" />

          {/* Reno trasero */}
          <g transform="translate(88, 18)">
            <ellipse cx="14" cy="14" rx="9" ry="4.5" fill="#78350f" />
            <circle cx="23" cy="9" r="3.2" fill="#78350f" />
            <path
              d="M22 6 L20 2 M24 6 L26 2 M8 18 L5 24 M11 18 L12 24 M17 18 L15 24 M20 18 L23 24"
              stroke="#78350f"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          {/* Reno guía (Rodolfo) */}
          <g transform="translate(128, 15)">
            <ellipse cx="14" cy="14" rx="9.5" ry="4.5" fill="#92400e" />
            <circle cx="24" cy="9" r="3.3" fill="#92400e" />
            <circle cx="27.5" cy="9.2" r="1.8" fill="#ef4444" />
            <path
              d="M23 6 L21 1.5 M25 6 L27.5 1.5 M8 18 L4 24 M11 18 L12 24 M17 18 L15 24 M20 18 L24 24"
              stroke="#92400e"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
