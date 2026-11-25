import PartnershipsSection from "./PartnershipsSection";
import CertificateSlider from "./CertificateSlider";
import ProjectsGallery from "./ProjectsGallery";
import WhyChooseAPX from "./WhyChooseAPX";
import ContactSection from "./ContactSection";
import FAQSection from "./FAQSection";

export default function AnimatedPortfolio() {
  return (
    <div>
      <ProjectsGallery />
      <div id="about"><WhyChooseAPX /></div>
      <PartnershipsSection />
      <CertificateSlider />
      <ContactSection />
      <FAQSection />
    </div>
  );
}