import { useEffect, useState, useRef } from 'react';

interface WatchClockProps {
  size?: number;
  dialColor?: string;
  accentColor?: string;
  showGears?: boolean;
}

export default function WatchClock({
  size = 320,
  dialColor = '#0a0f1a',
  accentColor = '#c9a96e',
  showGears = true,
}: WatchClockProps) {
  const [time, setTime] = useState(new Date());
  const rafRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  useEffect(() => {
    startRef.current = performance.now();
    const tick = () => {
      setTime(new Date());
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const seconds = time.getSeconds() + time.getMilliseconds() / 1000;
  const minutes = time.getMinutes() + seconds / 60;
  const hours = (time.getHours() % 12) + minutes / 60;

  const secAngle = seconds * 6;
  const minAngle = minutes * 6;
  const hourAngle = hours * 30;

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 6;

  const hourMarks = Array.from({ length: 12 }, (_, i) => i * 30);
  const minuteMarks = Array.from({ length: 60 }, (_, i) => i * 6);

  return (
    <div className="watch-clock" style={{ width: size, height: size }}>
      <svg
        className="watch-clock__svg"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <defs>
          <radialGradient id="dialGrad" cx="40%" cy="35%">
            <stop offset="0%" stopColor={dialColor} stopOpacity="0.6" />
            <stop offset="100%" stopColor={dialColor} />
          </radialGradient>
          <radialGradient id="bezelGrad" cx="50%" cy="40%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.4" />
            <stop offset="60%" stopColor={accentColor} stopOpacity="0.15" />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.3" />
          </radialGradient>
          <linearGradient id="handGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accentColor} />
            <stop offset="100%" stopColor={accentColor} stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {showGears && (
          <g opacity="0.12">
            {[
              { cx: cx - r * 0.35, cy: cy + r * 0.3, r: 20, teeth: 12, speed: 8, dir: 1 },
              { cx: cx + r * 0.4, cy: cy - r * 0.25, r: 16, teeth: 10, speed: 6, dir: -1 },
              { cx: cx + r * 0.2, cy: cy + r * 0.45, r: 12, teeth: 8, speed: 4, dir: 1 },
            ].map((g, i) => (
              <Gear
                key={i}
                cx={g.cx}
                cy={g.cy}
                r={g.r}
                teeth={g.teeth}
                angle={(time.getTime() / 1000 / g.speed) * g.dir * (180 / Math.PI)}
                color={accentColor}
              />
            ))}
          </g>
        )}

        <circle cx={cx} cy={cy} r={r} fill="url(#bezelGrad)" />
        <circle cx={cx} cy={cy} r={r - 2} fill="none" stroke={accentColor} strokeWidth="1" opacity="0.4" />
        <circle cx={cx} cy={cy} r={r - 8} fill="url(#dialGrad)" stroke={accentColor} strokeWidth="0.5" opacity="0.6" />

        {minuteMarks.map((angle, i) => {
          const isHour = i % 5 === 0;
          const rad = (angle - 90) * (Math.PI / 180);
          const r1 = r - 12;
          const r2 = isHour ? r - 22 : r - 16;
          return (
            <line
              key={i}
              x1={cx + r1 * Math.cos(rad)}
              y1={cy + r1 * Math.sin(rad)}
              x2={cx + r2 * Math.cos(rad)}
              y2={cy + r2 * Math.sin(rad)}
              stroke={isHour ? accentColor : accentColor}
              strokeWidth={isHour ? 2 : 0.5}
              opacity={isHour ? 0.8 : 0.3}
              strokeLinecap="round"
            />
          );
        })}

        {hourMarks.map((angle, i) => {
          const rad = (angle - 90) * (Math.PI / 180);
          const rText = r - 36;
          const x = cx + rText * Math.cos(rad);
          const y = cy + rText * Math.sin(rad);
          const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
          return (
            <text
              key={i}
              x={x}
              y={y}
              fill={accentColor}
              fontSize={size * 0.05}
              fontFamily="'Cormorant Garamond', serif"
              fontWeight="500"
              textAnchor="middle"
              dominantBaseline="central"
              opacity="0.85"
            >
              {numerals[i]}
            </text>
          );
        })}

        <line
          x1={cx}
          y1={cy}
          x2={cx + (r - 50) * Math.cos((hourAngle - 90) * (Math.PI / 180))}
          y2={cy + (r - 50) * Math.sin((hourAngle - 90) * (Math.PI / 180))}
          stroke="url(#handGrad)"
          strokeWidth={size * 0.028}
          strokeLinecap="round"
          opacity="0.95"
        />
        <line
          x1={cx}
          y1={cy}
          x2={cx + (r - 30) * Math.cos((minAngle - 90) * (Math.PI / 180))}
          y2={cy + (r - 30) * Math.sin((minAngle - 90) * (Math.PI / 180))}
          stroke="url(#handGrad)"
          strokeWidth={size * 0.018}
          strokeLinecap="round"
          opacity="0.9"
        />
        <line
          x1={cx}
          y1={cy + 20}
          x2={cx + (r - 18) * Math.cos((secAngle - 90) * (Math.PI / 180))}
          y2={cy + (r - 18) * Math.sin((secAngle - 90) * (Math.PI / 180))}
          stroke={accentColor}
          strokeWidth={size * 0.008}
          strokeLinecap="round"
          opacity="0.7"
        />

        <circle cx={cx} cy={cy} r={size * 0.025} fill={accentColor} />
        <circle cx={cx} cy={cy} r={size * 0.012} fill={dialColor} />
      </svg>
    </div>
  );
}

function Gear({
  cx,
  cy,
  r,
  teeth,
  angle,
  color,
}: {
  cx: number;
  cy: number;
  r: number;
  teeth: number;
  angle: number;
  color: string;
}) {
  const path = buildGearPath(r, teeth);
  return (
    <g transform={`translate(${cx}, ${cy}) rotate(${angle})`}>
      <path d={path} fill={color} opacity="0.3" />
      <circle r={r * 0.3} fill="none" stroke={color} strokeWidth="1" opacity="0.4" />
    </g>
  );
}

function buildGearPath(r: number, teeth: number): string {
  const innerR = r * 0.85;
  const toothW = (Math.PI * 2) / teeth / 2;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a1 = (i / teeth) * Math.PI * 2;
    const a2 = a1 + toothW * 0.4;
    const a3 = a1 + toothW * 0.6;
    const a4 = a1 + toothW;
    const p1 = polar(r, a1);
    const p2 = polar(r, a2);
    const p3 = polar(innerR, a3);
    const p4 = polar(innerR, a4);
    if (i === 0) d += `M ${p1.x} ${p1.y} `;
    d += `L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} L ${p4.x} ${p4.y} `;
  }
  d += 'Z';
  return d;
}

function polar(r: number, angle: number) {
  return { x: r * Math.cos(angle), y: r * Math.sin(angle) };
}
