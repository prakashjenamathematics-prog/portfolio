import { BlueprintFrame, Zone, Node, DbNode, Edge } from "./DiagramPrimitives";

export function KrushiDiagram() {
  return (
    <BlueprintFrame
      viewBox="0 0 860 420"
      title="Krushi Samruddhi Odisha AI Live Production Architecture"
    >
      {({ arrowId, arrowCrimsonId }) => (
        <>
          {/* Client Layer */}
          <Zone
            x={16}
            y={22}
            w={188}
            h={376}
            label="VERCEL · REACT 19 (OR/EN)"
            accent="gold"
          />
          <Node
            x={28}
            y={50}
            w={164}
            h={112}
            title="12 Localized Screens"
            lines={[
              "krushi-samruddhi.vercel",
              "i18next Odia & English",
              "Village Explorer · GIS Map",
              "Yield/RL · Disease Scan",
              "Reports · RBAC Admin",
            ]}
            variant="dark"
          />
          <Node
            x={28}
            y={180}
            w={164}
            h={86}
            title="SATHI Odia Assistant"
            lines={[
              "Context-Aware Drawer",
              "Gemini 2.5 Flash + Fallback",
              "Live Village Telemetry",
            ]}
            variant="cream"
          />
          <Node
            x={28}
            y={284}
            w={164}
            h={96}
            title="Axios API + Leaflet"
            lines={[
              "JWT Bearer · Client Cache",
              "203KB Simplified GeoJSON",
              "CSV / XLSX / PDF Export",
            ]}
            variant="white"
          />

          {/* Flask Backend Layer */}
          <Zone
            x={226}
            y={22}
            w={398}
            h={376}
            label="RENDER DOCKER · FLASK REST API (14 BLUEPRINTS)"
            accent="crimson"
          />
          <Node
            x={242}
            y={48}
            w={366}
            h={44}
            title="API Gateway · Gzip · Rate Limiter · PBKDF2 + JWT RBAC"
            lines={["Administrator · Agricultural Officer · Researcher · Farmer"]}
            variant="dark"
          />

          {/* Services Grid inside Flask */}
          <Node
            x={242}
            y={110}
            w={176}
            h={64}
            title="Admin & GIS Services"
            lines={[
              "30 Dist · 49,413 Villages",
              "PyProj + Shapely + 2dsphere",
            ]}
            variant="white"
          />
          <Node
            x={432}
            y={110}
            w={176}
            h={64}
            title="Weather, Soil & Risk"
            lines={[
              "Open-Meteo + SoilGrids v2",
              "60m Atlas TTL Cache + IMD",
            ]}
            variant="white"
          />

          <Node
            x={242}
            y={192}
            w={176}
            h={78}
            title="Slim XGBoost Yield"
            lines={[
              "13,517 Odisha DES Records",
              "Test R² = 0.9438 · 0.62MB",
              "Calibrated P10–P90 Bands",
            ]}
            variant="crimson"
          />
          <Node
            x={432}
            y={192}
            w={176}
            h={78}
            title="RL Resource Policy"
            lines={[
              "FAO-56 Gymnasium MDP",
              "20KB NumPy DQN Inference",
              "-38.5% Nitrate Leaching",
            ]}
            variant="crimson"
          />

          <Node
            x={242}
            y={288}
            w={176}
            h={92}
            title="ONNX Dual-CNN Lab"
            lines={[
              "EfficientNet + MobileNetV3",
              "86.12% Ensemble Top-1",
              "92.67% Consensus Gate",
              "OOD Filter + Grad-CAM",
            ]}
            variant="crimson"
          />
          <Node
            x={432}
            y={288}
            w={176}
            h={92}
            title="SATHI & Export Router"
            lines={[
              "Intent & Live DB Tools",
              "Gemini Vision / Chat",
              "CSV / Excel / PDF Reports",
            ]}
            variant="white"
          />

          {/* Data, GIS & External Layer */}
          <Zone
            x={646}
            y={22}
            w={198}
            h={376}
            label="CLOUD DATA & EXTERNAL"
            accent="dark"
          />
          <DbNode
            x={662}
            y={50}
            w={166}
            h={96}
            title="MongoDB Atlas 8.0"
            lines={[
              "18 Collections · 71 Indexes",
              "48,749 2dsphere Villages",
              "AWS ap-south-1 Mumbai",
            ]}
          />
          <Node
            x={662}
            y={162}
            w={166}
            h={74}
            title="Survey of India GIS"
            lines={[
              "ODISHA.shp (53,025 Poly)",
              "EPSG:4326 District JSON",
              "O(1) LGD Village Polygons",
            ]}
            variant="cream"
          />
          <Node
            x={662}
            y={252}
            w={166}
            h={64}
            title="Lightweight Inference"
            lines={[".onnx · Slim .joblib · .npy", "Zero-PyTorch Container"]}
            variant="white"
          />
          <Node
            x={662}
            y={330}
            w={166}
            h={54}
            title="External Agro & AI APIs"
            lines={["Open-Meteo · SoilGrids · Gemini"]}
            variant="white"
          />

          {/* Arrows */}
          <Edge d="M 192 108 L 242 74" markerId={arrowCrimsonId} crimson />
          <Edge d="M 192 222 L 242 74" markerId={arrowId} dashed />
          <Edge d="M 192 332 L 226 332" markerId={arrowCrimsonId} crimson />
          <Edge d="M 330 92 L 330 110" markerId={arrowId} />
          <Edge d="M 520 92 L 520 110" markerId={arrowId} />
          <Edge d="M 330 174 L 330 192" markerId={arrowId} />
          <Edge d="M 520 174 L 520 192" markerId={arrowId} />
          <Edge d="M 608 134 L 662 102" markerId={arrowId} />
          <Edge d="M 608 152 L 662 192" markerId={arrowId} />
          <Edge d="M 608 232 L 662 280" markerId={arrowCrimsonId} crimson />
          <Edge d="M 608 164 L 634 164 L 634 356 L 662 356" markerId={arrowId} dashed />
        </>
      )}
    </BlueprintFrame>
  );
}

