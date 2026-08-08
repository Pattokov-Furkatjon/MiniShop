// Mahsulot interfeysi
export interface Mahsulot {
  id: number;
  nomi: string;
  narx: number;
  rasm: string;
  kategoriya: string;
  tavsif?: string;
}

// Savatchadagi mahsulot
export interface SavatchaItem extends Mahsulot {
  miqdor: number;
}

// Kategoriya turi
export type Kategoriya = "Hammasi" | "Kiyim" | "Aksessuar" | "Elektronika";
