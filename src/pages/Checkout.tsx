import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { Link, useNavigate } from "react-router-dom";
import { getTranslatedProduct } from "../utils/productTranslation";
import "./Checkout.css";

export default function Checkout() {
  const { savatcha, savatchaQo } = useCart();
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    ism: "",
    telefon: "",
    manzil: "",
  });

  const [xatolar, setXatolar] = useState<{ [key: string]: string }>({});

  const jamiSumma = savatcha.reduce((sum, item) => sum + item.narx * item.miqdor, 0);

  const validatsiya = () => {
    const yanaXatolar: { [key: string]: string } = {};

    if (!formData.ism.trim()) {
      yanaXatolar.ism = t("checkout.errors.name");
    }

    if (!formData.telefon.trim()) {
      yanaXatolar.telefon = t("checkout.errors.phone");
    } else if (!/^\+?[0-9]{9,}$/.test(formData.telefon.replace(/[\s-]/g, ""))) {
      yanaXatolar.telefon = t("checkout.errors.phone");
    }

    if (!formData.manzil.trim()) {
      yanaXatolar.manzil = t("checkout.errors.address");
    }

    return yanaXatolar;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const yanaXatolar = validatsiya();
    if (Object.keys(yanaXatolar).length > 0) {
      setXatolar(yanaXatolar);
      return;
    }

    alert(
      `✓ Order Confirmed!\n\nName: ${formData.ism}\nPhone: ${formData.telefon}\nAddress: ${formData.manzil}\n\nTotal: ${jamiSumma.toLocaleString()} UZS`
    );

    savatchaQo();
    navigate("/");
  };

  if (savatcha.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="savatcha-bo">
            <p>{t("cart.empty")}</p>
            <Link to="/" className="btn btn-primary">
              {t("checkout.back")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>{t("checkout.title")}</h1>

        <div className="checkout-layout">
          <form className="checkout-forma" onSubmit={handleSubmit}>
            <div className="forma-qism">
              <h2>{t("checkout.personalInfo")}</h2>

              <div className="forma-guruh">
                <label htmlFor="ism">{t("checkout.fullName")} *</label>
                <input
                  type="text"
                  id="ism"
                  placeholder="John Doe"
                  value={formData.ism}
                  onChange={(e) =>
                    setFormData({ ...formData, ism: e.target.value })
                  }
                  className={xatolar.ism ? "input-error" : ""}
                />
                {xatolar.ism && <span className="xato-matn">{xatolar.ism}</span>}
              </div>

              <div className="forma-guruh">
                <label htmlFor="telefon">{t("checkout.phone")} *</label>
                <input
                  type="tel"
                  id="telefon"
                  placeholder="+998 99 999 99 99"
                  value={formData.telefon}
                  onChange={(e) =>
                    setFormData({ ...formData, telefon: e.target.value })
                  }
                  className={xatolar.telefon ? "input-error" : ""}
                />
                {xatolar.telefon && (
                  <span className="xato-matn">{xatolar.telefon}</span>
                )}
              </div>

              <div className="forma-guruh">
                <label htmlFor="manzil">{t("checkout.address")} *</label>
                <textarea
                  id="manzil"
                  placeholder="Street, City, Country"
                  value={formData.manzil}
                  onChange={(e) =>
                    setFormData({ ...formData, manzil: e.target.value })
                  }
                  rows={4}
                  className={xatolar.manzil ? "input-error" : ""}
                />
                {xatolar.manzil && (
                  <span className="xato-matn">{xatolar.manzil}</span>
                )}
              </div>
            </div>

            <div className="forma-tugmalar">
              <button type="submit" className="btn btn-success btn-lg">
                {t("checkout.submit")}
              </button>
              <Link to="/savatcha" className="btn btn-secondary btn-lg">
                {t("checkout.back")}
              </Link>
            </div>
          </form>

          <div className="checkout-qorum">
            <div className="qorum-card">
              <h2>{t("checkout.orderSummary")}</h2>

              <div className="qorum-mahsulotlar">
                {savatcha.map((item) => {
                  const translatedItem = getTranslatedProduct(item, language as "en" | "uz" | "ru");
                  return (
                    <div key={item.id} className="qorum-qatori">
                      <span>
                        {translatedItem.nomi} x {item.miqdor}
                      </span>
                      <span className="qorum-narx">
                        {(item.narx * item.miqdor).toLocaleString()} UZS
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="qorum-jami">
                <span>{t("checkout.orderSummary")}:</span>
                <span className="jami-narx">
                  {jamiSumma.toLocaleString()} UZS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
