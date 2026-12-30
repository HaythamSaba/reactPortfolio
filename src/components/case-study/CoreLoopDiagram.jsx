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

// Same boxes and edges as NODES/EDGES above, laid out as a single column
// (stacked top to bottom) for narrow screens instead of a horizontally
// scrolling flowchart.
const NODES_VERTICAL = {
  start: { x: 30, y: 10, w: 260, h: 50, lines: ["Check in a habit"], accent: true },
  xpAdded: { x: 30, y: 100, w: 260, h: 50, lines: ["XP added"] },
  levelUp: { x: 30, y: 190, w: 260, h: 50, lines: ["Level may rise"] },
  streak: { x: 30, y: 280, w: 260, h: 50, lines: ["Streak updated"] },
  achievementCheck: { x: 30, y: 370, w: 260, h: 50, lines: ["Achievement check"] },
  unlock: { x: 30, y: 460, w: 260, h: 50, lines: ["Unlocks if earned"] },
  refresh: { x: 30, y: 550, w: 260, h: 50, lines: ["Dashboard and", "stats refresh"] },
};

const EDGES_VERTICAL = [
  "M160,60 L160,100", // start -> xpAdded
  "M290,35 C330,35 330,305 290,305", // start -> streak
  "M290,35 C330,35 330,395 290,395", // start -> achievementCheck
  "M160,150 L160,190", // xpAdded -> levelUp
  "M160,420 L160,460", // achievementCheck -> unlock
  "M290,215 C330,215 330,575 290,575", // levelUp -> refresh
  "M290,305 C330,305 330,575 290,575", // streak -> refresh
  "M160,510 L160,550", // unlock -> refresh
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

const ARIA_LABEL =
  "HabitFlow core loop: checking in a habit adds XP, which may raise the level; updates the streak; and runs an achievement check, which may unlock an achievement. All three updates refresh the dashboard and stats.";

function ArrowMarker({ id }) {
  return (
    <defs>
      <marker
        id={id}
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
  );
}

function DiagramSvg({ markerId, nodes, edges, viewBox, className }) {
  return (
    <svg
      role="img"
      aria-label={ARIA_LABEL}
      viewBox={viewBox}
      className={className}
    >
      <title>HabitFlow core loop: one check-in, three updates</title>
      <ArrowMarker id={markerId} />

      {edges.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          markerEnd={`url(#${markerId})`}
          className="stroke-slate-500"
          strokeWidth={2}
        />
      ))}

      {Object.entries(nodes).map(([key, node]) => (
        <DiagramNode key={key} {...node} />
      ))}
    </svg>
  );
}

function CoreLoopDiagram() {
  return (
    <>
      {/* md+: full-width horizontal flowchart */}
      <div className="hidden w-full md:block">
        <DiagramSvg
          markerId="core-loop-arrow-h"
          nodes={NODES}
          edges={EDGES}
          viewBox="0 0 850 320"
          className="h-auto w-full"
        />
      </div>

      {/* below md: same boxes stacked top to bottom, arrows downward */}
      <div className="w-full md:hidden">
        <DiagramSvg
          markerId="core-loop-arrow-v"
          nodes={NODES_VERTICAL}
          edges={EDGES_VERTICAL}
          viewBox="0 0 360 620"
          className="h-auto w-full max-w-sm mx-auto"
        />
      </div>
    </>
  );
}

export default CoreLoopDiagram;
