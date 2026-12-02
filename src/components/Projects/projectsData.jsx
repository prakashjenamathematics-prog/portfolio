export const allProjects = [
  {
    id: "cloudops-iaas",
    title: "CloudOps — 2-Tier Cloud IaaS Architecture",
    category: "Cloud & Linux",
    subtitle: "AWS · Terraform · VPC · Linux · Nginx",
    summary:
      "Production-grade 2-tier highly available web architecture provisioned on AWS with Terraform, custom public and private subnets, least-privilege IAM, and a Linux web tier connected to private RDS MySQL.",
    highlights: [
      "Provisioned a custom VPC (10.0.0.0/16) split across public and private subnets with an Internet Gateway, NAT Gateway, and least-privilege IAM roles to isolate backend resources.",
      "Configured an Application Load Balancer, chained Security Groups, and an Ubuntu Linux web tier (Nginx + Gunicorn/Flask under systemd) connected to a private database subnet; verified health and reachability with ss, curl, and system logs.",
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
    id: "thermalx",
    title: "ThermalX — Geospatial Event Intelligence Platform",
    category: "Full-Stack & GIS",
    subtitle: "Python · Flask · REST APIs · MySQL · MongoDB",
    summary:
      "Collaborative geospatial thermal event detection and prioritization platform powering live interactive map monitoring and event analysis.",
    highlights: [
      "Led data collection, cleaning, and preprocessing workflows—validating coordinates, standardizing timestamps, and building a structured MongoDB-ready event schema.",
      "Contributed to backend REST API development, MySQL integration, and interactive Leaflet/GeoJSON map visualization.",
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
    id: "presilink",
    title: "PresiLink — University Student Collaboration Platform",
    category: "Full-Stack & GIS",
    subtitle: "React · Node.js · Express · MongoDB · Flutter",
    summary:
      "Modular client-server web and Android collaboration platform built for Presidency University MCA cohorts supporting verified academic resources, assignments, and campus communication.",
    highlights: [
      "Architected a modular client-server web platform and standalone Flutter Android apps supporting Students, Class Representatives, Course Coordinators, and Administrators.",
      "Implemented responsive frontend components, JWT authentication, %PDF upload validation, and structured backend endpoints with clean separation of concerns.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Flutter",
      "JWT Auth",
      "Tailwind CSS",
    ],
    diagramType: "presilink",
    demo: "https://presi-link.vercel.app/",
    accessNote: "Private Repo",
  },
  {
    id: "krushi-samruddhi",
    title: "Krushi Samruddhi Odisha AI",
    category: "AI & Vision",
    subtitle: "Python · GIS · XGBoost · RL · Deep Learning",
    summary:
      "Bilingual (Odia & English) village-level agricultural decision-support system for Odisha covering 30 districts and 49,413 villages with Survey of India GIS, crop-yield estimation, and leaf disease diagnosis.",
    highlights: [
      "Connected LGD administrative hierarchies and WGS84 GeoJSON village boundaries with live Open-Meteo/NASA POWER weather risk rules and XGBoost crop-yield forecasting (Test R² = 0.9438).",
      "Integrated Gymnasium RL irrigation policies, dual-CNN plant disease detection (EfficientNet-B0 & MobileNetV3-Large + Grad-CAM across 50 classes), and the SATHI Odia assistant.",
    ],
    technologies: [
      "Python",
      "Flask",
      "React",
      "MySQL",
      "XGBoost",
      "PyTorch",
      "GeoJSON / GIS",
    ],
    diagramType: "krushi",
    github:
      "https://github.com/prakashjenamathematics-prog/krushi-samruddhi-odisha-ai",
  },
  {
    id: "indicrag",
    title: "IndicRAG — Multilingual Retrieval-Augmented Generation",
    category: "AI & Vision",
    subtitle: "MCA Research · English, Odia, Hindi & Kannada",
    summary:
      "Document question-answering architecture built for Indian languages with hybrid semantic + lexical retrieval and verifiable page-level citations.",
    highlights: [
      "Combined 768-D Multilingual E5-base + FAISS dense search with BM25 lexical retrieval via Reciprocal Rank Fusion and BGE Reranker v2 M3.",
      "Grounded answers using 4-bit Qwen2.5-3B-Instruct with FastAPI backend citation verification against MySQL 8.0 UTF-8 (utf8mb4) metadata.",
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
    category: "AI & Vision",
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
    category: "AI & Vision",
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
    category: "AI & Vision",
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
  {
    id: "blood-bank",
    title: "Blood Bank Management System",
    category: "Full-Stack & GIS",
    subtitle: "Java · JSP · Servlets · JDBC · MySQL · Tomcat",
    summary:
      "3-tier Java EE web application on Apache Tomcat for managing blood donors, blood group inventory, patient records, and emergency hospital requests.",
    highlights: [
      "Implemented Java Servlets, JSP/JSTL dynamic views, and JDBC PreparedStatements connected to MySQL (mysql_database.sql) for secure CRUD operations.",
      "Built admin authentication, donor management, blood-group stock monitoring, and approval/rejection workflows for hospital blood requests.",
    ],
    technologies: [
      "Java",
      "JSP & JSTL",
      "Servlets",
      "JDBC",
      "MySQL",
      "Apache Tomcat",
      "Bootstrap",
    ],
    diagramType: "bloodbank",
    github:
      "https://github.com/prakashjenamathematics-prog/blood-bank-management-system",
  },
];
