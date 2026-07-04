import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import HowItWorks from "../components/HowItWorks";
import WhyChoose from "../components/WhyChoose";
import Reviews from "../components/Reviews";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />
      <Hero />
      <Services />
      <Gallery />
      <HowItWorks />
      <WhyChoose />
      <Reviews />
      <Contact />
<Footer />
    </main>
  );
}