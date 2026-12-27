import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { categories, projects } from "../data/projects";
import type { Category, Project } from "../types/project";
import ProjectModal from "./ProjectModal";

export default function ProjectGrid() {
  const [active, setActive] = useState<"All" | Category>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const filtered = useMemo(() => active === "All" ? projects : projects.filter(p => p.category === active), [active]);
  return (
    <>
      <div className="filter-row" role="group" aria-label="Filter projects">
        {categories.map(category => <button key={category} className={active === category ? "filter active" : "filter"} onClick={() => setActive(category)}>{category}</button>)}
      </div>
      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.button layout key={project.id} className={`project-card ${i === 0 ? "project-card-featured" : ""}`} onClick={() => { setSelected(project); }} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .28 }}>
              <div className="project-photo">
                <img src={project.thumbnail} alt={project.title} loading="lazy" />
                <span className="project-status">{project.status}</span>
                <span className="project-open"><ArrowUpRight size={19} /></span>
              </div>
              <div className="project-info">
                <span className="eyebrow">{project.category}</span>
                <h3>{project.title}</h3>
                <span className="project-location"><MapPin size={14} />{project.location} <span>·</span> {project.year}</span>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
}