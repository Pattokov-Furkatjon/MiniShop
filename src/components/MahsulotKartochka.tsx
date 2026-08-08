import { Mahsulot } from "../types";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { Link } from "react-router-dom";
import { getTranslatedProduct } from "../utils/productTranslation";
import "./MahsulotKartochka.css";

export default function MahsulotKartochka({ mahsulot }: { mahsulot: Mahsulot }) {
  const { qoshish } = useCart();
  const { t, language } = useLanguage();
  const translatedProduct = getTranslatedProduct(mahsulot, language as "en" | "uz" | "ru");

  return (
    <Link to={`/mahsulot/${mahsulot.id}`} className="kartochka-link">
      <div className="kartochka">
        <div className="kartochka-rasm">{mahsulot.rasm}</div>
        <div className="kartochka-matn">
          <h3 className="kartochka-nomi">{translatedProduct.nomi}</h3>
          <p className="kartochka-kategoriya">{translatedProduct.kategoriya}</p>
          <div className="kartochka-footer">
            <span className="kartochka-narx">{mahsulot.narx.toLocaleString()} UZS</span>
            <button
              className="btn-primary btn-sm"
              onClick={(e) => {
                e.preventDefault();
                qoshish(mahsulot);
              }}
            >
              {t("product.add")}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
