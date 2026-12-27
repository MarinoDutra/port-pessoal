import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BusinessSection from "@/components/BusinessSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationCertificatesSection from "@/components/EducationCertificatesSection";
import HobbiesSection from "@/components/HobbiesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/motion/MotionProvider";
import BackToTop from "@/components/motion/BackToTop";

export default function Home() {
  return (
    <MotionProvider>
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <BusinessSection />
        <SkillsSection />
        <EducationCertificatesSection />
        <HobbiesSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTop />
    </MotionProvider>
  );
}
