import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Lightbulb, Zap, Wind } from "lucide-react";

const tipsData = [
  {
    icon: <Lightbulb className="h-8 w-8 text-green-600" />,
    title: "Ganti ke Lampu LED",
    description: "Lampu LED mengonsumsi energi hingga 80% lebih sedikit dan bertahan lebih lama dari lampu biasa.",
  },
  {
    icon: <Zap className="h-8 w-8 text-green-600" />,
    title: "Cabut Peralatan Elektronik",
    description: "Peralatan yang tetap tercolok saat tidak digunakan (standby power) tetap memakan listrik.",
  },
  {
    icon: <Wind className="h-8 w-8 text-green-600" />,
    title: "Optimalkan Ventilasi",
    description: "Buka jendela di pagi hari untuk sirkulasi udara alami dan kurangi penggunaan AC.",
  },
];

const Tips = () => {
  return (
    <section id="tips" className="py-20 md:py-28 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Tips Cerdas Hemat Listrik</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Langkah-langkah kecil yang bisa Anda lakukan di rumah untuk dampak yang besar bagi lingkungan.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tipsData.map((tip, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center gap-4">
                {tip.icon}
                <CardTitle>{tip.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{tip.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tips;