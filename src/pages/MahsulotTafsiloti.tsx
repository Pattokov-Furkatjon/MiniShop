import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { mahsulotlarRoyxati } from "../data";
import { getTranslatedProduct } from "../utils/productTranslation";
import "./MahsulotTafsiloti.css";

export default function MahsulotTafsiloti() {
  const { id } = useParams();
  const { qoshish } = useCart();
  const { t, language } = useLanguage();

  const mahsulot = mahsulotlarRoyxati.find((m) => m.id === parseInt(id || "0"));
  const translatedMahsulot = mahsulot
    ? getTranslatedProduct(mahsulot, language as "en" | "uz" | "ru")
    : null;

  if (!mahsulot || !translatedMahsulot) {
    return (
      <div className="tafsiloti-page">
        <div className="container">
          <div className="topilmadi">
            <p>{t("product.notFound")}</p>
            <Link to="/" className="btn btn-primary">
              {t("product.back")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const oxshash = mahsulotlarRoyxati.filter(
    (m) => m.kategoriya === mahsulot.kategoriya && m.id !== mahsulot.id
  );

  return (
    <div className="tafsiloti-page">
      <div className="container">
        {/* Mahsulot Asosiy */}
        <div className="tafsiloti-layout">
          <div className="tafsiloti-rasm-box">
            <div className="tafsiloti-rasm">{mahsulot.rasm}</div>
          </div>

          <div className="tafsiloti-matn">
            <h1>{translatedMahsulot.nomi}</h1>
            <p className="kategoriya-badge">📁 {translatedMahsulot.kategoriya}</p>

            <div className="tafsiloti-narx-box">
              <span className="tafsiloti-narx">
                {mahsulot.narx.toLocaleString()} UZS
              </span>
            </div>

            {translatedMahsulot.tavsif && (
              <div className="tavsif-box">
                <h3>{t("product.description")}</h3>
                <p>{translatedMahsulot.tavsif}</p>
              </div>
            )}

            <div className="tafsiloti-tugmalar">
              <button
                className="btn btn-success btn-lg"
                onClick={() => qoshish(mahsulot)}
              >
                {t("product.addToCart")}
              </button>
              <Link to="/" className="btn btn-secondary btn-lg">
                {t("product.back")}
              </Link>
            </div>
          </div>
        </div>

        {/* O'xshash Mahsulotlar */}
        {oxshash.length > 0 && (
          <div className="oxshash-section">
            <h2>{t("product.similarProducts")}</h2>
            <div className="oxshash-grid">
              {oxshash.slice(0, 4).map((m) => {
                const translated = getTranslatedProduct(m, language as "en" | "uz" | "ru");
                return (
                  <Link key={m.id} to={`/mahsulot/${m.id}`} className="oxshash-kartochka">
                    <div className="oxshash-rasm">{m.rasm}</div>
                    <div className="oxshash-matn">
                      <h4>{translated.nomi}</h4>
                      <p className="oxshash-narx">{m.narx.toLocaleString()} UZS</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
