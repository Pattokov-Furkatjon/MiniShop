import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import "./Header.css";

export default function Header() {
  const { savatcha } = useCart();
  const { language, setLanguage, t } = useLanguage();
  const savatchaSoni = savatcha.reduce((sum, item) => sum + item.miqdor, 0);

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            {t("header.logo")}
          </Link>
          <nav className="nav">
            <Link to="/" className="nav-link">
              {t("header.home")}
            </Link>
            <Link to="/savatcha" className="nav-link cart-link">
              {t("header.cart")}
              {savatchaSoni > 0 && <span className="badge-count">{savatchaSoni}</span>}
            </Link>
            <select
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value as "en" | "uz" | "ru");
                localStorage.setItem("language", e.target.value);
              }}
              className="language-select"
              title={t("language.select")}
            >
              <option value="en">English</option>
              <option value="uz">O'zbekcha</option>
              <option value="ru">Русский</option>
            </select>
          </nav>
        </div>
      </div>
    </header>
  );
}
