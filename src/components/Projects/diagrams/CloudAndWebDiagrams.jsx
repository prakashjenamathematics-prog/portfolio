import { BlueprintFrame, Zone, Node, DbNode, Edge } from "./DiagramPrimitives";

export function CloudOpsDiagram() {
  return (
    <BlueprintFrame
      viewBox="0 0 860 410"
      title="CloudOps 2-Tier Highly Available AWS IaaS Architecture"
    >
      {({ arrowId, arrowCrimsonId }) => (
        <>
          {/* External Clients & IGW */}
          <Node
            x={16}
            y={128}
            w={104}
            h={62}
            title="Operators"
            lines={["Admin / SRE", "HTTP :80"]}
            variant="white"
          />

          {/* Main VPC Boundary */}
          <Zone
            x={142}
            y={22}
            w={702}
            h={278}
            label="AWS CUSTOM VPC 10.0.0.0/16 · ap-south-1 (TERRAFORM IaC)"
            accent="dark"
          />

          {/* Public Subnets */}
          <Zone
            x={160}
            y={52}
            w={188}
            h={230}
            label="PUBLIC SUBNETS (.1.0 & .2.0)"
            accent="gold"
          />
          <Node
            x={174}
            y={74}
            w={160}
            h={44}
            title="Internet Gateway"
            lines={["IGW · Public Route"]}
            variant="cream"
          />
          <Node
            x={174}
            y={136}
            w={160}
            h={54}
            title="Application Load Balancer"
            lines={["alb-sg :80 · /health", "Multi-AZ Target Group"]}
            variant="dark"
          />
          <Node
            x={174}
            y={210}
            w={160}
            h={54}
            title="NAT Gateway + EIP"
            lines={["AZ-a Outbound Only", "OS / SSM / S3 / CW"]}
            variant="white"
          />

          {/* Private App Subnets */}
          <Zone
            x={374}
            y={52}
            w={246}
            h={230}
            label="PRIVATE APP TIER · ASG (MIN 2 / MAX 3)"
            accent="crimson"
          />
          <Node
            x={390}
            y={76}
            w={214}
            h={82}
            title="EC2 Ubuntu 24.04 (AZ-a)"
            lines={[
              "Subnet 10.0.11.0/24 · web-sg",
              "Nginx :80 -> Gunicorn/Flask :5000",
              "systemd · RBAC · SLA · RCA Engine",
            ]}
            variant="crimson"
          />
          <Node
            x={390}
            y={180}
            w={214}
            h={82}
            title="EC2 Ubuntu 24.04 (AZ-b)"
            lines={[
              "Subnet 10.0.12.0/24 · web-sg",
              "Nginx :80 -> Gunicorn/Flask :5000",
              "Stateless HMAC Sessions · /ready",
            ]}
            variant="crimson"
          />

          {/* Private DB Subnets */}
          <Zone
            x={646}
            y={52}
            w={182}
            h={230}
            label="PRIVATE DB (.21.0 & .22.0)"
            accent="dark"
          />
          <DbNode
            x={664}
            y={104}
            w={146}
            h={126}
            title="AWS RDS MySQL 8.0"
            lines={[
              "db.t3.micro · db-sg :3306",
              "publicly_accessible=false",
              "7-Table 3NF SLA Schema",
              "services · incidents · rca",
            ]}
          />

          {/* AWS Control Plane Services */}
          <Zone
            x={142}
            y={322}
            w={702}
            h={72}
            label="AWS MANAGEMENT, ARTIFACT & OBSERVABILITY PLANE (IAM LEAST-PRIVILEGE)"
            accent="gold"
          />
          <Node
            x={162}
            y={338}
            w={204}
            h={44}
            title="Private S3 Artifact Bucket"
            lines={["AES-256 · archive_file zip"]}
            variant="white"
          />
          <Node
            x={392}
            y={338}
            w={210}
            h={44}
            title="AWS SSM Session Manager"
            lines={["Keyless Ops · Zero SSH :22"]}
            variant="white"
          />
          <Node
            x={628}
            y={338}
            w={196}
            h={44}
            title="CloudWatch & verify_health.sh"
            lines={["14-Day Logs · ss / curl"]}
            variant="white"
          />

          {/* Flow Edges */}
          <Edge d="M 120 159 L 174 159" markerId={arrowCrimsonId} crimson label=":80" lx={146} ly={149} />
          <Edge d="M 254 118 L 254 136" markerId={arrowId} />
          <Edge d="M 334 152 L 390 116" markerId={arrowCrimsonId} crimson label="alb->web" lx={362} ly={122} />
          <Edge d="M 334 172 L 390 218" markerId={arrowCrimsonId} crimson />
          <Edge d="M 604 118 L 664 154" markerId={arrowId} label=":3306" lx={634} ly={125} />
          <Edge d="M 604 220 L 664 186" markerId={arrowId} />
          <Edge d="M 390 236 L 334 236" markerId={arrowId} dashed label="NAT" lx={362} ly={226} />
          <Edge d="M 497 338 L 497 264" markerId={arrowId} dashed label="HTTPS :443" lx={497} ly={304} />
        </>
      )}
    </BlueprintFrame>
  );
}

