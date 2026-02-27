import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FlickeringBackground from './components/FlickeringBackground';
import LoadingScreen from './components/LoadingScreen';
import { LanguageProvider } from './contexts/LanguageContext';
import Home from './pages/Home';
import BlogPage from './pages/BlogPage';
import ProjectsPage from './pages/ProjectsPage';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isLoading]);

  return (
    <LanguageProvider>
      <Router>
        <div className="bg-dark-900 min-h-screen text-white relative overflow-hidden">
          <AnimatePresence>
            {isLoading && (
              <LoadingScreen onComplete={() => setIsLoading(false)} />
            )}
          </AnimatePresence>

          <FlickeringBackground
            squareSize={50}
            gridGap={2}
            flickerChance={0.01}
            color="#f472b6"
            maxOpacity={0.15}
          />

          {!isLoading && (
            <div className="relative z-10">
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
              </Routes>
              <Footer />
            </div>
          )}
        </div>
      </Router>
    </LanguageProvider>
  );
};

export default App;
