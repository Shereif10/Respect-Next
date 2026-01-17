"use client";

import AboutHeader from "@/components/AboutHeader/AboutHeader";
import Footer from "@/components/Footer/Footer";
import OurCulture from "@/components/OurCulture/OurCulture";
import OurMission from "@/components/OurMission/OurMission";
import OurStory from "@/components/OurStory/OurStory";
import OurTeam from "@/components/OurTeam/OurTeam";
import OurVision from "@/components/OurVision/OurVision";

export default function AboutPage() {
  return (
    <div className="mainContainer">
      <AboutHeader/>
      <OurMission />
      <OurVision />
      <OurCulture />
      <OurTeam />
      <OurStory/>
      <Footer />
    </div>
  );
}
