import { useLanguage } from "../context/LanguageContext";
import "./Footer.css";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-qism">
            <h3>{t("footer.logo")}</h3>
            <p>{t("footer.subtitle")}</p>
          </div>
          <div className="footer-qism">
            <h4>{t("footer.links")}</h4>
            <ul>
              <li><a href="#/">{t("header.home")}</a></li>
              <li><a href="#/savatcha">{t("header.cart")}</a></li>
            </ul>
          </div>
          <div className="footer-qism">
            <h4>{t("footer.contact")}</h4>
            <p>📞 +998 77 524 01 05</p>
            <p>📧 info@minishop.uz</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
