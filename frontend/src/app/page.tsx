import Navbar from "@/app/components/Navbar";
import SearchBar from "@/app/components/SearchBar";
import HeroSection from "@/app/components/HeroSection";
import CategoriesSection from "@/app/components/CategoriesSection";
import FloatingChatButton from "@/app/components/FloatingChatButton";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <SearchBar />
      <HeroSection />
      <CategoriesSection />
      <FloatingChatButton />
      <Footer />
    </div>
  );
}