export function IndicRagDiagram() {
  return (
    <BlueprintFrame
      viewBox="0 0 860 390"
      title="IndicRAG Multilingual Retrieval-Augmented Generation Architecture"
    >
      {({ arrowId, arrowCrimsonId }) => (
        <>
          {/* Top Ingestion Pipeline */}
          <Zone
            x={16}
            y={22}
            w={828}
            h={126}
            label="OFFLINE DOCUMENT INGESTION & INDEXING PIPELINE (EN · ODIA · HINDI · KANNADA)"
            accent="gold"
          />
          <Node
            x={30}
            y={50}
            w={136}
            h={78}
            title="React + FastAPI"
            lines={["Upload PDF / DOCX", "TXT · Auth Check", "PyMuPDF / docx"]}
            variant="dark"
          />
          <Node
            x={192}
            y={50}
            w={148}
            h={78}
            title="Lang Detect & Norm"
            lines={["EN / OR / HI / KN", "Unicode Normalize", "Preserve Page Meta"]}
            variant="white"
          />
          <Node
            x={366}
            y={50}
            w={142}
            h={78}
            title="Overlap Chunking"
            lines={["500-Token Window", "75-Token Overlap", "Chunk + Page IDs"]}
            variant="cream"
          />
          <Node
            x={534}
            y={50}
            w={150}
            h={78}
            title="Multilingual E5-base"
            lines={["intfloat/e5-base", "768-D Vectors", "L2 Normalized"]}
            variant="crimson"
          />
          <DbNode
            x={710}
            y={46}
            w={120}
            h={86}
            title="Indexes + DB"
            lines={["FAISS · BM25", "MySQL 8.0", "utf8mb4 (11 Tbl)"]}
          />

          {/* Ingestion Arrows */}
          <Edge d="M 166 89 L 192 89" markerId={arrowId} />
          <Edge d="M 340 89 L 366 89" markerId={arrowId} />
          <Edge d="M 508 89 L 534 89" markerId={arrowId} />
          <Edge d="M 684 89 L 710 89" markerId={arrowCrimsonId} crimson />

          {/* Bottom Online Query & Grounded Generation Pipeline */}
          <Zone
            x={16}
            y={174}
            w={828}
            h={196}
            label="ONLINE HYBRID RETRIEVAL, CROSS-ENCODER RERANKING & CITATION-GROUNDED GENERATION"
            accent="crimson"
          />
          <Node
            x={30}
            y={236}
            w={118}
            h={72}
            title="User Question"
            lines={["Lang Detection", "E5 Query Embed"]}
            variant="white"
          />

          {/* Parallel Dense & Lexical Retrieval */}
          <Node
            x={178}
            y={198}
            w={148}
            h={64}
            title="Dense Search (FAISS)"
            lines={["Cosine Inner Product", "Retrieve Top-20 Chunks"]}
            variant="crimson"
          />
          <Node
            x={178}
            y={284}
            w={148}
            h={64}
            title="Lexical Search (BM25)"
            lines={["Exact Terms & Names", "Retrieve Top-20 Chunks"]}
            variant="white"
          />

          <Node
            x={358}
            y={236}
            w={136}
            h={72}
            title="Reciprocal Rank"
            lines={["RRF Fusion (k = 60)", "Merged Top-20 Pool"]}
            variant="dark"
          />

          <Node
            x={522}
            y={236}
            w={146}
            h={72}
            title="BGE Reranker v2 M3"
            lines={["Joint Cross-Encoder", "Select Top-5 Evidence"]}
            variant="crimson"
          />

          <Node
            x={694}
            y={198}
            w={136}
            h={68}
            title="Qwen2.5-3B-Instruct"
            lines={["4-bit Quantized LLM", "Evidence-Only Prompt"]}
            variant="dark"
          />
          <Node
            x={694}
            y={284}
            w={136}
            h={68}
            title="Citation Validator"
            lines={["Verify Doc/Page/Chunk", "Grounded Answer + Src"]}
            variant="cream"
          />

          {/* Query Arrows */}
          <Edge d="M 148 260 L 178 232" markerId={arrowCrimsonId} crimson />
          <Edge d="M 148 286 L 178 314" markerId={arrowId} />
          <Edge d="M 326 232 L 358 260" markerId={arrowCrimsonId} crimson />
          <Edge d="M 326 314 L 358 286" markerId={arrowId} />
          <Edge d="M 494 272 L 522 272" markerId={arrowCrimsonId} crimson />
          <Edge d="M 668 260 L 694 234" markerId={arrowCrimsonId} crimson />
          <Edge d="M 762 266 L 762 284" markerId={arrowId} />
          <Edge d="M 770 132 L 770 156 L 252 156 L 252 198" markerId={arrowId} dashed label="Read Indexes" lx={512} ly={156} />
        </>
      )}
    </BlueprintFrame>
  );
}

