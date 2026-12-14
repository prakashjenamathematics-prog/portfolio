export const architectureBlueprints3D = {
  thermalx: {
    title: "ThermalX — Geospatial Event Intelligence Platform",
    subtitle: "4-Tier Geospatial Ingestion, Analytics & Dual-Persistence Stack",
    metrics: ["NASA FIRMS + OSM", "MySQL + MongoDB", "Live on Vercel"],
    layers: [
      {
        id: "client",
        name: "Client Leaflet / GeoJSON Map",
        role: "Presentation & GIS Layer",
        color: "#E2A03F",
        protocol: "HTTPS · GeoJSON",
        nodes: ["React + TypeScript", "Leaflet Interactive Map", "Priority Badges"],
        specs:
          "Renders interactive GeoJSON thermal layers, confidence cards, risk-tier filters (High/Medium/Low), and persistent event markers live at thermal-x-seven.vercel.app.",
      },
      {
        id: "api",
        name: "Flask & Express REST API",
        role: "Service & Validation Layer",
        color: "#C83E2B",
        protocol: "REST JSON · CORS",
        nodes: ["Flask Endpoints", "Node.js / Express", "Schema Validation"],
        specs:
          "Exposes structured query endpoints for spatial filtering, risk sorting, and event details with unified error handling and cross-origin controls.",
      },
      {
        id: "pipeline",
        name: "Data Preprocessing & Classification",
        role: "Python Analytics Tier",
        color: "#B85D3B",
        protocol: "Batch & Stream ETL",
        nodes: ["Coord Validation", "Persistent Detection", "Evidence Fusion"],
        specs:
          "Ingests NASA FIRMS, satellite, and OSM feeds; validates coordinates, normalizes ISO-8601 timestamps, detects persistent anomalies, and classifies Industrial vs Natural events.",
      },
      {
        id: "storage",
        name: "Dual Persistence (MySQL + MongoDB)",
        role: "Data Storage Tier",
        color: "#7C9070",
        protocol: "SQL + Document Wire",
        nodes: ["MySQL Relational", "MongoDB Event Docs", "GeoJSON Indexes"],
        specs:
          "Combines structured MySQL relational metadata and audit tables with MongoDB Atlas event schemas optimized for rapid geospatial lookups.",
      },
    ],
  },

  krushi: {
    title: "Krushi Samruddhi Odisha AI",
    subtitle: "Bilingual Village-Level GIS, MongoDB Atlas & Multi-Model AI Platform",
    metrics: ["49,413 Villages", "XGBoost R² = 0.9438", "Dual-CNN 86.12% Top-1"],
    layers: [
      {
        id: "ui",
        name: "React 19 Bilingual UI (Odia / English)",
        role: "Vercel Frontend Tier",
        color: "#E2A03F",
        protocol: "HTTPS · i18next OR/EN",
        nodes: ["12 Localized Screens", "SATHI Odia Drawer", "203KB Leaflet GIS"],
        specs:
          "Deployed on Vercel (krushi-samruddhi-odisha-ai.vercel.app) with full Odia/English parity, code-split React 19 views, client caching, and interactive EPSG:4326 maps.",
      },
      {
        id: "backend",
        name: "Flask & Docker API (Render / Vercel)",
        role: "Application Gateway",
        color: "#C83E2B",
        protocol: "14 Blueprints · JWT RBAC",
        nodes: ["PBKDF2 + HS256 Auth", "Gzip & Rate Limit", "CSV / XLSX / PDF"],
        specs:
          "Zero-PyTorch slim Render Docker container serving 14 Flask blueprints with 4-role RBAC (Admin, Agricultural Officer, Researcher, Farmer) and multi-format report exports.",
      },
      {
        id: "gis",
        name: "MongoDB Atlas 2dsphere GIS & Weather",
        role: "Spatial & Telemetry Layer",
        color: "#B85D3B",
        protocol: "MongoDB 8.0 · EPSG:4326",
        nodes: ["30 Dist · 48,749 Mapped", "Survey of India SHP", "Open-Meteo + SoilGrids"],
        specs:
          "18 MongoDB Atlas collections (71 indexes) with native 2dsphere geospatial snapping across 48,749 mapped Odisha villages (49,413 total), 60-min weather TTL cache, and IMD/OUAT rules.",
      },
      {
        id: "ai",
        name: "AI Inference Tier (ML · RL · Dual-CNN · SATHI)",
        role: "Lightweight Production Inference",
        color: "#7C9070",
        protocol: "ONNX · Slim Joblib · NumPy",
        nodes: ["XGBoost R²=0.9438", "ONNX Dual-CNN 86.12%", "DQN RL + SATHI"],
        specs:
          "Runs 0.62MB slim XGBoost yield quantiles, ONNX Consensus Dual-CNN (EfficientNet-B0 + MobileNetV3, 86.12% Top-1, 92.67% consensus + Grad-CAM across 50 classes), 20KB NumPy DQN, and SATHI.",
      },
    ],
  },

  presilink: {
    title: "PresiLink — University Student Collaboration Platform",
    subtitle: "Multi-Client Web & Flutter Academic Collaboration Architecture",
    metrics: ["Web + 2 Flutter Apps", "4 RBAC Roles", "13 MongoDB Collections"],
    layers: [
      {
        id: "clients",
        name: "React Web Portal & Flutter Android Apps",
        role: "Multi-Platform Client Tier",
        color: "#E2A03F",
        protocol: "HTTPS · Vercel Proxy",
        nodes: ["React 18 Web SPA", "PresiLink Android", "PresiLink Admin App"],
        specs:
          "Unified web SPA live at presi-link.vercel.app plus standalone Flutter Android apps for Students, Class Representatives, Course Coordinators, and Administrators.",
      },
      {
        id: "api",
        name: "Node.js / Express REST API (JWT & RBAC)",
        role: "Dual Backend Services",
        color: "#C83E2B",
        protocol: "Port :5000 & :5500 · JWT",
        nodes: ["httpOnly JWT Refresh", "MCA01–MCA06 Isolation", "Admin Roster API"],
        specs:
          "Enforces 4-role and section-isolated permissions, 2-CR per section rules, Zod request validation, Helmet security headers, and standalone Admin CSV bulk student import.",
      },
      {
        id: "verification",
        name: "%PDF Magic-Byte Verification & Workflows",
        role: "File Security & Domain Logic",
        color: "#B85D3B",
        protocol: "Multer Binary Inspect",
        nodes: ["%PDF Header Guard", "+20 Contribution Pts", "7-Day TTL Group Chat"],
        specs:
          "Validates raw %PDF magic bytes on uploaded notes and assignment sheets (up to 10MB), streams authenticated PDF Blobs, and tracks idempotent contribution points.",
      },
      {
        id: "db",
        name: "MongoDB Atlas Collections",
        role: "Document Persistence Tier",
        color: "#7C9070",
        protocol: "Mongoose 8 · TTL & Text",
        nodes: ["13 Domain Collections", "Compound Unique Keys", "Protected File Store"],
        specs:
          "Persists users, notes, assignments, submissions, announcements, bookmarks, leaderboard contributions, and auto-expiring 7-day groupmessages via TTL indexes.",
      },
    ],
  },

  bloodbank: {
    title: "Blood Bank Management System",
    subtitle: "3-Tier Java EE MVC Architecture on Apache Tomcat",
    metrics: ["Java Servlets + JSP", "JDBC PreparedStatements", "MySQL Relational"],
    layers: [
      {
        id: "views",
        name: "Bootstrap / JSP & JSTL Frontend",
        role: "Presentation Layer",
        color: "#E2A03F",
        protocol: "HTTP · Server-Rendered",
        nodes: ["Admin Dashboard", "Donor Registration", "Live Stock Tables"],
        specs:
          "Responsive Bootstrap 4+ interface rendered dynamically with JSP and JSTL tags for donor search, blood group availability checks, and request submission.",
      },
      {
        id: "tomcat",
        name: "Apache Tomcat & Java Servlets",
        role: "Web Container & Controllers",
        color: "#C83E2B",
        protocol: "Java EE Servlet API",
        nodes: ["Admin Auth Guard", "Donor CRUD Servlets", "Request Approve/Reject"],
        specs:
          "Handles authenticated admin sessions, donor record lifecycle operations, blood inventory adjustments, and emergency request approvals cleanly inside Tomcat.",
      },
      {
        id: "jdbc",
        name: "JDBC PreparedStatements Layer",
        role: "Data Access Tier",
        color: "#B85D3B",
        protocol: "JDBC Type-4 Driver",
        nodes: ["Parameterized SQL", "Connection Handling", "Transaction Safety"],
        specs:
          "Protects against SQL injection using parameterized PreparedStatements and coordinates transactional stock updates across donor and request operations.",
      },
      {
        id: "mysql",
        name: "MySQL Database (mysql_database.sql)",
        role: "Relational Storage Tier",
        color: "#7C9070",
        protocol: "MySQL :3306",
        nodes: ["admin_users & donors", "blood_stock (A/B/AB/O)", "requests & history"],
        specs:
          "Normalized relational schema tracking donor profiles, blood group stock units, emergency requests, and historical donation records.",
      },
    ],
  },

  cloudops: {
    title: "CloudOps — 2-Tier Cloud IaaS Architecture",
    subtitle: "Terraform-Provisioned Multi-AZ AWS VPC with Isolated Private Tiers",
    metrics: ["VPC 10.0.0.0/16", "Multi-AZ ASG + ALB", "Keyless AWS SSM"],
    layers: [
      {
        id: "vpc",
        name: "Terraform Multi-AZ AWS VPC (10.0.0.0/16)",
        role: "Infrastructure as Code Plane",
        color: "#E2A03F",
        protocol: "Terraform >=1.5 · ap-south-1",
        nodes: ["6 Multi-AZ Subnets", "Least-Privilege IAM", "Private S3 Artifacts"],
        specs:
          "Declarative Terraform modules defining public, private-app, and private-DB subnets across AZ-a and AZ-b plus encrypted S3 release artifacts and CloudWatch 14-day logs.",
      },
      {
        id: "edge",
        name: "IGW, Public Subnets & Application Load Balancer",
        role: "Public Ingress & Egress Tier",
        color: "#C83E2B",
        protocol: "HTTP :80 · /health Probe",
        nodes: ["Internet Gateway", "ALB (alb-sg :80)", "NAT Gateway + EIP"],
        specs:
          "Internet-facing ALB balances requests across Multi-AZ private instances while outbound-only NAT Gateway supplies secure OS updates, SSM, and S3 artifact downloads.",
      },
      {
        id: "security",
        name: "Chained Security Groups (alb-sg → web-sg → db-sg)",
        role: "Zero-Trust Network Boundary",
        color: "#B85D3B",
        protocol: "SG-ID Chaining · No SSH",
        nodes: ["alb-sg -> web-sg :80", "web-sg -> db-sg :3306", "Zero Public SSH :22"],
        specs:
          "Enforces strict upstream Security Group referencing rather than open CIDR ranges, eliminating bastion hosts and open SSH ports completely.",
      },
      {
        id: "app",
        name: "Ubuntu 24.04 + Nginx + Gunicorn/Flask (systemd)",
        role: "Private App Auto Scaling Tier",
        color: "#C83E2B",
        protocol: "Nginx :80 -> WSGI :5000",
        nodes: ["ASG (min 2 / max 3)", "P1–P4 SLA & RCA Gate", "ss / curl Diagnostics"],
        specs:
          "Stateless Multi-AZ Flask incident & SLA platform managed by systemd and Nginx, verified via verify_health.sh (ss, curl, systemctl) and /ready probes.",
      },
      {
        id: "db",
        name: "Private DB Subnets, RDS MySQL 8.0 & Keyless SSM",
        role: "Isolated Persistence & Ops Tier",
        color: "#7C9070",
        protocol: "MySQL :3306 · SSM :443",
        nodes: ["RDS db.t3.micro", "7-Table 3NF SLA Schema", "AWS SSM Session Mgr"],
        specs:
          "Non-public RDS MySQL 8.0 inside private DB subnets (.21.0 & .22.0) storing incidents, audit logs, and mandatory RCA reports, administered via IAM-audited SSM.",
      },
    ],
  },

  indicrag: {
    title: "IndicRAG — Multilingual Retrieval-Augmented Generation",
    subtitle: "Hybrid Dense + Lexical Retrieval & Citation-Grounded Indian-Language QA",
    metrics: ["EN · OR · HI · KN", "FAISS + BM25 + RRF", "4-bit Qwen2.5-3B"],
    layers: [
      {
        id: "ui",
        name: "FastAPI + React Multilingual Interface",
        role: "Ingestion & Chat Layer",
        color: "#E2A03F",
        protocol: "REST · PyMuPDF / docx",
        nodes: ["EN / Odia / Hindi / Kannada", "Unicode Norm & Lang ID", "500-Tok / 75-Overlap"],
        specs:
          "Processes uploaded PDF, DOCX, and TXT files through language detection, Unicode normalization, and overlapping metadata-aware chunking.",
      },
      {
        id: "hybrid",
        name: "Hybrid Retrieval (E5-base + FAISS + BM25 + RRF)",
        role: "Dual-Index Search Tier",
        color: "#C83E2B",
        protocol: "768-D Cosine + BM25",
        nodes: ["multilingual-e5-base", "FAISS Top-20 + BM25 Top-20", "RRF Fusion (k = 60)"],
        specs:
          "Fuses semantic dense vector candidates (768-D L2-normalized E5 embeddings) with exact lexical BM25 scores via Reciprocal Rank Fusion without score-scale distortion.",
      },
      {
        id: "rerank",
        name: "BGE Reranker v2 M3 Cross-Encoder",
        role: "Second-Stage Relevance Tier",
        color: "#B85D3B",
        protocol: "Joint Cross-Encoder",
        nodes: ["BAAI/bge-reranker-v2-m3", "Top-20 -> Top-5 Evidence", "Language-Aware Ranking"],
        specs:
          "Scores every fused candidate passage jointly with the user query to promote the highest-evidence Top-5 context chunks across low-resource scripts like Odia.",
      },
      {
        id: "llm",
        name: "4-Bit Qwen2.5-3B & MySQL 8.0 Citation Validator",
        role: "Grounded Generation & Storage",
        color: "#7C9070",
        protocol: "4-bit LLM · utf8mb4",
        nodes: ["Qwen2.5-3B-Instruct", "Doc / Page / Chunk Check", "11-Table MySQL 8.0"],
        specs:
          "Generates strictly evidence-grounded answers and validates every cited document, page number, and chunk ID against MySQL utf8mb4 tables before responding.",
      },
    ],
  },

  cigarette: {
    title: "Cigarette Violation Detection in Restricted Areas",
    subtitle: "Dual-Model YOLOv11s, ByteTrack & Spatial Containment Surveillance Pipeline",
    metrics: ["Dual YOLOv11s", "ByteTrack IDs", "Containment >= 0.30"],
    layers: [
      {
        id: "capture",
        name: "Live Video Stream / OpenCV Frame Capture",
        role: "Video Ingestion Tier",
        color: "#E2A03F",
        protocol: "OpenCV · Inference.py",
        nodes: ["CCTV / input_video.mp4", "Frame Decoding", "RGB Tensor Prep"],
        specs:
          "Captures surveillance frames sequentially via OpenCV in Inference.py for low-latency dual-model evaluation across restricted no-smoking zones.",
      },
      {
        id: "yolo",
        name: "Dual YOLOv11s Inference Pipeline",
        role: "Parallel Object Detection",
        color: "#C83E2B",
        protocol: "Ultralytics PyTorch",
        nodes: ["yolo11s.pt (COCO Person)", "best.pt (Custom Cigarette)", "Class 0 + Class 1 Boxes"],
        specs:
          "Runs pretrained COCO YOLOv11s for person localization alongside a custom fine-tuned YOLOv11s model (best.pt) specialized for small cigarette instances.",
      },
      {
        id: "track",
        name: "ByteTrack Multi-Object ID Tracking",
        role: "Temporal Identity Layer",
        color: "#B85D3B",
        protocol: "Kalman + Hungarian Match",
        nodes: ["Persistent Person IDs", "Frame-to-Frame Association", "Flicker Suppression"],
        specs:
          "Maintains consistent track IDs for every person across frames so transient occlusions do not reset violation tracking.",
      },
      {
        id: "containment",
        name: "Spatial Containment Engine (>= 0.30) & Logger",
        role: "Decision & Alert Layer",
        color: "#7C9070",
        protocol: "Overlap Ratio Rule",
        nodes: ["Area(Cig∩Person)/Area(Cig)", "Threshold >= 0.30", "Red Smoker / Green Safe"],
        specs:
          "Replaces standard IoU (which fails on tiny cigarette boxes) with containment ratio >= 0.30 to flag active smokers with red boxes and automated violation logs.",
      },
    ],
  },

  leaf: {
    title: "AI Leaf Disease Prediction System",
    subtitle: "End-to-End TensorFlow/Keras CNN Training & Flask Diagnosis Pipeline",
    metrics: ["PlantVillage CNN", "leaf_disease_model.h5", "Flask + disease_info.py"],
    layers: [
      {
        id: "upload",
        name: "Image Upload & OpenCV Preprocessing",
        role: "Client & Input Layer",
        color: "#E2A03F",
        protocol: "HTTP Multipart · OpenCV",
        nodes: ["Web Upload UI", "Resize & [0,1] Scale", "Augmentation Pipeline"],
        specs:
          "Accepts uploaded leaf images via templates/static web UI and standardizes resolution and pixel scaling via OpenCV before model inference.",
      },
      {
        id: "cnn",
        name: "Keras / TensorFlow CNN (leaf_disease_model.h5)",
        role: "Deep Learning Model Tier",
        color: "#C83E2B",
        protocol: "TensorFlow / Keras .h5",
        nodes: ["train_model.py", "Conv2D + MaxPool Blocks", "Augmented PlantVillage"],
        specs:
          "Convolutional neural network trained on augmented PlantVillage imagery and serialized to leaf_disease_model.h5 alongside class_names.txt.",
      },
      {
        id: "flask",
        name: "Flask Inference Service (app.py / predict_model.py)",
        role: "Application Serving Tier",
        color: "#B85D3B",
        protocol: "Python Flask · POST /predict",
        nodes: ["app.py Controller", "predict_model.py", "Top-1 Confidence Decode"],
        specs:
          "Handles upload routing, runs forward inference against loaded CNN weights, and resolves predicted class indices to canonical disease labels.",
      },
      {
        id: "remedy",
        name: "Structured Remediation Engine (disease_info.py)",
        role: "Knowledge & Output Layer",
        color: "#7C9070",
        protocol: "Python Knowledge Map",
        nodes: ["Disease Cause & Symptoms", "Treatment Guidance", "Rendered Diagnosis View"],
        specs:
          "Maps each predicted disease class to structured agronomic explanations, symptoms, and actionable prevention/treatment recommendations.",
      },
    ],
  },

  hostel: {
    title: "Smart Hostel Entry & Exit System",
    subtitle: "Real-Time Facial Recognition Gate Control & Streamlit Warden Portal",
    metrics: ["Haar Cascade + 128-D", "MySQL hostel.sql", "Streamlit Warden UI"],
    layers: [
      {
        id: "camera",
        name: "Gate Camera & OpenCV Haar Cascade Detector",
        role: "Edge Vision Capture Tier",
        color: "#E2A03F",
        protocol: "OpenCV · camera.py",
        nodes: ["Live Gate Stream", "detect_face.py", "haarcascade_frontalface"],
        specs:
          "Captures real-time gate video via utils/camera.py and isolates facial bounding regions rapidly using OpenCV Haar Cascade detection.",
      },
      {
        id: "embed",
        name: "128-D Face Embedding Matcher",
        role: "Biometric Recognition Tier",
        color: "#C83E2B",
        protocol: "face_recognition · PKL",
        nodes: ["encode_faces.py", "recognize_face.py", "face_encodings.pkl"],
        specs:
          "Compares 128-dimensional facial embeddings against enrolled student encodings to identify returning residents without manual registers or ID cards.",
      },
      {
        id: "logic",
        name: "Automated IN/OUT Toggle & Unknown Alerts",
        role: "Attendance & Security Logic",
        color: "#B85D3B",
        protocol: "attendance_logic.py",
        nodes: ["Auto IN / OUT Flip", "Timestamp Guard", "utils/notification.py"],
        specs:
          "Automatically toggles verified student IN/OUT status with timestamps while triggering instant security alerts for unrecognized visitors.",
      },
      {
        id: "portal",
        name: "MySQL (hostel.sql), CSV Logs & Streamlit Portal",
        role: "Persistence & Warden Dashboard",
        color: "#7C9070",
        protocol: "MySQL + Streamlit app.py",
        nodes: ["database/hostel.sql", "logs/hostel_logs.csv", "Warden Auth & Reports"],
        specs:
          "Stores structured student profiles and gate logs in MySQL alongside CSV exports, accessed exclusively via the authenticated Streamlit warden dashboard (app.py + login.py).",
      },
    ],
  },
};
