function DiagramBox({ x, y, w, h, title, sub, dark = false, accent = false }) {
  const fill = dark ? "#111827" : accent ? "#f0fdf4" : "#ffffff";
  const stroke = dark ? "#1e293b" : accent ? "#14532d" : "#d6d3c9";
  const titleColor = dark ? "#ffffff" : accent ? "#14532d" : "#0f172a";
  const subColor = dark ? "#94a3b8" : "#64748b";

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="8"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.25"
      />
      <text
        x={x + w / 2}
        y={y + (sub ? h / 2 - 4 : h / 2 + 4)}
        textAnchor="middle"
        fill={titleColor}
        fontSize="11"
        fontWeight="700"
        fontFamily="Outfit, Inter, sans-serif"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 12}
          textAnchor="middle"
          fill={subColor}
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="#64748b"
      strokeWidth="1.4"
      markerEnd="url(#arch-arrow)"
    />
  );
}

export default function ArchitectureDiagram({ type }) {
  return (
    <div className="rounded-xl border border-[#e5e2da] bg-[#f6f5f0] p-4 overflow-x-auto">
      <svg
        viewBox="0 0 560 190"
        className="w-full min-w-[460px] h-auto"
        role="img"
        aria-label="System Architecture Diagram"
      >
        <defs>
          <marker
            id="arch-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 7 3.5, 0 7" fill="#64748b" />
          </marker>
        </defs>

        {type === "cloudops" && (
          <>
            <rect
              x="128"
              y="10"
              width="422"
              height="170"
              rx="10"
              fill="none"
              stroke="#cbd5e1"
              strokeDasharray="4 4"
            />
            <text
              x="140"
              y="26"
              fill="#64748b"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              AWS VPC 10.0.0.0/16 · Multi-AZ (ap-south-1)
            </text>
            <DiagramBox x="10" y="68" w="96" h="54" title="Operators" sub="HTTP :80" />
            <Arrow x1="106" y1="95" x2="140" y2="95" />
            <DiagramBox
              x="142"
              y="68"
              w="100"
              h="54"
              title="Public ALB"
              sub="alb-sg · IGW"
              dark
            />
            <Arrow x1="242" y1="84" x2="274" y2="68" />
            <Arrow x1="242" y1="106" x2="274" y2="124" />
            <DiagramBox
              x="276"
              y="40"
              w="126"
              h="48"
              title="EC2 AZ-a (Private)"
              sub="Nginx → Flask"
              accent
            />
            <DiagramBox
              x="276"
              y="106"
              w="126"
              h="48"
              title="EC2 AZ-b (Private)"
              sub="Nginx → Flask"
              accent
            />
            <Arrow x1="402" y1="64" x2="432" y2="86" />
            <Arrow x1="402" y1="130" x2="432" y2="108" />
            <DiagramBox
              x="434"
              y="64"
              w="104"
              h="64"
              title="RDS MySQL 8.0"
              sub="db-sg :3306"
              dark
            />
          </>
        )}

        {type === "krushi" && (
          <>
            <DiagramBox
              x="14"
              y="68"
              w="114"
              h="56"
              title="React + Odia UI"
              sub="49,413 Villages"
              dark
            />
            <Arrow x1="128" y1="96" x2="162" y2="96" />
            <DiagramBox
              x="164"
              y="68"
              w="112"
              h="56"
              title="Flask API Core"
              sub="LGD + Weather"
              accent
            />
            <Arrow x1="276" y1="82" x2="314" y2="42" />
            <Arrow x1="276" y1="96" x2="314" y2="96" />
            <Arrow x1="276" y1="110" x2="314" y2="150" />
            <DiagramBox
              x="316"
              y="16"
              w="112"
              h="44"
              title="XGBoost Yield"
              sub="R² = 0.9438"
            />
            <DiagramBox
              x="316"
              y="74"
              w="112"
              h="44"
              title="Gymnasium RL"
              sub="DQN Policy"
            />
            <DiagramBox
              x="316"
              y="132"
              w="112"
              h="44"
              title="Dual-CNN"
              sub="Grad-CAM · 50 cls"
            />
            <Arrow x1="428" y1="38" x2="454" y2="82" />
            <Arrow x1="428" y1="96" x2="454" y2="96" />
            <Arrow x1="428" y1="154" x2="454" y2="110" />
            <DiagramBox
              x="456"
              y="64"
              w="92"
              h="64"
              title="GIS + MySQL"
              sub="EPSG:4326"
              dark
            />
          </>
        )}

        {type === "thermalx" && (
          <>
            <DiagramBox
              x="12"
              y="68"
              w="112"
              h="54"
              title="Thermal Feeds"
              sub="Coords + Time"
            />
            <Arrow x1="124" y1="95" x2="152" y2="95" />
            <DiagramBox
              x="154"
              y="68"
              w="118"
              h="54"
              title="Python Cleaning"
              sub="Schema + Risk"
              accent
            />
            <Arrow x1="272" y1="95" x2="300" y2="95" />
            <DiagramBox
              x="302"
              y="68"
              w="112"
              h="54"
              title="REST API"
              sub="MySQL/MongoDB"
              dark
            />
            <Arrow x1="414" y1="95" x2="440" y2="95" />
            <DiagramBox
              x="442"
              y="68"
              w="106"
              h="54"
              title="Leaflet GIS"
              sub="GeoJSON Map"
            />
          </>
        )}

        {type === "presilink" && (
          <>
            <DiagramBox
              x="14"
              y="32"
              w="122"
              h="50"
              title="React Web SPA"
              sub="Student / CR / CC"
            />
            <DiagramBox
              x="14"
              y="108"
              w="122"
              h="50"
              title="Flutter Android"
              sub="2 Standalone Apps"
            />
            <Arrow x1="136" y1="57" x2="188" y2="84" />
            <Arrow x1="136" y1="133" x2="188" y2="108" />
            <DiagramBox
              x="190"
              y="66"
              w="156"
              h="60"
              title="Express API + Admin"
              sub="JWT · RBAC · PDF Check"
              accent
            />
            <Arrow x1="346" y1="96" x2="394" y2="96" />
            <DiagramBox
              x="396"
              y="66"
              w="148"
              h="60"
              title="MongoDB Atlas"
              sub="13 Collections · 7d TTL"
              dark
            />
          </>
        )}

        {type === "indicrag" && (
          <>
            <DiagramBox
              x="12"
              y="68"
              w="108"
              h="54"
              title="Docs & Query"
              sub="EN·OR·HI·KN"
            />
            <Arrow x1="120" y1="95" x2="148" y2="62" />
            <Arrow x1="120" y1="95" x2="148" y2="128" />
            <DiagramBox
              x="150"
              y="36"
              w="114"
              h="48"
              title="E5-base + FAISS"
              sub="Dense Top-20"
              accent
            />
            <DiagramBox
              x="150"
              y="106"
              w="114"
              h="48"
              title="BM25 Lexical"
              sub="Sparse Top-20"
            />
            <Arrow x1="264" y1="60" x2="296" y2="86" />
            <Arrow x1="264" y1="130" x2="296" y2="104" />
            <DiagramBox
              x="298"
              y="68"
              w="110"
              h="54"
              title="RRF + BGE v2"
              sub="Top-5 Rerank"
              dark
            />
            <Arrow x1="408" y1="95" x2="434" y2="95" />
            <DiagramBox
              x="436"
              y="68"
              w="112"
              h="54"
              title="Qwen2.5-3B"
              sub="Cited Answer"
              accent
            />
          </>
        )}

        {type === "generic" && (
          <>
            <DiagramBox x="24" y="68" w="136" h="54" title="Input / Media" sub="Client Upload" />
            <Arrow x1="160" y1="95" x2="208" y2="95" />
            <DiagramBox
              x="210"
              y="68"
              w="148"
              h="54"
              title="Application Core"
              sub="Inference / Logic"
              accent
            />
            <Arrow x1="358" y1="95" x2="404" y2="95" />
            <DiagramBox
              x="406"
              y="68"
              w="130"
              h="54"
              title="Database & UI"
              sub="Logs & Results"
              dark
            />
          </>
        )}
      </svg>
    </div>
  );
}
