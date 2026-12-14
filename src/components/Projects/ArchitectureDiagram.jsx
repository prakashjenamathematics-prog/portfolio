import { useEffect, useState } from "react";
import { FaExpandAlt, FaSearchPlus, FaCompressAlt } from "react-icons/fa";
import { HiX } from "react-icons/hi";
import {
  CloudOpsDiagram,
  ThermalXDiagram,
  PresiLinkDiagram,
  BloodBankDiagram,
} from "./diagrams/CloudAndWebDiagrams";
import {
  KrushiDiagram,
  IndicRagDiagram,
  CigaretteDiagram,
  LeafDiseaseDiagram,
  SmartHostelDiagram,
} from "./diagrams/AiAndVisionDiagrams";

const diagramRegistry = {
  cloudops: {
    Component: CloudOpsDiagram,
    caption:
      "Multi-AZ AWS VPC (10.0.0.0/16) with ALB, Auto Scaling Ubuntu/Nginx/Flask tier, isolated RDS MySQL 8.0, NAT Gateway, S3 artifacts, and keyless SSM.",
  },
  thermalx: {
    Component: ThermalXDiagram,
    caption:
      "NASA FIRMS / Satellite / OSM ingestion → Python coordinate & schema preprocessing → persistent anomaly detection & priority → MongoDB/MySQL REST API → React Leaflet GIS.",
  },
  presilink: {
    Component: PresiLinkDiagram,
    caption:
      "React 18 Web SPA + dual Flutter Android apps → Vercel proxy rewrites → Main Express API (:5000) & Standalone Admin API (:5500) → MongoDB Atlas (13 collections, 7-day TTL).",
  },
  krushi: {
    Component: KrushiDiagram,
    caption:
      "Vercel React 19 Odia/English UI + SATHI drawer → Render Flask Docker API (JWT/RBAC, 2dsphere GIS, Open-Meteo/SoilGrids, slim XGBoost yield, NumPy DQN RL, ONNX Dual-CNN + Grad-CAM) → MongoDB Atlas (18 collections) & Survey of India GIS.",
  },
  indicrag: {
    Component: IndicRagDiagram,
    caption:
      "Dual-pipeline multilingual RAG (EN/OR/HI/KN): offline 500-token chunking & E5-base indexing + online FAISS + BM25 RRF fusion, BGE Reranker v2 M3, 4-bit Qwen2.5-3B, and citation validator.",
  },
  cigarette: {
    Component: CigaretteDiagram,
    caption:
      "Dual-model YOLOv11s surveillance pipeline combining COCO person detection + ByteTrack IDs with custom cigarette detection (best.pt) and >=0.30 spatial containment association.",
  },
  leaf: {
    Component: LeafDiseaseDiagram,
    caption:
      "Offline PlantVillage CNN training (train_model.py → leaf_disease_model.h5) paired with Flask web serving (app.py, predict_model.py, disease_info.py) for real-time leaf diagnosis.",
  },
  hostel: {
    Component: SmartHostelDiagram,
    caption:
      "Gate camera (camera.py) → Haar Cascade face detection & 128-D face recognition → automatic IN/OUT toggle (MySQL hostel.sql + CSV) or unknown alert, managed via Streamlit warden portal.",
  },
  bloodbank: {
    Component: BloodBankDiagram,
    caption:
      "3-tier Java EE MVC web architecture running on Apache Tomcat: Bootstrap UI → JSP/JSTL views & Java Servlets (Auth, Donor CRUD, Stock, Requests) → JDBC → MySQL.",
  },
};

export default function ArchitectureDiagram({ type, title }) {
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const entry = diagramRegistry[type];

  useEffect(() => {
    if (!expanded) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setExpanded(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [expanded]);

  if (!entry) return null;
  const { Component, caption } = entry;

  return (
    <>
      <div className="mt-4 w-full max-w-full rounded-md border border-[#d4cab7] bg-[#f3ede0] overflow-hidden">
        {/* Blueprint Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dfd6c5] bg-[#1a1614] px-3 py-2 text-[#fbf8f1]">
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#d49b42]">
            System Architecture
          </span>
          <button
            type="button"
            onClick={() => {
              setZoomed(false);
              setExpanded(true);
            }}
            className="inline-flex min-h-[30px] items-center gap-1.5 rounded-sm border border-[#3d3530] bg-[#2a2420] px-2.5 py-1 text-[11px] font-semibold text-[#fbf8f1] transition-colors hover:border-[#d49b42] hover:text-[#d49b42]"
          >
            <FaExpandAlt className="text-[9px]" />
            Fullscreen
          </button>
        </div>

        {/* Fluid Inline Blueprint — scales smoothly to 100% width with ZERO horizontal blowout */}
        <div
          onClick={() => {
            setZoomed(false);
            setExpanded(true);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setZoomed(false);
              setExpanded(true);
            }
          }}
          aria-label={`Inspect ${title} architecture fullscreen`}
          className="cursor-zoom-in w-full overflow-hidden p-2 bg-[#fbf8f1]"
        >
          <Component />
        </div>

        {/* Caption */}
        <p className="border-t border-[#dfd6c5] bg-[#f3ede0] px-3 py-2 prose-justify text-[11px] sm:text-[11.5px] leading-5 text-[#4a423b]">
          {caption}
        </p>
      </div>

      {/* Fullscreen Responsive Lightbox Modal with Fit / Zoom toggle */}
      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1614]/80 backdrop-blur-[2px] p-2 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — Fullscreen Architecture Diagram`}
          onClick={() => setExpanded(false)}
        >
          <div
            className="relative flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-lg border-2 border-[#d49b42] bg-[#fbf8f1] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-[#2e2723] bg-[#1a1614] px-4 sm:px-5 py-3 text-[#fbf8f1]">
              <div className="min-w-0">
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#d49b42]">
                  System Architecture Blueprint
                </p>
                <h4 className="truncate text-sm sm:text-base font-bold text-[#fbf8f1]">
                  {title}
                </h4>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#3d3530] bg-[#2a2420] px-3 py-1.5 text-xs font-semibold text-[#fbf8f1] hover:border-[#d49b42] hover:text-[#d49b42]"
                >
                  {zoomed ? (
                    <>
                      <FaCompressAlt className="text-[10px]" />
                      Fit
                    </>
                  ) : (
                    <>
                      <FaSearchPlus className="text-[10px]" />
                      Zoom
                    </>
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Close architecture view"
                  onClick={() => setExpanded(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#3d3530] bg-[#2a2420] text-xl text-[#fbf8f1] hover:border-[#d49b42] hover:text-[#d49b42]"
                >
                  <HiX />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto p-3 sm:p-6 bg-[#fbf8f1]">
              <div
                className={
                  zoomed
                    ? "w-[960px] sm:w-[1180px] mx-auto"
                    : "w-full max-w-5xl mx-auto"
                }
              >
                <Component />
              </div>
            </div>

            <div className="border-t border-[#dfd6c5] bg-[#f3ede0] px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="prose-justify text-xs leading-5 text-[#4a423b]">
                {caption}
              </p>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="self-end sm:self-auto shrink-0 min-h-[38px] rounded-md bg-[#8c1d18] px-4 py-1.5 text-xs font-semibold text-[#fbf8f1] hover:bg-[#701612]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
