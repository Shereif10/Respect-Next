"use client";

export default function ProjectsGrid({ projects, activeProjectId, onSelect }) {
  return (
    <div className="case-grid">
      {projects.map((project) => (
        <div
          key={project.id}
          className={`case-card ${
            activeProjectId === project.id ? "open" : ""
          }`}
          onClick={() => onSelect(project.id)}
        >
          <div className="case-card-image">
            <img src={project.image} alt={project.title} />
          </div>

          <div className="case-card-footer">
            <div className="footer-left">
              <h4>{project.title}</h4>
              <p>Defining brand positioning in a competitive market.</p>
            </div>

            <div className="footer-right">
              <span>{project.category}</span>
              <small>{project.subCategory}</small>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
