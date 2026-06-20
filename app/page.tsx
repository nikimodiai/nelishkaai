import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { WhatWeDo } from "@/components/WhatWeDo";
import { Products } from "@/components/Products";
import { Approach } from "@/components/Approach";
import { About } from "@/components/About";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <WhatWeDo />
        <Products />
        <Approach />
        <About />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
