import CaseStudiesContent from "@/components/CaseStudiesContent/CaseStudiesContent";
import { PROJECTS } from "../../data/projects.jsx"; // أو المسار اللي عندك

export default function CaseStudiesPage() {
  return <CaseStudiesContent projectsData={PROJECTS} />;
}
