"use client";

export default function CaseDetails({ project }) {
  return (
    <section className="case-details">
      <div className="case-details-grid">
        {/* LEFT */}
        <div className="case-details-left">
          <h2 className="project-title">{project.title}</h2>
          <h4 className="project-subtitle">{project.category} Case Study</h4>

          <div className="project-image">
            <img src="/assets/detailsMobile.jpg" alt={project.title} />
          </div>
        </div>

        {/* RIGHT */}
        <div className="case-details-right">
          <h3 className="overview-title">Project Overview</h3>
          <p className="overview-text">{project.overview}</p>
        </div>
      </div>
    </section>
  );
}
