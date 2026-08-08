import { useState, useMemo } from "react";
import MahsulotKartochka from "../components/MahsulotKartochka";
import useDebounce from "../hooks/useDebounce";
import { useLanguage } from "../context/LanguageContext";
import { mahsulotlarRoyxati } from "../data";
import { Kategoriya } from "../types";
import "./BoshSahifa.css";

const KATEGORIYALAR: Kategoriya[] = [
  "Hammasi",
  "Kiyim",
  "Aksessuar",
  "Elektronika",
];

export default function BoshSahifa() {
  const { t } = useLanguage();
  const [qidiruv, setQidiruv] = useState("");
  const [tanlangan, setTanlangan] = useState<Kategoriya>("Hammasi");
  const [saralash, setSaralash] = useState<"arzonga" | "qimmatga" | "yangi">(
    "yangi"
  );

  // Debounce qidiruv
  const debouncedQidiruv = useDebounce(qidiruv, 300);

  // Filtrlash va saralash
  const filtrlangan = useMemo(() => {
    let natija = mahsulotlarRoyxati;

    // Kategoriya bo'yicha filter
    if (tanlangan !== "Hammasi") {
      natija = natija.filter((m) => m.kategoriya === tanlangan);
    }

    // Qidiruv bo'yicha filter
    if (debouncedQidiruv.trim()) {
      natija = natija.filter((m) =>
        m.nomi.toLowerCase().includes(debouncedQidiruv.toLowerCase())
      );
    }

    // Saralash
    if (saralash === "arzonga") {
      natija = [...natija].sort((a, b) => a.narx - b.narx);
    } else if (saralash === "qimmatga") {
      natija = [...natija].sort((a, b) => b.narx - a.narx);
    }

    return natija;
  }, [tanlangan, debouncedQidiruv, saralash]);

  return (
    <div className="bosh-sahifa">
      <div className="container">
        <h1 className="sahifa-sarlavha">{t("home.title")}</h1>

        {/* Qidiruv va Filtrlash */}
        <div className="filtrlash-paneli">
          <div className="qidiruv-box">
            <input
              type="text"
              placeholder={t("home.search")}
              value={qidiruv}
              onChange={(e) => setQidiruv(e.target.value)}
              className="qidiruv-input"
            />
          </div>

          <div className="filtrlash-group">
            <div className="kategoriya-filter">
              <button
                className={`filter-btn ${tanlangan === "Hammasi" ? "active" : ""}`}
                onClick={() => setTanlangan("Hammasi")}
              >
                {t("home.allCategories")}
              </button>
              <button
                className={`filter-btn ${tanlangan === "Kiyim" ? "active" : ""}`}
                onClick={() => setTanlangan("Kiyim")}
              >
                {t("home.clothing")}
              </button>
              <button
                className={`filter-btn ${tanlangan === "Aksessuar" ? "active" : ""}`}
                onClick={() => setTanlangan("Aksessuar")}
              >
                {t("home.accessories")}
              </button>
              <button
                className={`filter-btn ${tanlangan === "Elektronika" ? "active" : ""}`}
                onClick={() => setTanlangan("Elektronika")}
              >
                {t("home.electronics")}
              </button>
            </div>

            <select
              value={saralash}
              onChange={(e) =>
                setSaralash(e.target.value as "arzonga" | "qimmatga" | "yangi")
              }
              className="saralash-select"
            >
              <option value="yangi">{t("home.newest")}</option>
              <option value="arzonga">{t("home.lowToHigh")}</option>
              <option value="qimmatga">{t("home.highToLow")}</option>
            </select>
          </div>
        </div>

        {/* Mahsulotlar */}
        {filtrlangan.length > 0 ? (
          <div className="grid grid-cols-4">
            {filtrlangan.map((mahsulot) => (
              <MahsulotKartochka key={mahsulot.id} mahsulot={mahsulot} />
            ))}
          </div>
        ) : (
          <div className="natija-yo">
            <p>{t("home.noResults")}</p>
          </div>
        )}
      </div>
    </div>
  );
}
