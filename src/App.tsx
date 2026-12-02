import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { DestinationPage } from './components/DestinationPage';
import { MainCanvas } from './components/MainCanvas';
import { PaletteSwitcher } from './components/PaletteSwitcher';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<MainCanvas />} />
        <Route path="/node/:slug" element={<DestinationPage />} />
        <Route path="*" element={<DestinationPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AnimatedRoutes />
      <PaletteSwitcher />
    </BrowserRouter>
  );
}

export default App;