export function ThermalXDiagram() {
  return (
    <BlueprintFrame
      viewBox="0 0 860 365"
      title="ThermalX End-to-End Geospatial Event Intelligence Architecture"
    >
      {({ arrowId, arrowCrimsonId }) => (
        <>
          {/* Sources */}
          <Zone x={16} y={24} w={172} h={316} label="1. DATA COLLECTION" accent="gold" />
          <Node x={30} y={52} w={144} h={52} title="NASA FIRMS Feeds" lines={["Thermal Hotspots", "Lat / Lon / FRP"]} />
          <Node x={30} y={120} w={144} h={52} title="Satellite Imagery" lines={["Multi-temporal", "Radiance Observations"]} />
          <Node x={30} y={188} w={144} h={52} title="OSM & GeoJSON" lines={["Industrial / Forest", "Reference Layers"]} />
          <Node x={30} y={260} w={144} h={60} title="Validation & Cleaning" lines={["Coord Bounds Check", "ISO-8601 Timestamps", "Null Removal"]} variant="cream" />

          {/* Analytics & ML Pipeline */}
          <Zone x={212} y={24} w={252} h={316} label="2. PYTHON ANALYTICS & CLASSIFICATION" accent="crimson" />
          <Node x={228} y={52} w={220} h={54} title="Feature Engineering" lines={["Thermal · Spatial · Temporal", "Geospatial Context Joins"]} variant="white" />
          <Node x={228} y={124} w={220} h={54} title="Persistent Event Detection" lines={["Spatial-Temporal Clustering", "Recurring Anomaly Grouping"]} variant="crimson" />
          <Node x={228} y={196} w={220} h={56} title="Event Classification" lines={["Industrial | Forest / Natural | Other", "Confidence Scoring"]} variant="white" />
          <Node x={228} y={268} w={220} h={54} title="Evidence Fusion & Priority" lines={["Multi-Source Scoring", "Risk Tier: High / Medium / Low"]} variant="dark" />

          {/* Storage & API */}
          <Zone x={488} y={24} w={178} h={316} label="3. STORAGE & REST API" accent="dark" />
          <DbNode x={504} y={52} w={146} h={84} title="MongoDB Atlas" lines={["GeoJSON Event Docs", "Persistence & Risk"]} />
          <DbNode x={504} y={154} w={146} h={76} title="MySQL Relational" lines={["Metadata & Audit", "Structured Queries"]} dark={false} />
          <Node x={504} y={252} w={146} h={70} title="Backend REST APIs" lines={["Node.js / Express", "Python Flask Endpoints", "Validation & CORS"]} variant="crimson" />

          {/* Frontend GIS */}
          <Zone x={690} y={24} w={154} h={316} label="4. REACT + GIS UI" accent="gold" />
          <Node x={702} y={56} w={130} h={74} title="Leaflet GIS Map" lines={["GeoJSON Polygons", "Thermal Markers", "Layer Toggles"]} variant="dark" />
          <Node x={702} y={150} w={130} h={74} title="React + TypeScript" lines={["Priority Filters", "Confidence Cards", "Event Inspector"]} variant="white" />
          <Node x={702} y={244} w={130} h={74} title="Vercel Deployment" lines={["thermal-x-seven", "Live Web Client"]} variant="cream" />

          {/* Connectors */}
          <Edge d="M 102 104 L 102 120" markerId={arrowId} />
          <Edge d="M 102 240 L 102 260" markerId={arrowId} />
          <Edge d="M 174 288 L 200 288 L 200 79 L 228 79" markerId={arrowCrimsonId} crimson />
          <Edge d="M 338 106 L 338 124" markerId={arrowId} />
          <Edge d="M 338 178 L 338 196" markerId={arrowId} />
          <Edge d="M 338 252 L 338 268" markerId={arrowId} />
          <Edge d="M 448 295 L 474 295 L 474 96 L 504 96" markerId={arrowCrimsonId} crimson />
          <Edge d="M 474 192 L 504 192" markerId={arrowId} />
          <Edge d="M 577 136 L 577 154" markerId={arrowId} dashed />
          <Edge d="M 577 230 L 577 252" markerId={arrowId} />
          <Edge d="M 650 286 L 676 286 L 676 186 L 702 186" markerId={arrowCrimsonId} crimson label="JSON" lx={676} ly={236} />
          <Edge d="M 767 150 L 767 130" markerId={arrowId} />
          <Edge d="M 767 224 L 767 244" markerId={arrowId} />
        </>
      )}
    </BlueprintFrame>
  );
}

