import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X, MapPin, CalendarDays } from "lucide-react";
import type { Project } from "../types/project";

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  return (
    <AnimatePresence>
      {project && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => e.target === e.currentTarget && onClose()}>
          <motion.div className="project-modal" initial={{ y: 28, opacity: 0, scale: .98 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 20, opacity: 0 }}>
            <button className="modal-close" onClick={onClose} aria-label="Close project"><X /></button>
            <div className="modal-image-wrap">
              <img src={project.gallery[index]} alt={project.title} />
              {project.gallery.length > 1 && <>
                <button className="gallery-arrow left" onClick={() => setIndex((index - 1 + project.gallery.length) % project.gallery.length)} aria-label="Previous image"><ArrowLeft /></button>
                <button className="gallery-arrow right" onClick={() => setIndex((index + 1) % project.gallery.length)} aria-label="Next image"><ArrowRight /></button>
              </>}
            </div>
            <div className="modal-content">
              <span className="eyebrow">{project.category}</span>
              <h2>{project.title}</h2>
              <div className="project-meta"><span><MapPin size={15} />{project.location}</span><span><CalendarDays size={15} />{project.year}</span></div>
              <p>{project.summary}</p>
              <h3>Scope of work</h3>
              <ul className="scope-list">{project.scope.map(item => <li key={item}>{item}</li>)}</ul>
              <a className="button button-primary" href={`#contact`} onClick={onClose}>Discuss a similar project <span>↗</span></a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}