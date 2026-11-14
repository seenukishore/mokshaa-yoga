import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import Splash from "./components/Splash";

import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import Instructors from "./pages/Instructors";
import Gallery from "./pages/Gallery";
import Events from "./pages/Events";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function PageTransition({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location.pathname]);

  return (
    <div
      key={location.pathname}
      className="animate-[pageIn_0.45s_ease-out]"
    >
      {children}
    </div>
  );
}

function AppContent() {
  return (
    <>
      <Navbar />

      <PageTransition>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/instructors" element={<Instructors />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/events" element={<Events />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </PageTransition>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

function App() {
  const [showSplash, setShowSplash] = useState(
    () => !sessionStorage.getItem("mokshaa_splash_seen")
  );

  const handleEnter = () => {
    sessionStorage.setItem("mokshaa_splash_seen", "true");
    setShowSplash(false);
  };

  return (
    <BrowserRouter>
      {showSplash ? (
        <Splash onEnter={handleEnter} />
      ) : (
        <AppContent />
      )}
    </BrowserRouter>
  );
}

export default App;