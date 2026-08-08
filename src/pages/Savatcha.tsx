import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { getTranslatedProduct } from "../utils/productTranslation";
import "./Savatcha.css";

export default function Savatcha() {
  const { savatcha, ochirish, miqdorniO } = useCart();
  const { t, language } = useLanguage();

  const jamiSumma = savatcha.reduce((sum, item) => sum + item.narx * item.miqdor, 0);

  if (savatcha.length === 0) {
    return (
      <div className="savatcha-page">
        <div className="container">
          <h1>{t("cart.title")}</h1>
          <div className="savatcha-bo">
            <p className="bo-matn">{t("cart.empty")}</p>
            <Link to="/" className="btn btn-primary">
              {t("cart.back")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="savatcha-page">
      <div className="container">
        <h1>{t("cart.title")}</h1>

        <div className="savatcha-layout">
          <div className="savatcha-ro">
            {savatcha.map((item) => {
              const translatedItem = getTranslatedProduct(item, language as "en" | "uz" | "ru");
              return (
                <div key={item.id} className="savatcha-qator">
                  <div className="qator-rasm">{item.rasm}</div>
                  <div className="qator-matn">
                    <h3 className="qator-nomi">{translatedItem.nomi}</h3>
                    <p className="qator-kategoriya">{translatedItem.kategoriya}</p>
                    <p className="qator-narx">
                      {item.narx.toLocaleString()} UZS
                    </p>
                  </div>
                  <div className="qator-miqdor">
                    <button
                      className="btn-qator"
                      onClick={() => miqdorniO(item.id, item.miqdor - 1)}
                      title={t("cart.quantity")}
                    >
                      ➖
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={item.miqdor}
                      onChange={(e) => miqdorniO(item.id, parseInt(e.target.value) || 1)}
                      className="miqdor-input"
                    />
                    <button
                      className="btn-qator"
                      onClick={() => miqdorniO(item.id, item.miqdor + 1)}
                      title={t("cart.quantity")}
                    >
                      ➕
                    </button>
                  </div>
                  <div className="qator-jami">
                    {(item.narx * item.miqdor).toLocaleString()} UZS
                  </div>
                  <button
                    className="btn-error btn-sm"
                    onClick={() => ochirish(item.id)}
                    title={t("cart.remove")}
                  >
                    {t("cart.remove")}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="savatcha-qorum">
            <div className="qorum-card">
              <h2>{t("cart.orderSummary")}</h2>
              <div className="qorum-qator">
                <span>{t("cart.items")}:</span>
                <strong>{savatcha.reduce((sum, item) => sum + item.miqdor, 0)}</strong>
              </div>
              <div className="qorum-qator">
                <span>{t("cart.totalPrice")}:</span>
                <strong className="jami-narx">
                  {jamiSumma.toLocaleString()} UZS
                </strong>
              </div>
              <Link to="/checkout" className="btn btn-success btn-lg">
                {t("cart.checkout")}
              </Link>
              <Link to="/" className="btn btn-secondary btn-lg">
                {t("cart.back")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
