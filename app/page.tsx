import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Capabilities } from "@/components/sections/Capabilities";
import { Showcase } from "@/components/sections/Showcase";
import { Products } from "@/components/sections/Products";
import { Matcher } from "@/components/sections/Matcher";
import { Craft } from "@/components/sections/Craft";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <Capabilities />
        <Showcase />
        <Products />
        <Matcher />
        <Craft />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
