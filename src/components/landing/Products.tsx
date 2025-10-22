import * as React from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import AddProductDialog from "./AddProductDialog";

const initialProductsData = [
  {
    name: "Tas Belanja Lipat",
    description: "Ganti kantong plastik sekali pakai dengan tas lipat yang praktis dan kuat.",
    image: "https://images.unsplash.com/photo-1593113646773-ae6345025d34?q=80&w=2070&auto=format=fit=crop",
  },
  {
    name: "Botol Minum Stainless",
    description: "Kurangi sampah botol plastik dengan botol minum yang bisa dipakai berulang kali.",
    image: "https://images.unsplash.com/photo-1611213256299-76f744377163?q=80&w=1964&auto=format=fit=crop",
  },
  {
    name: "Sikat Gigi Bambu",
    description: "Alternatif ramah lingkungan untuk sikat gigi plastik konvensional.",
    image: "https://images.unsplash.com/photo-1589365821289-c673b042a2a1?q=80&w=2070&auto=format=fit=crop",
  },
  {
    name: "Cangkir Kopi Reusable",
    description: "Nikmati kopi favoritmu tanpa sampah dengan cangkir kopi yang bisa digunakan kembali.",
    image: "https://images.unsplash.com/photo-1555553123-358b59511a17?q=80&w=1964&auto=format=fit=crop",
  },
  {
    name: "Sampo Batang",
    description: "Kurangi sampah plastik di kamar mandi dengan sampo padat yang ramah lingkungan.",
    image: "https://images.unsplash.com/photo-1629198725333-a594382a3516?q=80&w=2070&auto=format=fit=crop",
  },
  {
    name: "Komposter Mini",
    description: "Ubah sisa makanan menjadi pupuk bernutrisi untuk tanamanmu dengan komposter ini.",
    image: "https://images.unsplash.com/photo-1604201424525-51d4f631329f?q=80&w=1974&auto=format=fit=crop",
  },
];

const Products = () => {
  const [products, setProducts] = React.useState(initialProductsData);
  const [selectedProduct, setSelectedProduct] = React.useState<{name: string; image: string} | null>(null);

  const handleAddProduct = (newProduct: { name: string; description: string; image: string }) => {
    setProducts(prevProducts => [...prevProducts, newProduct]);
  };

  return (
    <>
      <section id="produk" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Produk Unggulan Kami</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Dukung gaya hidup minim sampah dengan produk-produk pilihan yang ramah lingkungan. Klik pada gambar untuk melihat lebih besar.</p>
          </div>

          <div className="flex justify-center mb-8">
            <AddProductDialog onAddProduct={handleAddProduct} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader className="p-0">
                  <div className="cursor-pointer overflow-hidden rounded-t-lg" onClick={() => setSelectedProduct(product)}>
                    <img src={product.image} alt={product.name} className="aspect-video object-cover w-full hover:scale-105 transition-transform duration-300" />
                  </div>
                </CardHeader>
                <CardContent className="flex-grow pt-6">
                  <CardTitle className="mb-2">{product.name}</CardTitle>
                  <p className="text-gray-600 text-sm">{product.description}</p>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    <ShoppingCart className="mr-2 h-4 w-4" /> Beli Sekarang
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {selectedProduct && (
        <Dialog open={!!selectedProduct} onOpenChange={(isOpen) => !isOpen && setSelectedProduct(null)}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>{selectedProduct.name}</DialogTitle>
            </DialogHeader>
            <div className="mt-4">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-auto rounded-lg" />
            </div>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default Products;