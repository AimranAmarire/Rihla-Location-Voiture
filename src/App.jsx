import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import Home from './pages/Home.jsx';
import Cars from './pages/Cars.jsx';
import Car from './pages/Car.jsx';

// New page → back to the top; links like /#faq → scroll to that section once it's rendered
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:slug" element={<Car />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
