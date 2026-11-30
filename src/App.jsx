import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';

import Navbar from './components/navbar';
import Landing from './pages/landing';
import ProductsPage from './pages/productsPage';
import InfoPage from './pages/infoPage';
import GrowthPage from './pages/growthPage';
import Footer from './components/footer';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-white text-[#445869]">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Navigate to="/Home" replace />} />
            <Route path="/Home" element={<Landing />} />
            <Route path="/Products" element={<ProductsPage />} />
            <Route path="/WhoWeAre" element={<InfoPage />} />
            <Route path="/GrowthStatistics" element={<GrowthPage />} />

            {/* Fallback for unknown routes */}
            <Route path="*" element={<Navigate to="/Home" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
