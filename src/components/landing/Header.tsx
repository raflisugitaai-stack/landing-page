import { Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-50 w-full border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <a href="#" className="flex items-center gap-2">
          <Leaf className="h-6 w-6 text-green-600" />
          <span className="font-bold text-lg text-gray-800">EcoLife</span>
        </a>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#tips" className="text-gray-600 hover:text-green-600 transition-colors">Tips Hemat</a>
          <a href="#manfaat" className="text-gray-600 hover:text-green-600 transition-colors">Manfaat</a>
          <a href="#produk" className="text-gray-600 hover:text-green-600 transition-colors">Produk</a>
        </nav>
        <Button className="bg-green-600 hover:bg-green-700">Mulai Sekarang</Button>
      </div>
    </header>
  );
};

export default Header;