export function PresiLinkDiagram() {
  return (
    <BlueprintFrame
      viewBox="0 0 860 380"
      title="PresiLink Multi-Platform Web, Mobile, and Dual-API Architecture"
    >
      {({ arrowId, arrowCrimsonId }) => (
        <>
          {/* Client Apps */}
          <Zone x={16} y={24} w={196} h={334} label="CLIENT APPLICATIONS" accent="gold" />
          <Node
            x={30}
            y={52}
            w={168}
            h={82}
            title="React 18 + Vite Web SPA"
            lines={["Tailwind CSS · Axios", "Student / CR / CC / Admin", "Inline PDF Blob Viewer"]}
            variant="dark"
          />
          <Node
            x={30}
            y={152}
            w={168}
            h={84}
            title="PresiLink Android App"
            lines={["Flutter (Dart 3.10) · Dio", "Student / CR / CC Roles", "Secure Token Storage"]}
            variant="white"
          />
          <Node
            x={30}
            y={254}
            w={168}
            h={84}
            title="PresiLink Admin App"
            lines={["Standalone Flutter App", "Students · CCs · Subjects", "Direct :5500 Connect"]}
            variant="cream"
          />

          {/* Edge Proxy */}
          <Zone x={236} y={24} w={128} h={334} label="EDGE ROUTING" accent="dark" />
          <Node
            x={248}
            y={82}
            w={104}
            h={110}
            title="Vercel Proxy"
            lines={["presi-link.vercel", "/api/* · /uploads/*", "HTTPS Rewrites", "CORS Policy"]}
            variant="white"
          />
          <Node
            x={248}
            y={224}
            w={104}
            h={98}
            title="Admin Proxy"
            lines={["/api/admin-", "platform/*", "Isolated Route"]}
            variant="white"
          />

          {/* Backend Services */}
          <Zone x={388} y={24} w={252} h={334} label="DUAL EXPRESS API SERVICES (RENDER)" accent="crimson" />
          <Node
            x={404}
            y={52}
            w={220}
            h={168}
            title="Main Node/Express API (:5000)"
            lines={[
              "JWT httpOnly Silent Refresh + Zod",
              "Helmet · Rate Limit · Bcryptjs",
              "Section Isolation (MCA01–MCA06)",
              "2-CR Policy & +20 Contribution Pts",
              "Multer %PDF Magic-Byte Guard",
              "Notes · Assignments · Group Chat",
            ]}
            variant="crimson"
          />
          <Node
            x={404}
            y={238}
            w={220}
            h={102}
            title="Standalone Admin API (:5500)"
            lines={[
              "Dedicated Admin JWT Auth",
              "Single + CSV Bulk Roster Import",
              "Section Course Coordinator Mgmt",
              "Dynamic CORE / ELECTIVE / LAB",
            ]}
            variant="dark"
          />

          {/* Data Layer */}
          <Zone x={664} y={24} w={180} h={334} label="PERSISTENCE & FILES" accent="dark" />
          <DbNode
            x={680}
            y={58}
            w={148}
            h={154}
            title="MongoDB Atlas"
            lines={[
              "Mongoose 8 · 13 Collections",
              "users · notes · assignments",
              "submissions · contributions",
              "groupmessages (7d TTL)",
              "Compound & Text Indexes",
            ]}
          />
          <Node
            x={680}
            y={238}
            w={148}
            h={100}
            title="Protected File Store"
            lines={[
              "Verified PDFs (<=10MB)",
              "Chat Files (<=15MB)",
              "Authenticated Streaming",
              "Nodemailer OTP Mail",
            ]}
            variant="white"
          />

          {/* Edges */}
          <Edge d="M 198 94 L 248 118" markerId={arrowCrimsonId} crimson />
          <Edge d="M 198 192 L 248 164" markerId={arrowCrimsonId} crimson />
          <Edge d="M 198 294 L 248 274" markerId={arrowId} />
          <Edge d="M 352 136 L 404 136" markerId={arrowCrimsonId} crimson label="REST" lx={378} ly={125} />
          <Edge d="M 352 278 L 404 288" markerId={arrowId} label=":5500" lx={378} ly={270} />
          <Edge d="M 624 128 L 680 128" markerId={arrowId} />
          <Edge d="M 624 188 L 680 272" markerId={arrowId} dashed />
          <Edge d="M 624 276 L 650 276 L 650 174 L 680 174" markerId={arrowId} />
        </>
      )}
    </BlueprintFrame>
  );
}

