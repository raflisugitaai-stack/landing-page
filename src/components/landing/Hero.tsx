import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="bg-green-50/50">
      <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center px-4 md:px-6 py-20 md:py-32">
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-800">
            Hemat Energi, <span className="text-green-600">Selamatkan Bumi</span>
          </h1>
          <p className="text-lg text-gray-600">
            Bergabunglah dalam kampanye hidup minim sampah dan adopsi gaya hidup berkelanjutan untuk masa depan planet kita.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">Pelajari Lebih Lanjut</Button>
            <Button size="lg" variant="outline">Hubungi Kami</Button>
          </div>
        </div>
        <div className="flex justify-center">
          <img src="https://images.pexels.com/photos/41951/solar-system-solar-power-energy-solar-cells-41951.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Ilustrasi Ramah Lingkungan" className="w-full max-w-md rounded-lg shadow-md" />
        </div>
      </div>
    </section>
  );
};

export default Hero;