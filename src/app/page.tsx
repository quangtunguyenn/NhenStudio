import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Nav } from "@/components/Nav";
import { FloatingContact } from "@/components/FloatingContact";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Concepts } from "@/components/sections/Concepts";
import { Process } from "@/components/sections/Process";
import { Offer } from "@/components/sections/Offer";
import { Pricing } from "@/components/sections/Pricing";
import { Reviews } from "@/components/sections/Reviews";
import { Backstage } from "@/components/sections/Backstage";
import { Booking } from "@/components/sections/Booking";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <Nav />
      <FloatingContact />
      <main>
        <Hero />
        <About />
        <Concepts />
        <Process />
        <Offer />
        <Pricing />
        <Reviews />
        <Backstage />
        <Booking />
      </main>
      <Footer />
    </>
  );
}