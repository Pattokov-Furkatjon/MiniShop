import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Mahsulot, SavatchaItem } from "../types";

interface CartContextType {
  savatcha: SavatchaItem[];
  qoshish: (mahsulot: Mahsulot) => void;
  ochirish: (id: number) => void;
  miqdorniO: (id: number, miqdor: number) => void;
  savatchaQo: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [savatcha, setSavatcha] = useState<SavatchaItem[]>(() => {
    // localStorage'dan savatcha yuklash
    const saved = localStorage.getItem("savatcha");
    return saved ? JSON.parse(saved) : [];
  });

  // Har safar savatcha o'zgarganda localStorage'ga saqlash
  useEffect(() => {
    localStorage.setItem("savatcha", JSON.stringify(savatcha));
  }, [savatcha]);

  const qoshish = (mahsulot: Mahsulot) => {
    setSavatcha((prevSavatcha) => {
      const mavjud = prevSavatcha.find((item) => item.id === mahsulot.id);
      if (mavjud) {
        return prevSavatcha.map((item) =>
          item.id === mahsulot.id ? { ...item, miqdor: item.miqdor + 1 } : item
        );
      }
      return [...prevSavatcha, { ...mahsulot, miqdor: 1 }];
    });
  };

  const ochirish = (id: number) => {
    setSavatcha((prevSavatcha) => prevSavatcha.filter((item) => item.id !== id));
  };

  const miqdorniO = (id: number, miqdor: number) => {
    if (miqdor <= 0) {
      ochirish(id);
      return;
    }
    setSavatcha((prevSavatcha) =>
      prevSavatcha.map((item) =>
        item.id === id ? { ...item, miqdor } : item
      )
    );
  };

  const savatchaQo = () => {
    setSavatcha([]);
  };

  return (
    <CartContext.Provider
      value={{ savatcha, qoshish, ochirish, miqdorniO, savatchaQo }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart CartProvider ichida ishlatilishi kerak");
  return context;
}
