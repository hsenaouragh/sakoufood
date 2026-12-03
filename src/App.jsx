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
import { refreshScrollTrigger } from './animations/gsapConfig';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let timerId = null;

    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        timerId = window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          refreshScrollTrigger();
        }, 100);
        return () => window.clearTimeout(timerId);
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    timerId = window.setTimeout(() => {
      refreshScrollTrigger();
    }, 60);

    return () => {
      if (timerId !== null) window.clearTimeout(timerId);
    };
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
