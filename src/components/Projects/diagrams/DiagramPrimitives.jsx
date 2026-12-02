import { useId } from "react";

export function BlueprintFrame({
  viewBox = "0 0 860 390",
  title,
  children,
}) {
  const id = useId().replace(/:/g, "");
  const gridId = `bp-grid-${id}`;
  const arrowId = `bp-arrow-${id}`;
  const arrowCrimsonId = `bp-arrow-c-${id}`;

  return (
    <svg
      viewBox={viewBox}
      className="block w-full h-auto"
      role="img"
      aria-label={title}
    >
      <defs>
        <pattern
          id={gridId}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 20 0 L 0 0 0 20"
            fill="none"
            stroke="#E5DCCB"
            strokeWidth="0.6"
          />
        </pattern>
        <marker
          id={arrowId}
          markerWidth="8"
          markerHeight="8"
          refX="6.5"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0.5, 7 3.5, 0 6.5" fill="#4A423B" />
        </marker>
        <marker
          id={arrowCrimsonId}
          markerWidth="8"
          markerHeight="8"
          refX="6.5"
          refY="3.5"
          orient="auto"
        >
          <polygon points="0 0.5, 7 3.5, 0 6.5" fill="#8C1D18" />
        </marker>
      </defs>

      <rect width="100%" height="100%" fill="#FBF8F1" rx="6" />
      <rect width="100%" height="100%" fill={`url(#${gridId})`} rx="6" />

      {children({ arrowId, arrowCrimsonId })}
    </svg>
  );
}

export function Zone({
  x,
  y,
  w,
  h,
  label,
  accent = "gold",
  fill = "rgba(255,255,255,0.55)",
}) {
  const stroke =
    accent === "crimson"
      ? "#8C1D18"
      : accent === "dark"
        ? "#1A1614"
        : "#B4691E";
  const labelBg =
    accent === "crimson"
      ? "#8C1D18"
      : accent === "dark"
        ? "#1A1614"
        : "#F3EDE0";
  const labelColor = accent === "gold" ? "#6E4A16" : "#FBF8F1";

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="6"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.2"
        strokeDasharray="5 3"
      />
      <rect
        x={x + 8}
        y={y - 9}
        width={Math.min(w - 16, Math.max(84, label.length * 6.3 + 16))}
        height="17"
        rx="3"
        fill={labelBg}
        stroke={accent === "gold" ? "#D4B88C" : "none"}
        strokeWidth="0.8"
      />
      <text
        x={x + 15}
        y={y + 2.5}
        fill={labelColor}
        fontSize="9.5"
        fontWeight="700"
        fontFamily="ui-monospace, SFMono-Regular, monospace"
      >
        {label}
      </text>
    </g>
  );
}

export function Node({
  x,
  y,
  w,
  h,
  title,
  lines = [],
  variant = "white",
}) {
  const styles = {
    white: {
      fill: "#FFFFFF",
      stroke: "#C7BBA6",
      title: "#1A1614",
      sub: "#5A5047",
      bar: "#8C1D18",
    },
    dark: {
      fill: "#1A1614",
      stroke: "#1A1614",
      title: "#FBF8F1",
      sub: "#DFD6C5",
      bar: "#D49B42",
    },
    crimson: {
      fill: "#8C1D18",
      stroke: "#701612",
      title: "#FBF8F1",
      sub: "#F5DFC6",
      bar: "#D49B42",
    },
    cream: {
      fill: "#F3EDE0",
      stroke: "#B4691E",
      title: "#1A1614",
      sub: "#5A5047",
      bar: "#B4691E",
    },
  }[variant];

  const totalTextRows = 1 + lines.length;
  const startY = y + h / 2 - ((totalTextRows - 1) * 12) / 2 + 3.5;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="5"
        fill={styles.fill}
        stroke={styles.stroke}
        strokeWidth="1.2"
      />
      <rect x={x} y={y} width="3.5" height={h} rx="1.5" fill={styles.bar} />
      <text
        x={x + w / 2 + 1.5}
        y={startY}
        textAnchor="middle"
        fill={styles.title}
        fontSize="10.5"
        fontWeight="700"
        fontFamily="Manrope, Inter, sans-serif"
      >
        {title}
      </text>
      {lines.map((line, idx) => (
        <text
          key={line}
          x={x + w / 2 + 1.5}
          y={startY + (idx + 1) * 12.5}
          textAnchor="middle"
          fill={styles.sub}
          fontSize="8.8"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export function DbNode({ x, y, w, h, title, lines = [], dark = true }) {
  const fill = dark ? "#1A1614" : "#FFFFFF";
  const topFill = dark ? "#2B2420" : "#F3EDE0";
  const stroke = dark ? "#D49B42" : "#8C1D18";
  const titleColor = dark ? "#FBF8F1" : "#1A1614";
  const subColor = dark ? "#DFD6C5" : "#5A5047";
  const ry = 8;

  const totalRows = 1 + lines.length;
  const startY = y + ry + (h - ry) / 2 - ((totalRows - 1) * 12) / 2 + 3;

  return (
    <g>
      <path
        d={`M ${x} ${y + ry} L ${x} ${y + h - ry} A ${w / 2} ${ry} 0 0 0 ${
          x + w
        } ${y + h - ry} L ${x + w} ${y + ry} Z`}
        fill={fill}
        stroke={stroke}
        strokeWidth="1.25"
      />
      <ellipse
        cx={x + w / 2}
        cy={y + ry}
        rx={w / 2}
        ry={ry}
        fill={topFill}
        stroke={stroke}
        strokeWidth="1.25"
      />
      <text
        x={x + w / 2}
        y={startY}
        textAnchor="middle"
        fill={titleColor}
        fontSize="10.5"
        fontWeight="700"
        fontFamily="Manrope, Inter, sans-serif"
      >
        {title}
      </text>
      {lines.map((line, idx) => (
        <text
          key={line}
          x={x + w / 2}
          y={startY + (idx + 1) * 12}
          textAnchor="middle"
          fill={subColor}
          fontSize="8.5"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export function Edge({
  d,
  markerId,
  label,
  lx,
  ly,
  dashed = false,
  crimson = false,
}) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={crimson ? "#8C1D18" : "#4A423B"}
        strokeWidth="1.35"
        strokeDasharray={dashed ? "4 3" : undefined}
        markerEnd={`url(#${markerId})`}
      />
      {label && (
        <g>
          <rect
            x={lx - (label.length * 4.8 + 8) / 2}
            y={ly - 9}
            width={label.length * 4.8 + 8}
            height="14"
            rx="2.5"
            fill="#FBF8F1"
            stroke="#DFD6C5"
            strokeWidth="0.7"
          />
          <text
            x={lx}
            y={ly + 1}
            textAnchor="middle"
            fill={crimson ? "#8C1D18" : "#4A423B"}
            fontSize="8.2"
            fontWeight="600"
            fontFamily="ui-monospace, SFMono-Regular, monospace"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
}
