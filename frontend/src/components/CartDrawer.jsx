import React from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";
import { Button } from "./ui/button";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const CartDrawer = ({ open, onOpenChange }) => {
  const { items, updateQuantity, removeItem, total, clearCart } = useCart();

  const goToOrder = () => {
    onOpenChange(false);
    setTimeout(() => {
      const el = document.getElementById("order");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 text-2xl font-extrabold">
            <ShoppingCart className="w-5 h-5" />
            Vaša korpa
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <div className="w-20 h-20 rounded-full bg-stone-100 flex items-center justify-center mb-4">
              <ShoppingCart className="w-9 h-9 text-stone-400" />
            </div>
            <h3 className="font-bold text-lg mb-1">Korpa je prazna</h3>
            <p className="text-sm text-stone-500">Dodajte proizvode iz naše ponude</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 rounded-xl border border-stone-200 hover:border-orange-200 transition-colors"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover bg-stone-100"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm truncate">{item.name}</h4>
                    <p className="text-xs text-stone-500">
                      {item.price} din / {item.unit}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-semibold text-sm w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-stone-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <span className="font-bold text-orange-600 text-sm">
                      {item.price * item.quantity} din
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-stone-600">Ukupno</span>
                <span className="text-2xl font-extrabold">{total} RSD</span>
              </div>
              <Button
                onClick={goToOrder}
                className="w-full h-12 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-full"
              >
                Nastavi na narudžbinu
              </Button>
              <Button
                onClick={clearCart}
                variant="ghost"
                className="w-full text-stone-500 hover:text-red-500"
              >
                Isprazni korpu
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
