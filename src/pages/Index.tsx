import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Tips from "@/components/landing/Tips";
import Benefits from "@/components/landing/Benefits";
import Products from "@/components/landing/Products";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Tips />
        <Benefits />
        <Products />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;