export function CigaretteDiagram() {
  return (
    <BlueprintFrame
      viewBox="0 0 860 340"
      title="Cigarette Violation Detection Dual-YOLOv11 and ByteTrack Architecture"
    >
      {({ arrowId, arrowCrimsonId }) => (
        <>
          <Zone x={16} y={24} w={146} h={292} label="1. VIDEO INPUT" accent="gold" />
          <Node
            x={28}
            y={114}
            w={122}
            h={106}
            title="CCTV / Video Feed"
            lines={["OpenCV Capture", "input_video.mp4", "Frame-by-Frame", "Inference.py"]}
            variant="dark"
          />

          <Zone x={188} y={24} w={254} h={292} label="2. DUAL-MODEL YOLOv11 PIPELINE" accent="crimson" />
          <Node
            x={204}
            y={56}
            w={222}
            h={74}
            title="YOLOv11s Pretrained (yolo11s.pt)"
            lines={["COCO Weights · Class 0", "Person Bounding Boxes"]}
            variant="white"
          />
          <Node
            x={204}
            y={148}
            w={222}
            h={56}
            title="ByteTrack Multi-Object Tracker"
            lines={["Persistent Track IDs Across Frames"]}
            variant="cream"
          />
          <Node
            x={204}
            y={224}
            w={222}
            h={74}
            title="YOLOv11s Custom (best.pt)"
            lines={["Fine-Tuned Cigarette Dataset", "Cigarette Bounding Boxes [Class 1]"]}
            variant="crimson"
          />

          <Zone x={468} y={24} w={184} h={292} label="3. ASSOCIATION" accent="dark" />
          <Node
            x={482}
            y={104}
            w={156}
            h={126}
            title="Spatial Containment"
            lines={[
              "Area(Cig ∩ Person)",
              "÷ Area(Cigarette Box)",
              "Threshold >= 0.30",
              "Avoids Tiny-Box IoU",
              "Per-ID Association",
            ]}
            variant="dark"
          />

          <Zone x={678} y={24} w={166} h={292} label="4. ALERTS & OUTPUT" accent="crimson" />
          <Node
            x={690}
            y={64}
            w={142}
            h={86}
            title="YES -> SMOKER"
            lines={["Red Bounding Box", "Track ID Alert Flag", "Violation Logged"]}
            variant="crimson"
          />
          <Node
            x={690}
            y={192}
            w={142}
            h={86}
            title="NO -> SAFE PERSON"
            lines={["Green Bounding Box", "Normal Monitoring", "Annotated Stream"]}
            variant="white"
          />

          {/* Connectors */}
          <Edge d="M 150 148 L 204 94" markerId={arrowId} />
          <Edge d="M 150 186 L 204 260" markerId={arrowCrimsonId} crimson />
          <Edge d="M 315 130 L 315 148" markerId={arrowId} />
          <Edge d="M 426 176 L 482 152" markerId={arrowId} label="Person IDs" lx={454} ly={148} />
          <Edge d="M 426 260 L 482 192" markerId={arrowCrimsonId} crimson label="Cig Boxes" lx={454} ly={242} />
          <Edge d="M 638 144 L 690 108" markerId={arrowCrimsonId} crimson label=">=0.30" lx={664} ly={114} />
          <Edge d="M 638 192 L 690 232" markerId={arrowId} label="<0.30" lx={664} ly={224} />
        </>
      )}
    </BlueprintFrame>
  );
}

