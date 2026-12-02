export const featuredProject = {
  id: "krushi-samruddhi",
  title: "Krushi Samruddhi Odisha AI",
  subtitle: "MCA Major Project · Village-Level Agricultural GIS & AI Platform",
  category: "AI & ML",
  description:
    "Bilingual (Odia & English) agricultural decision-support platform covering all 30 districts, 318 blocks, 7,283 Gram Panchayats, and 49,413 villages of Odisha. Combines Survey of India WGS84 GeoJSON village boundaries, live Open-Meteo & NASA POWER weather risk rules, XGBoost crop-yield forecasting (R² = 0.9438), Gymnasium DQN reinforcement learning resource policies, dual-CNN leaf disease detection (EfficientNet-B0 & MobileNetV3-Large + Grad-CAM), and the SATHI Odia AI assistant.",
  technologies: [
    "Python",
    "Flask",
    "React",
    "MySQL",
    "XGBoost",
    "PyTorch",
    "Gymnasium RL",
    "GeoJSON / GIS",
  ],
  github: "https://github.com/prakashjenamathematics-prog/krushi-samruddhi-odisha-ai",
};

const projects = [
  {
    id: 1,
    title: "CloudOps Incident & SLA Platform",
    category: "Cloud & GIS",
    subtitle: "HA 2-Tier AWS IaaS · Terraform",
    description:
      "Production-grade 2-tier enterprise incident platform on AWS with Multi-AZ VPC, ALB, Auto Scaling Ubuntu 24.04 EC2 instances (Nginx + Gunicorn/Flask), private RDS MySQL 8.0, keyless SSM operations, RBAC, P1–P4 SLA timers, mandatory RCA gates, and live MTTA/MTTR KPI reports.",
    technologies: [
      "AWS IaaS",
      "Terraform",
      "Python Flask",
      "Nginx",
      "RDS MySQL",
      "Docker",
    ],
    github: "https://github.com/prakashjenamathematics-prog/ha-2tier-cloud-iaas",
  },
  {
    id: 2,
    title: "PresiLink — University Platform",
    category: "Full-Stack",
    subtitle: "Web Portal & Flutter Android Apps",
    description:
      "Full-stack academic collaboration platform for Presidency University MCA cohorts (MCA01–MCA06) supporting Students, Class Representatives, Course Coordinators, and Admins with verified PDF notes, assignments, all-section group chat, announcements, and standalone Flutter mobile apps.",
    technologies: [
      "React 18",
      "Node.js",
      "Express",
      "MongoDB",
      "Flutter",
      "Tailwind CSS",
    ],
    accessNote: "Campus Deployment · Private Repo",
  },
  {
    id: 3,
    title: "ThermalX — Geospatial Event Analysis",
    category: "Cloud & GIS",
    subtitle: "Hackathon · GIS & Frontend Integration",
    description:
      "Collaborative thermal anomaly detection and prioritization dashboard built for geospatial event monitoring. Led interactive Leaflet and GeoJSON map layers, thermal-event markers, and frontend-to-REST API integration.",
    technologies: [
      "React",
      "TypeScript",
      "Leaflet",
      "GeoJSON",
      "Node.js",
      "MongoDB Atlas",
    ],
    github: "https://github.com/PiushCodeCraft/ThermalX",
    demo: "https://thermal-x-seven.vercel.app/",
  },
  {
    id: 4,
    title: "IndicRAG — Multilingual Indian-Language RAG",
    category: "AI & ML",
    subtitle: "MCA Research Framework",
    description:
      "Document question-answering architecture for English, Odia, Hindi, and Kannada integrating Multilingual E5-base embeddings, FAISS dense search, BM25 lexical retrieval, Reciprocal Rank Fusion, BGE Reranker v2 M3, and 4-bit Qwen2.5-3B-Instruct with verifiable citations.",
    technologies: [
      "FastAPI",
      "React",
      "FAISS",
      "BM25 + RRF",
      "PyTorch",
      "MySQL 8.0",
    ],
    accessNote: "Research Architecture",
  },
  {
    id: 5,
    title: "Cigarette Violation Detection",
    category: "AI & ML",
    subtitle: "Computer Vision Surveillance",
    description:
      "Automated surveillance pipeline that detects persons and cigarettes in video streams, tracks individuals using ByteTrack, associates detections to identify restricted-area smoking violations, and logs violation events.",
    technologies: ["Python", "YOLOv11", "ByteTrack", "OpenCV", "Flask"],
    github:
      "https://github.com/prakashjenamathematics-prog/cigarette-violation-detection",
  },
  {
    id: 6,
    title: "AI Leaf Disease Prediction System",
    category: "AI & ML",
    subtitle: "CNN Plant Health Classifier",
    description:
      "Deep learning web application for diagnosing plant leaf diseases from uploaded images using convolutional neural networks, preprocessing pipelines, and disease guidance served via Flask.",
    technologies: ["Python", "TensorFlow", "Keras", "OpenCV", "Flask"],
    github:
      "https://github.com/prakashjenamathematics-prog/ai-leaf-disease-prediction",
  },
  {
    id: 7,
    title: "Smart Hostel Entry & Exit System",
    category: "AI & ML",
    subtitle: "Face Recognition Gate Monitoring",
    description:
      "Automated hostel attendance and security system replacing manual registers with real-time facial recognition, automatic IN/OUT logging, unknown-person alerts, and a warden dashboard.",
    technologies: ["Python", "OpenCV", "Face Recognition", "Flask", "MySQL"],
    github: "https://github.com/prakashjenamathematics-prog/smart-hostel-system",
  },
  {
    id: 8,
    title: "Blood Bank Management System",
    category: "Full-Stack",
    subtitle: "Java/JSP Web Application",
    description:
      "Server-side web application for organizing blood donors, patient records, blood-group inventory, and hospital blood requests with structured relational storage.",
    technologies: ["Java", "JSP", "MySQL", "HTML5", "CSS3"],
    github:
      "https://github.com/prakashjenamathematics-prog/blood-bank-management-system",
  },
];

export default projects;
