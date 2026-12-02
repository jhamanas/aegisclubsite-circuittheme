import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { DestinationPage } from './components/DestinationPage';
import { MainCanvas } from './components/MainCanvas';
import { PaletteSwitcher } from './components/PaletteSwitcher';
import { applyPalette, getPaletteById, loadSavedPaletteId } from './data/palettes';

function AnimatedRoutes() {
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '';

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<MainCanvas />} />
          <Route path="/node/:slug" element={<DestinationPage />} />
          <Route path="*" element={<DestinationPage />} />
        </Routes>
      </AnimatePresence>
      {!isHome && <PaletteSwitcher />}
    </>
  );
}

export function App() {
  useEffect(() => {
    applyPalette(getPaletteById(loadSavedPaletteId()));
  }, []);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
