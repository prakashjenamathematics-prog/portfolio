export const allProjects = [
  {
    id: "thermalx",
    title: "ThermalX — Geospatial Event Intelligence Platform",
    category: "Full-Stack & APIs",
    subtitle: "REST APIs · Data Processing · MySQL · MongoDB · Leaflet",
    summary:
      "Collaborative full-stack and geospatial platform focused on thermal anomaly visualization, persistent event classification, and priority-based risk analysis.",
    highlights: [
      "Contributed to REST API development, data collection and preprocessing workflows, MySQL database integration, and structured MongoDB event schemas.",
      "Built collaborative geospatial visualization and interactive Leaflet/GeoJSON map layers for live thermal event monitoring.",
    ],
    technologies: [
      "Python",
      "Flask",
      "REST APIs",
      "MySQL",
      "MongoDB",
      "React",
      "Leaflet & GeoJSON",
    ],
    diagramType: "thermalx",
    github: "https://github.com/PiushCodeCraft/ThermalX",
    demo: "https://thermal-x-seven.vercel.app/",
  },
  {
    id: "krushi-samruddhi",
    title: "Krushi Samruddhi Odisha AI",
    category: "AI & GIS",
    subtitle: "Python · Flask · React · MongoDB Atlas · GIS · AI/ML",
    summary:
      "Live bilingual (Odia & English) village-level agricultural decision-support platform for Odisha covering 30 districts and 49,413 villages with Survey of India GIS, quantile crop-yield forecasting, RL guidance, and dual-CNN plant disease screening.",
    highlights: [
      "Powered by MongoDB Atlas (18 collections, 2dsphere GIS across 48,749 villages), Survey of India EPSG:4326 boundaries, Open-Meteo/SoilGrids telemetry, and XGBoost yield forecasting (Test R² = 0.9438).",
      "Deployed on Vercel + Render Docker with ONNX consensus Dual-CNN leaf screening (86.12% ensemble Top-1 + Grad-CAM across 50 classes), Gymnasium DQN irrigation policies, and the SATHI Odia AI assistant.",
    ],
    technologies: [
      "Python",
      "Flask",
      "React 19",
      "MongoDB Atlas",
      "XGBoost",
      "ONNX / CNN",
      "GeoJSON / GIS",
    ],
    diagramType: "krushi",
    github:
      "https://github.com/prakashjenamathematics-prog/krushi-samruddhi-odisha-ai",
    demo: "https://krushi-samruddhi-odisha-ai.vercel.app",
  },
  {
    id: "presilink",
    title: "PresiLink — University Student Collaboration Platform",
    category: "Full-Stack & APIs",
    subtitle: "React · Node.js · Backend APIs · MongoDB · Flutter",
    summary:
      "Centralized student management and academic collaboration platform built for Presidency University MCA cohorts supporting verified notes, assignments, group chat, and 4-role administration.",
    highlights: [
      "Architected a modular client-server web portal and standalone Flutter Android apps with clean separation of concerns for maintainability and cloud deployment readiness.",
      "Implemented JWT authentication, role- and section-isolated permissions, %PDF magic-byte upload verification, and real-time campus announcements.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "REST APIs",
      "MongoDB",
      "Flutter",
      "Tailwind CSS",
    ],
    diagramType: "presilink",
    demo: "https://presi-link.vercel.app/",
    accessNote: "Private Repo",
  },
  {
    id: "blood-bank",
    title: "Blood Bank Management System",
    category: "Full-Stack & APIs",
    subtitle: "Java · JSP · Servlets · JDBC · MySQL · Apache Tomcat",
    summary:
      "Java web application for organizing blood bank records, donor profiles, blood group stock levels, and hospital blood request workflows on a relational MySQL database.",
    highlights: [
      "Implemented server-side Java Servlets, JSP/JSTL views, and JDBC PreparedStatements connected to MySQL (mysql_database.sql) for reliable database operations.",
      "Built admin authentication, donor CRUD management, live stock tracking, and request approval/rejection workflows.",
    ],
    technologies: [
      "Java",
      "JSP & JSTL",
      "Servlets",
      "JDBC",
      "MySQL",
      "HTML5",
      "CSS3",
      "Bootstrap",
    ],
    diagramType: "bloodbank",
    github:
      "https://github.com/prakashjenamathematics-prog/blood-bank-management-system",
  },
  {
    id: "cloudops-iaas",
    title: "CloudOps — 2-Tier Cloud IaaS Architecture",
    category: "Cloud & Linux",
    subtitle: "AWS · Terraform · VPC · Linux · Nginx · RDS MySQL",
    summary:
      "Production-grade 2-tier highly available web architecture provisioned on AWS with Terraform, isolated public and private subnets, least-privilege IAM, and a Linux web tier connected to private RDS MySQL.",
    highlights: [
      "Provisioned a custom Multi-AZ VPC (10.0.0.0/16) with Internet Gateway, NAT Gateway, Application Load Balancer, and chained Security Groups to isolate backend tiers.",
      "Deployed Ubuntu 24.04 with Nginx and Gunicorn/Flask under systemd backed by private RDS MySQL 8.0, verified via ss, curl, keyless SSM, and automated integration tests.",
    ],
    technologies: [
      "AWS",
      "Terraform",
      "VPC & Subnets",
      "Linux / systemd",
      "Nginx",
      "Python Flask",
      "RDS MySQL 8.0",
      "Docker",
    ],
    diagramType: "cloudops",
    github: "https://github.com/prakashjenamathematics-prog/ha-2tier-cloud-iaas",
  },
  {
    id: "indicrag",
    title: "IndicRAG — Multilingual Retrieval-Augmented Generation",
    category: "AI & GIS",
    subtitle: "MCA Research · English, Odia, Hindi & Kannada",
    summary:
      "Multilingual document question-answering framework for Indian languages combining hybrid semantic + lexical retrieval with verifiable page-level source citations.",
    highlights: [
      "Combined 768-D Multilingual E5-base + FAISS dense search with BM25 lexical retrieval via Reciprocal Rank Fusion and BGE Reranker v2 M3.",
      "Grounded generation using 4-bit Qwen2.5-3B-Instruct with FastAPI citation validation backed by MySQL 8.0 UTF-8 (utf8mb4) metadata.",
    ],
    technologies: [
      "FastAPI",
      "React",
      "PyTorch",
      "FAISS",
      "BM25 + RRF",
      "MySQL 8.0",
    ],
    diagramType: "indicrag",
    accessNote: "MCA Research Paper",
  },
  {
    id: "cigarette-detection",
    title: "Cigarette Violation Detection in Restricted Areas",
    category: "AI & GIS",
    subtitle: "Python · YOLOv11s · ByteTrack · OpenCV",
    summary:
      "Real-time computer vision surveillance pipeline combining COCO person detection and custom-trained cigarette detection with spatial containment and ByteTrack tracking.",
    highlights: [
      "Implemented dual-model YOLOv11s inference (yolo11s.pt for persons and fine-tuned best.pt for cigarettes) with ByteTrack multi-object ID tracking.",
      "Associated cigarette detections with tracked individuals using a >=0.30 bounding-box containment threshold to flag restricted-area smoking violations accurately.",
    ],
    technologies: ["Python", "YOLOv11s", "ByteTrack", "OpenCV", "Ultralytics"],
    diagramType: "cigarette",
    github:
      "https://github.com/prakashjenamathematics-prog/cigarette-violation-detection",
  },
  {
    id: "leaf-disease",
    title: "AI Leaf Disease Prediction System",
    category: "AI & GIS",
    subtitle: "Python · TensorFlow · Keras · OpenCV · Flask",
    summary:
      "Deep learning web application that classifies plant leaf diseases from uploaded images using convolutional neural networks and structured remediation info.",
    highlights: [
      "Trained a CNN classifier (train_model.py → leaf_disease_model.h5) on augmented PlantVillage imagery with OpenCV and Keras preprocessing pipelines.",
      "Served predictions through Flask (app.py and predict_model.py) paired with disease_info.py to display diagnosis and treatment guidance.",
    ],
    technologies: ["Python", "TensorFlow", "Keras", "OpenCV", "Flask"],
    diagramType: "leaf",
    github:
      "https://github.com/prakashjenamathematics-prog/ai-leaf-disease-prediction",
  },
  {
    id: "smart-hostel",
    title: "Smart Hostel Entry & Exit System",
    category: "AI & GIS",
    subtitle: "Python · OpenCV · Face Recognition · Streamlit · MySQL",
    summary:
      "Automated hostel security and attendance system replacing manual registers with real-time facial recognition, automated IN/OUT logging, and a warden portal.",
    highlights: [
      "Built gate face detection (Haar Cascade) and 128-D face recognition matching to automatically toggle student IN/OUT status in MySQL (hostel.sql) and CSV logs.",
      "Added unknown-person security notifications and a Streamlit warden dashboard for student enrollment, live status tracking, and attendance reports.",
    ],
    technologies: [
      "Python",
      "OpenCV",
      "Face Recognition",
      "Haar Cascade",
      "Streamlit",
      "MySQL",
    ],
    diagramType: "hostel",
    github: "https://github.com/prakashjenamathematics-prog/smart-hostel-system",
  },
];
