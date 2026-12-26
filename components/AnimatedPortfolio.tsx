
import PartnershipsSection from "./PartnershipsSection";
import CertificateSlider from "./CertificateSlider";
import ProjectsGallery from "./ProjectsGallery";
import WhyChooseAPX from "./WhyChooseAPX";
import ContactSection from "./ContactSection";
import FAQSection from "./FAQSection";
import TestimonialsSection from "./TestimonialsSection";
import BusinessLaunch from "./BusinessLaunch";

export default function AnimatedPortfolio() {
  return (
    <div>
      <ProjectsGallery />

      <BusinessLaunch />

      <div id="about">
        <WhyChooseAPX />
      </div>

      <TestimonialsSection />
      <PartnershipsSection />
      <CertificateSlider />
      <ContactSection />
      <FAQSection />
    </div>
  );
}
