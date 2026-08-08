import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { LanguageProvider } from "./context/LanguageContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BoshSahifa from "./pages/BoshSahifa";
import MahsulotTafsiloti from "./pages/MahsulotTafsiloti";
import Savatcha from "./pages/Savatcha";
import Checkout from "./pages/Checkout";
import "./App.css";

function App() {
  return (
    <LanguageProvider>
      <CartProvider>
        <BrowserRouter basename="/MiniShop">   {/* <--- SHU QATOR */}
          <div className="app">
            <Header />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<BoshSahifa />} />
                <Route path="/mahsulot/:id" element={<MahsulotTafsiloti />} />
                <Route path="/savatcha" element={<Savatcha />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="*" element={<BoshSahifa />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </LanguageProvider>
  );
}

export default App;