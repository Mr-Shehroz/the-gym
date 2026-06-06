import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WhyPartnerSection from "@/components/WhyPartnerSection";
import TakeBackSection from "@/components/TakeBackSection";
import FranchiseSection from "@/components/FranchiseSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black">
      <Navbar />
      {/* pt-16 offsets the fixed navbar height */}
      <div className="pt-16">
        <HeroSection />
        <AboutSection />
        <WhyPartnerSection />
        <TakeBackSection />
        <FranchiseSection />
        <Footer />
      </div>
    </main>
  );
}
