import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import OnSaleNowSection from "@/components/OnSaleNowSection";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <OnSaleNowSection />
      <HowItWorksSection />
      <Footer />
    </div>
  );
}