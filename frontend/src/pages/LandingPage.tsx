import { motion } from "framer-motion";
import { ArrowRight, BarChart3, FileText, ScanLine } from "lucide-react";
import { Link } from "react-router-dom";

export function LandingPage() {
  return (
    <section className="landing-grid">
      <div className="hero-copy">
        <span className="eyebrow">AI visual inspection platform</span>
        <h1>PipeVision AI</h1>
        <p>
          Upload sewer and pipeline CCTV images, detect structural defects, compare model performance,
          and generate visual inspection reports in seconds.
        </p>
        <div className="action-row">
          <Link className="primary-button" to="/inspect">
            Start Inspection <ArrowRight size={18} />
          </Link>
          <Link className="secondary-button" to="/models">
            View Model Benchmarks
          </Link>
        </div>
      </div>
      <motion.div className="pipe-scanner" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}>
        <div className="pipe-ring">
          <div className="scan-beam" />
          <span className="box one">Crack 91%</span>
          <span className="box two">Blockage 82%</span>
          <span className="box three">Root 76%</span>
        </div>
      </motion.div>
      <div className="workflow-strip">
        {[
          [ScanLine, "Upload", "CCTV image intake"],
          [BarChart3, "Detect", "Boxes, confidence, severity"],
          [FileText, "Report", "JSON export and history"]
        ].map(([Icon, title, text]) => {
          const Component = Icon as typeof ScanLine;
          return (
            <article key={String(title)}>
              <Component size={20} />
              <strong>{String(title)}</strong>
              <span>{String(text)}</span>
            </article>
          );
        })}
      </div>
    </section>
  );
}
