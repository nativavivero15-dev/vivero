import { Route, Routes } from "react-router-dom";
import CartDrawer from "./components/cart/CartDrawer";
import Chatbot from "./components/chatbot/Chatbot";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import ScrollToTop from "./components/layout/ScrollToTop";
import { paginasSeo } from "./data/paginasSeo";
import { CartProvider } from "./lib/carrito";
import BlogListPage from "./pages/BlogListPage";
import BlogPostPage from "./pages/BlogPostPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import PlantPage from "./pages/PlantPage";
import SeoLandingPage from "./pages/SeoLandingPage";

// Estructura de la web: encabezado y footer fijos, y la página según la dirección.
//   /                                -> portada (HomePage)
//   /producto/<slug>                 -> ficha de una planta (PlantPage)
//   /vivero-en-lurin                 -> página SEO local
//   /plantas-con-envio-a-provincia   -> página SEO envíos
//   /regalos-corporativos-con-plantas -> página SEO empresas
//   cualquier otra                   -> página no encontrada
// El carrito (CartProvider + CartDrawer) está disponible en todas las páginas.
function App() {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-crema text-bosque">
        <ScrollToTop />
        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/producto/:slug" element={<PlantPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            {paginasSeo.map((page) => (
              <Route
                key={page.slug}
                path={page.path}
                element={<SeoLandingPage page={page} />}
              />
            ))}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
        <CartDrawer />
        <Chatbot />
      </div>
    </CartProvider>
  );
}

export default App;
