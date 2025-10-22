import { CheckCircle } from "lucide-react";

const benefitsData = [
  "Mengurangi jejak karbon dan emisi gas rumah kaca.",
  "Sumber energi yang tidak akan habis dan berkelanjutan.",
  "Meningkatkan kualitas udara dan kesehatan publik.",
  "Menciptakan lapangan kerja di sektor energi hijau.",
];

const Benefits = () => {
  return (
    <section id="manfaat" className="py-20 md:py-28 bg-blue-50/50">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center px-4 md:px-6">
        <div className="grid grid-cols-2 gap-4 items-center">
          <img 
            src="https://images.pexels.com/photos/73910/wind-power-wind-turbines-wind-farm-73910.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
            alt="Energi Terbarukan - Kincir Angin" 
            className="w-full rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300" 
          />
          <img 
            src="https://images.pexels.com/photos/159397/solar-panel-array-power-sun-electricity-159397.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
            alt="Energi Terbarukan - Panel Surya" 
            className="w-full rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300" 
          />
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Manfaat Energi Terbarukan</h2>
          <p className="text-gray-600">
            Beralih ke energi terbarukan bukan hanya pilihan cerdas untuk lingkungan, tetapi juga untuk ekonomi dan masa depan kita bersama.
          </p>
          <ul className="space-y-4">
            {benefitsData.map((benefit, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                <span className="text-gray-700">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Benefits;