"use client";
import { useState } from "react";
import Tabs from "../Tabs/Tabs";
import ProjectsGrid from "../ProjectsGrid/ProjectsGrid";
import CaseDetails from "../CaseDetails/CaseDetails";
import CaseGallery from "../CaseGallery/CaseGallery";
import ProjectInsights from "../ProjectInsights/ProjectInsights";
import Footer from "../Footer/Footer";
import CaseStudiesHero from "../CaseStudiesHero/CaseStudiesHero";
import ProjectNavigation from "../ProjectNavigation/ProjectNavigation";

export default function CaseStudiesContent({ projectsData }) {
  const [activeTab, setActiveTab] = useState("marketing");
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const projects = projectsData[activeTab] || [];
  const activeProject = projects.find((p) => p.id === activeProjectId) || null;

  const handleNextProject = () => {
    const currentIndex = projects.findIndex((p) => p.id === activeProjectId);

    const nextIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;

    setActiveProjectId(projects[nextIndex].id);
    setActiveImageIndex(0);
  };


  const handleBackToProjects = () => {
    setActiveProjectId(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  return (
    <section className="case-content">
      <div className="mainContainer">
        <CaseStudiesHero />
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <ProjectsGrid
          projects={projects}
          activeProjectId={activeProjectId}
          onSelect={(id) => {
            setActiveProjectId(id);
            setActiveImageIndex(0);
          }}
        />

        {activeProject && (
          <>
            <CaseDetails project={activeProject} />
            {activeProject?.caseStudy && (
              <ProjectInsights project={activeProject} />
            )}
            <CaseGallery
              images={activeProject.gallery}
              activeIndex={activeImageIndex}
              setActiveIndex={setActiveImageIndex}
            />
            {activeProject && (
              <ProjectNavigation
                projects={projects}
                activeProjectId={activeProjectId}
                onNextProject={handleNextProject}
                onBackToProjects={handleBackToProjects}
              />
            )}

            <Footer />
          </>
        )}
      </div>
    </section>
  );
}
