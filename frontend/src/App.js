import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from './components/ui/sonner';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
// import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import AIAutomation from './pages/AIAutomation';
import LocalSEO from './pages/LocalSEO';
import WebsiteDevelopment from './pages/WebsiteDevelopment';
import CRMAutomation from './pages/CRMAutomation';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import './App.css';

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="App">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ai-automation" element={<AIAutomation />} />
            <Route path="/local-seo" element={<LocalSEO />} />
            <Route path="/website-development" element={<WebsiteDevelopment />} />
            <Route path="/crm-automation" element={<CRMAutomation />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
          {/* <Chatbot /> */}
          <Toaster position="bottom-right" />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
