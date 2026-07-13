
// import Navbar from "@/components/layout/Navbar";
// import Hero from "@/components/home/hero";
// import feature from "@/components/home/feature";
// export default function Home() {
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <Feature/>
//     </>
//   );
// }


import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/hero";
import Amenities from "@/components/home/amenities";
import Gallery from "@/components/home/gallery";
import Pricing from "@/components/home/Pricing";
import Contact from "@/components/home/contact";
import Location from "@/components/home/location";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Amenities />
      <Gallery />
      <Pricing />
      <Contact />
      <Location />
      <Footer />
    </>
  );
}
