// HabitFlow's core loop, as a flowchart: one check-in branches into three
// updates (XP, streak, achievements), which all converge back on the
// dashboard. Fixed content (not data-driven) since it's specific to how
// HabitFlow's systems connect, not something a future case study reuses.
const NODES = {
  start: { x: 16, y: 135, w: 160, h: 50, lines: ["Check in a habit"], accent: true },
  xpAdded: { x: 246, y: 25, w: 120, h: 50, lines: ["XP added"] },
  levelUp: { x: 426, y: 25, w: 160, h: 50, lines: ["Level may rise"] },
  streak: { x: 246, y: 135, w: 170, h: 50, lines: ["Streak updated"] },
  achievementCheck: { x: 246, y: 245, w: 170, h: 50, lines: ["Achievement check"] },
  unlock: { x: 446, y: 245, w: 160, h: 50, lines: ["Unlocks if earned"] },
  refresh: {
    x: 646,
    y: 135,
    w: 180,
    h: 50,
    lines: ["Dashboard and", "stats refresh"],
  },
};

const EDGES = [
  "M176,160 C220,160 220,50 246,50", // start -> xpAdded
  "M176,160 L246,160", // start -> streak
  "M176,160 C220,160 220,270 246,270", // start -> achievementCheck
  "M366,50 L426,50", // xpAdded -> levelUp
  "M416,270 L446,270", // achievementCheck -> unlock
  "M586,50 C620,50 620,160 646,160", // levelUp -> refresh
  "M416,160 L646,160", // streak -> refresh
  "M606,270 C640,270 640,160 646,160", // unlock -> refresh
];

function DiagramNode({ x, y, w, h, lines, accent }) {
  const centerX = x + w / 2;
  const centerY = y + h / 2;
  const firstLineY = lines.length > 1 ? centerY - 8 : centerY;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={14}
        className={
          accent
            ? "fill-primary-400"
            : "fill-white/5 stroke-primary-400/25"
        }
        strokeWidth={accent ? 0 : 1}
      />
      <text
        x={centerX}
        y={firstLineY}
        textAnchor="middle"
        dominantBaseline="middle"
        className={`text-[13px] font-semibold font-gilroy ${accent ? "fill-textColor" : "fill-slate-100"}`}
      >
        {lines.map((line, i) => (
          <tspan key={line} x={centerX} dy={i === 0 ? 0 : 18}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function CoreLoopDiagram() {
  return (
    <div className="w-full overflow-x-auto">
      <svg
        role="img"
        aria-label="HabitFlow core loop: checking in a habit adds XP, which may raise the level; updates the streak; and runs an achievement check, which may unlock an achievement. All three updates refresh the dashboard and stats."
        viewBox="0 0 850 320"
        className="h-auto w-full min-w-[700px] max-w-[850px] mx-auto"
      >
        <title>HabitFlow core loop: one check-in, three updates</title>
        <defs>
          <marker
            id="core-loop-arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M0,0 L10,5 L0,10 z" className="fill-slate-400" />
          </marker>
        </defs>

        {EDGES.map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            markerEnd="url(#core-loop-arrow)"
            className="stroke-slate-500"
            strokeWidth={2}
          />
        ))}

        {Object.entries(NODES).map(([key, node]) => (
          <DiagramNode key={key} {...node} />
        ))}
      </svg>
    </div>
  );
}

export default CoreLoopDiagram;
