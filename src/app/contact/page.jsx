import ContactFormSection from "@/components/ContactFormSection/ContactFormSection";
import ContactHero from "../../components/ContactHero/ContactHero";
import ContactExploreSection from "@/components/ContactExploreSection/ContactExploreSection";
import SocialMarquee from "@/components/SocialMarquee/SocialMarquee";

export default function ContactPage() {
  return (
    <>
      <div className="mainContainer">
        <ContactHero />
        <ContactFormSection />
        <ContactExploreSection />
        <SocialMarquee/>
      </div>
    </>
  );
}
