import Navbar from "../components/Navbar";
import Hero3D from "../components/Hero3D";
import DownloadSection from "../components/DownloadSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero3D />   {/* 🔥 3D di sini */}
      <DownloadSection />
      <Footer />
    </>
  );
}