export function LeafDiseaseDiagram() {
  return (
    <BlueprintFrame
      viewBox="0 0 860 340"
      title="AI Leaf Disease Prediction System Training and Flask Inference Architecture"
    >
      {({ arrowId, arrowCrimsonId }) => (
        <>
          {/* Offline Training Track */}
          <Zone x={16} y={22} w={828} h={124} label="OFFLINE CNN MODEL TRAINING PIPELINE (train_model.py)" accent="gold" />
          <Node x={30} y={50} w={174} h={76} title="PlantVillage Dataset" lines={["Augmented Leaf Images", "Healthy + Disease Classes"]} variant="white" />
          <Node x={236} y={50} w={180} h={76} title="OpenCV / Keras Prep" lines={["Resize · Normalize [0,1]", "Rotation / Flip Augment"]} variant="cream" />
          <Node x={448} y={50} w={182} h={76} title="TensorFlow / Keras CNN" lines={["Conv2D + MaxPool Blocks", "Dense + Softmax Head"]} variant="crimson" />
          <DbNode x={664} y={46} w={164} h={84} title="Saved Artifacts" lines={["leaf_disease_model.h5", "class_names.txt"]} />

          <Edge d="M 204 88 L 236 88" markerId={arrowId} />
          <Edge d="M 416 88 L 448 88" markerId={arrowId} />
          <Edge d="M 630 88 L 664 88" markerId={arrowCrimsonId} crimson />

          {/* Online Serving Track */}
          <Zone x={16} y={172} w={828} h={146} label="ONLINE WEB INFERENCE ARCHITECTURE (Flask app.py + predict_model.py)" accent="crimson" />
          <Node x={30} y={208} w={156} h={84} title="Web Client UI" lines={["HTML · CSS · JS", "Leaf Image Upload", "templates/ & static/"]} variant="dark" />
          <Node x={218} y={208} w={162} h={84} title="Flask Server (app.py)" lines={["POST /predict Route", "File Validation", "Temp Image Handler"]} variant="white" />
          <Node x={412} y={208} w={188} h={84} title="Inference (predict_model.py)" lines={["OpenCV Resize & Scale", "Load .h5 CNN Weights", "Top Class + Confidence"]} variant="crimson" />
          <Node x={632} y={208} w={196} h={84} title="Knowledge & Result View" lines={["disease_info.py Lookup", "Cause · Symptoms · Cure", "Rendered Diagnosis Page"]} variant="cream" />

          <Edge d="M 186 250 L 218 250" markerId={arrowCrimsonId} crimson />
          <Edge d="M 380 250 L 412 250" markerId={arrowCrimsonId} crimson />
          <Edge d="M 600 250 L 632 250" markerId={arrowId} />
          <Edge d="M 746 130 L 746 154 L 506 154 L 506 208" markerId={arrowId} dashed label="Load .h5 + classes" lx={628} ly={154} />
        </>
      )}
    </BlueprintFrame>
  );
}

