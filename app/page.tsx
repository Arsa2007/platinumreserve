import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import TheVision from "./sections/TheVision";
import SignatureProject from "./sections/SignatureProject";
import Lifestyle from "./sections/Lifestyle";
import Amenities from "./sections/Amenities";
import MasterPlan from "./sections/MasterPlan";
import Gallery from "./sections/Gallery";
import Location from "./sections/Location";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TheVision />
      <SignatureProject />
      <Lifestyle />
      <Amenities />
      <MasterPlan />
      {/* <Gallery /> */}
      <Location />
      <Contact />
      <Footer />
    </>
  );
}