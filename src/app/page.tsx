import { AnnouncementsSection } from "@/components/home/announcements-section";
import { DocumentsSection } from "@/components/home/documents-section";
import { HeroSection } from "@/components/home/hero-section";
import { ServicesSection } from "@/components/home/services-section";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <AnnouncementsSection />
      <ServicesSection />
      <DocumentsSection />
    </div>
  );
}