export function BloodBankDiagram() {
  return (
    <BlueprintFrame
      viewBox="0 0 860 340"
      title="Blood Bank Management System Java EE 3-Tier MVC Architecture"
    >
      {({ arrowId, arrowCrimsonId }) => (
        <>
          {/* Client Browser Tier */}
          <Zone x={16} y={24} w={196} h={292} label="1. PRESENTATION TIER" accent="gold" />
          <Node
            x={30}
            y={56}
            w={168}
            h={78}
            title="Admin Portal"
            lines={["HTML5 · CSS3 · Bootstrap 4", "Manage Donors & Stock", "Approve / Reject Requests"]}
            variant="dark"
          />
          <Node
            x={30}
            y={154}
            w={168}
            h={78}
            title="Donor & Hospital UI"
            lines={["Register Blood Donors", "Submit Blood Requests", "Search Blood Availability"]}
            variant="white"
          />
          <Node
            x={30}
            y={250}
            w={168}
            h={50}
            title="Client Validation"
            lines={["JavaScript Form Checks"]}
            variant="cream"
          />

          {/* Apache Tomcat Container */}
          <Zone x={244} y={24} w={370} h={292} label="2. APACHE TOMCAT WEB CONTAINER (JAVA EE MVC)" accent="crimson" />
          <Node
            x={260}
            y={56}
            w={150}
            h={242}
            title="JSP + JSTL Views"
            lines={[
              "Dynamic HTML Rendering",
              "Session Auth Guards",
              "Donor History Tables",
              "Live Stock Matrix",
              "A+/A-/B+/B-/O+/O-/AB",
              "Request Status Badges",
            ]}
            variant="white"
          />
          <Node
            x={434}
            y={56}
            w={164}
            h={70}
            title="Auth & Donor Servlets"
            lines={["Admin Session Login", "Donor CRUD Operations"]}
            variant="crimson"
          />
          <Node
            x={434}
            y={142}
            w={164}
            h={70}
            title="Inventory & Request"
            lines={["Stock Group Updates", "Approve / Reject Flow"]}
            variant="crimson"
          />
          <Node
            x={434}
            y={228}
            w={164}
            h={70}
            title="JDBC Data Access"
            lines={["PreparedStatements", "Connection Pooling"]}
            variant="dark"
          />

          {/* MySQL Tier */}
          <Zone x={646} y={24} w={198} h={292} label="3. DATABASE TIER" accent="dark" />
          <DbNode
            x={664}
            y={64}
            w={162}
            h={214}
            title="MySQL Database"
            lines={[
              "mysql_database.sql",
              "admin_users table",
              "donors & blood_group",
              "blood_stock inventory",
              "blood_requests log",
              "donation_history",
            ]}
          />

          {/* Connectors */}
          <Edge d="M 198 96 L 260 116" markerId={arrowCrimsonId} crimson label="HTTP" lx={228} ly={94} />
          <Edge d="M 198 194 L 260 194" markerId={arrowCrimsonId} crimson />
          <Edge d="M 410 100 L 434 92" markerId={arrowId} />
          <Edge d="M 410 176 L 434 176" markerId={arrowId} />
          <Edge d="M 516 126 L 516 142" markerId={arrowId} />
          <Edge d="M 516 212 L 516 228" markerId={arrowId} />
          <Edge d="M 598 262 L 664 206" markerId={arrowCrimsonId} crimson label="JDBC :3306" lx={630} ly={250} />
        </>
      )}
    </BlueprintFrame>
  );
}
