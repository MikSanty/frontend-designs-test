import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustedBy from "@/components/TrustedBy";
import About from "@/components/About";
import Collection from "@/components/Collection";
import Heritage from "@/components/Heritage";
import Experience from "@/components/Experience";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ScrollAnimations from "@/components/ScrollAnimations";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <TrustedBy />
      <About />
      <Collection />
      <Heritage />
      <Experience />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
      <ScrollAnimations />
    </>
  );
}