export function SmartHostelDiagram() {
  return (
    <BlueprintFrame
      viewBox="0 0 860 365"
      title="Smart Hostel Entry & Exit Face Recognition System Architecture"
    >
      {({ arrowId, arrowCrimsonId }) => (
        <>
          {/* Gate Recognition Flow */}
          <Zone x={16} y={22} w={576} h={196} label="REAL-TIME HOSTEL GATE RECOGNITION PIPELINE" accent="crimson" />
          <Node x={30} y={56} w={122} h={74} title="Gate Camera" lines={["utils/camera.py", "Live Video Frame"]} variant="dark" />
          <Node x={176} y={56} w={132} h={74} title="Face Detection" lines={["detect_face.py", "Haar Cascade XML"]} variant="white" />
          <Node x={332} y={56} w={132} h={74} title="Face Recognition" lines={["recognize_face.py", "128-D Encoding Match"]} variant="crimson" />
          <Node x={484} y={56} w={96} h={74} title="Match?" lines={["Known ID", "vs Unknown"]} variant="cream" />

          <Node x={30} y={148} w={252} h={54} title="Enrollment & Training Pipeline" lines={["encode_faces.py + train_model.py -> face_encodings.pkl"]} variant="white" />
          <Node x={306} y={148} w={274} h={54} title="Attendance Logic (attendance_logic.py)" lines={["Auto Toggle IN / OUT Status · Timestamp Guard"]} variant="dark" />

          {/* Persistence & Alerts */}
          <Zone x={616} y={22} w={228} h={320} label="STORAGE, ALERTS & DASHBOARD" accent="dark" />
          <Node x={632} y={54} w={196} h={64} title="Unknown Person Alert" lines={["utils/notification.py", "Instant Warden Security Flag"]} variant="crimson" />
          <DbNode x={632} y={136} w={196} h={92} title="MySQL + CSV Logs" lines={["database/hostel.sql", "students · entry_exit_logs", "logs/hostel_logs.csv"]} />
          <Node x={632} y={248} w={196} h={78} title="Streamlit Warden Portal" lines={["app.py + login.py Auth", "Student CRUD · IN/OUT View", "Reports & Unknown Logs"]} variant="cream" />

          {/* Bottom Config / Utility Bar */}
          <Zone x={16} y={242} w={576} h={100} label="CONFIGURATION, SECURITY & LOGGING LAYER" accent="gold" />
          <Node x={34} y={268} w={168} h={56} title="Config & Secrets" lines={["config.py · .env", "DB Credentials"]} variant="white" />
          <Node x={222} y={268} w={168} h={56} title="DB Connector" lines={["database/database.py", "Transactional Queries"]} variant="white" />
          <Node x={410} y={268} w={164} h={56} title="Audit & Helpers" lines={["utils/logger.py", "utils/helpers.py"]} variant="white" />

          {/* Connectors */}
          <Edge d="M 152 93 L 176 93" markerId={arrowId} />
          <Edge d="M 308 93 L 332 93" markerId={arrowCrimsonId} crimson />
          <Edge d="M 464 93 L 484 93" markerId={arrowCrimsonId} crimson />
          <Edge d="M 580 86 L 632 86" markerId={arrowCrimsonId} crimson label="Unknown" lx={606} ly={76} />
          <Edge d="M 532 130 L 532 148" markerId={arrowId} label="Known" lx={556} ly={140} />
          <Edge d="M 580 176 L 632 176" markerId={arrowId} />
          <Edge d="M 730 228 L 730 248" markerId={arrowId} />
          <Edge d="M 282 168 L 368 130" markerId={arrowId} dashed />
        </>
      )}
    </BlueprintFrame>
  );
}
