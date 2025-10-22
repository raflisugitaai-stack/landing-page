import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="relative bg-cover bg-center py-20 md:py-32" style={{ backgroundImage: "url('https://images.pexels.com/photos/327490/pexels-photo-327490.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }}>
      <div className="absolute inset-0 bg-gray-900/60"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center text-white">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Siap Mengambil Langkah Pertama?</h2>
          <p className="text-lg text-gray-200">
            Setiap tindakan kecil berarti. Mulailah perjalanan Anda menuju gaya hidup yang lebih berkelanjutan hari ini dan jadilah bagian dari perubahan positif untuk planet kita.
          </p>
          <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white">
            Ikut Gerakan Ini
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;