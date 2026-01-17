export default function ProjectNavigation({
  projects,
  activeProjectId,
  onNextProject,
  onBackToProjects,
}) {
  return (
    <div className="project-navigation">
      <button className="nav-btn back" onClick={onBackToProjects}>
        <i className="fa-solid fa-arrow-rotate-left"></i> Back To Projects
      </button>

      <button className="nav-btn next" onClick={onNextProject}>
        Next Project
        <i className="fa-solid fa-caret-right"></i>
      </button>
    </div>
  );
}
