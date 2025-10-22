import { Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 md:px-6 py-8 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-green-500" />
          <span className="font-bold text-lg">EcoLife</span>
        </div>
        <p className="text-sm text-gray-400 mt-4 md:mt-0">
          © {new Date().getFullYear()} EcoLife. Semua Hak Cipta Dilindungi.
        </p>
      </div>
    </footer>
  );
};

export default Footer;