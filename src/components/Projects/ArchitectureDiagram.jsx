function DiagramBox({ x, y, w, h, title, sub, dark = false, crimson = false }) {
  const fill = dark ? "#1A1614" : crimson ? "#8C1D18" : "#FFFFFF";
  const stroke = dark ? "#1A1614" : crimson ? "#8C1D18" : "#C7BBA6";
  const titleColor = dark || crimson ? "#FBF8F1" : "#1A1614";
  const subColor = dark ? "#DFD6C5" : crimson ? "#F5DFC6" : "#6E6359";

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="4"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.2"
      />
      <text
        x={x + w / 2}
        y={y + (sub ? h / 2 - 4 : h / 2 + 4)}
        textAnchor="middle"
        fill={titleColor}
        fontSize="11"
        fontWeight="700"
        fontFamily="Manrope, Inter, sans-serif"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 11}
          textAnchor="middle"
          fill={subColor}
          fontSize="9"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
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
      stroke="#6E6359"
      strokeWidth="1.35"
      markerEnd="url(#loom-arrow)"
    />
  );
}

export default function ArchitectureDiagram({ type }) {
  return (
    <div className="mt-4 rounded-sm border border-[#dfd6c5] bg-[#f4efe3] p-4 overflow-x-auto">
      <svg
        viewBox="0 0 560 184"
        className="w-full min-w-[460px] h-auto"
        role="img"
        aria-label="System Architecture Diagram"
      >
        <defs>
          <marker
            id="loom-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 7 3.5, 0 7" fill="#6E6359" />
          </marker>
        </defs>

        {type === "cloudops" && (
          <>
            <rect
              x="128"
              y="8"
              width="422"
              height="168"
              rx="4"
              fill="none"
              stroke="#B4691E"
              strokeDasharray="4 4"
            />
            <text
              x="140"
              y="24"
              fill="#6E6359"
              fontSize="9"
              fontFamily="ui-monospace, monospace"
            >
              AWS VPC 10.0.0.0/16 · Multi-AZ (ap-south-1)
            </text>
            <DiagramBox x="10" y="66" w="96" h="52" title="Operators" sub="HTTP :80" />
            <Arrow x1="106" y1="92" x2="140" y2="92" />
            <DiagramBox
              x="142"
              y="66"
              w="100"
              h="52"
              title="Public ALB"
              sub="alb-sg · IGW"
              dark
            />
            <Arrow x1="242" y1="82" x2="274" y2="64" />
            <Arrow x1="242" y1="102" x2="274" y2="120" />
            <DiagramBox
              x="276"
              y="38"
              w="126"
              h="46"
              title="EC2 AZ-a (Private)"
              sub="Nginx → Flask"
              crimson
            />
            <DiagramBox
              x="276"
              y="102"
              w="126"
              h="46"
              title="EC2 AZ-b (Private)"
              sub="Nginx → Flask"
              crimson
            />
            <Arrow x1="402" y1="61" x2="432" y2="83" />
            <Arrow x1="402" y1="125" x2="432" y2="103" />
            <DiagramBox
              x="434"
              y="61"
              w="104"
              h="62"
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
              y="66"
              w="114"
              h="54"
              title="React + Odia UI"
              sub="49,413 Villages"
              dark
            />
            <Arrow x1="128" y1="93" x2="162" y2="93" />
            <DiagramBox
              x="164"
              y="66"
              w="112"
              h="54"
              title="Flask API Core"
              sub="LGD + Weather"
              crimson
            />
            <Arrow x1="276" y1="80" x2="314" y2="38" />
            <Arrow x1="276" y1="93" x2="314" y2="93" />
            <Arrow x1="276" y1="106" x2="314" y2="148" />
            <DiagramBox
              x="316"
              y="14"
              w="112"
              h="44"
              title="XGBoost Yield"
              sub="R² = 0.9438"
            />
            <DiagramBox
              x="316"
              y="71"
              w="112"
              h="44"
              title="Gymnasium RL"
              sub="DQN Policy"
            />
            <DiagramBox
              x="316"
              y="128"
              w="112"
              h="44"
              title="Dual-CNN"
              sub="Grad-CAM · 50 cls"
            />
            <Arrow x1="428" y1="36" x2="454" y2="79" />
            <Arrow x1="428" y1="93" x2="454" y2="93" />
            <Arrow x1="428" y1="150" x2="454" y2="107" />
            <DiagramBox
              x="456"
              y="61"
              w="92"
              h="62"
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
              y="66"
              w="112"
              h="52"
              title="Thermal Data"
              sub="Coords + Time"
            />
            <Arrow x1="124" y1="92" x2="152" y2="92" />
            <DiagramBox
              x="154"
              y="66"
              w="118"
              h="52"
              title="Python Cleaning"
              sub="Schema + Risk"
              crimson
            />
            <Arrow x1="272" y1="92" x2="300" y2="92" />
            <DiagramBox
              x="302"
              y="66"
              w="112"
              h="52"
              title="REST API"
              sub="MySQL & MongoDB"
              dark
            />
            <Arrow x1="414" y1="92" x2="440" y2="92" />
            <DiagramBox
              x="442"
              y="66"
              w="106"
              h="52"
              title="Leaflet GIS"
              sub="GeoJSON Map"
            />
          </>
        )}

        {type === "presilink" && (
          <>
            <DiagramBox
              x="14"
              y="30"
              w="122"
              h="48"
              title="React Web SPA"
              sub="Student / CR / CC"
            />
            <DiagramBox
              x="14"
              y="104"
              w="122"
              h="48"
              title="Flutter Android"
              sub="2 Standalone Apps"
            />
            <Arrow x1="136" y1="54" x2="188" y2="82" />
            <Arrow x1="136" y1="128" x2="188" y2="104" />
            <DiagramBox
              x="190"
              y="63"
              w="156"
              h="58"
              title="Express API + Admin"
              sub="JWT · RBAC · PDF Check"
              crimson
            />
            <Arrow x1="346" y1="92" x2="394" y2="92" />
            <DiagramBox
              x="396"
              y="63"
              w="148"
              h="58"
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
              y="66"
              w="108"
              h="52"
              title="Docs & Query"
              sub="EN·OR·HI·KN"
            />
            <Arrow x1="120" y1="92" x2="148" y2="60" />
            <Arrow x1="120" y1="92" x2="148" y2="124" />
            <DiagramBox
              x="150"
              y="34"
              w="114"
              h="46"
              title="E5-base + FAISS"
              sub="Dense Top-20"
              crimson
            />
            <DiagramBox
              x="150"
              y="102"
              w="114"
              h="46"
              title="BM25 Lexical"
              sub="Sparse Top-20"
            />
            <Arrow x1="264" y1="57" x2="296" y2="83" />
            <Arrow x1="264" y1="125" x2="296" y2="101" />
            <DiagramBox
              x="298"
              y="66"
              w="110"
              h="52"
              title="RRF + BGE v2"
              sub="Top-5 Rerank"
              dark
            />
            <Arrow x1="408" y1="92" x2="434" y2="92" />
            <DiagramBox
              x="436"
              y="66"
              w="112"
              h="52"
              title="Qwen2.5-3B"
              sub="Cited Answer"
              crimson
            />
          </>
        )}
      </svg>
    </div>
  );
}
