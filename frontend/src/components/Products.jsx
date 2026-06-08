import React, { useEffect, useState } from "react";
import { Plus, Check } from "lucide-react";
import { products as mockProducts } from "../mock";
import { productsApi } from "../lib/api";
import { useCart } from "../context/CartContext";
import { useToast } from "../hooks/use-toast";

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, 1);
    setAdded(true);
    toast({
      title: "Dodato u korpu",
      description: `${product.name} — ${product.price} din / ${product.unit}`,
    });
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-stone-100 hover:border-orange-200 hover:shadow-xl transition-all duration-300">
      <div className="aspect-square bg-gradient-to-br from-stone-50 to-stone-100 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <h3 className="font-extrabold text-lg text-stone-900 mb-1">{product.name}</h3>
        <p className="text-sm text-stone-500 mb-5 leading-relaxed min-h-[40px]">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-black text-orange-600">{product.price}</span>
            <span className="text-xs text-stone-500 ml-1">din / {product.unit}</span>
          </div>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition-all ${
              added
                ? "bg-green-600 text-white"
                : "bg-stone-900 hover:bg-orange-600 text-white"
            }`}
          >
            {added ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {added ? "Dodato" : "Dodaj"}
          </button>
        </div>
      </div>
    </div>
  );
};

const Products = () => {
  const [products, setProducts] = useState(mockProducts);

  useEffect(() => {
    productsApi
      .list()
      .then((data) => {
        if (data && data.length > 0) setProducts(data);
      })
      .catch(() => {
        // fallback to mock on error
      });
  }, []);

  return (
    <section id="products" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600 mb-4">
            Sveže sa gazdinstva
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-stone-900">
            Naši Proizvodi
          </h2>
          <p className="text-stone-600 text-lg max-w-xl mx-auto">
            Pažljivo birano domaće povrće, ubrano jutros i spremno za vašu trpezu
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
