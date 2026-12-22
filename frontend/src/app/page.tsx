import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Main Navigation Bar */}
      <Navbar />

      {/* Main Page Content */}
      <main className="pt-[84px] overflow-x-clip">

        {/* Hero Section */}
        <Hero />

        {/* How It Works Section */}
        <HowItWorks />

        {/* About Section */}
        <About />

        {/* Services Section */}
        <Services />

      </main>

      {/* Footer — outside <main>, since it's not page content */}
      <Footer />
    </>
  );
}