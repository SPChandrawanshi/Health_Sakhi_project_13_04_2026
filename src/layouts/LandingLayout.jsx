import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const LandingLayout = () => {
  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <div className="h-screen overflow-y-auto flex flex-col w-full bg-health-soft custom-scrollbar">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-health-green rounded-lg flex items-center justify-center text-white">
              <Heart size={20} fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight text-health-dark">HealthSakhi</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-health-gray font-medium">
            <a href="#features" onClick={(e) => handleScroll(e, 'features')} className="hover:text-health-green transition-colors cursor-pointer">Features</a>
            <a href="#why-us" onClick={(e) => handleScroll(e, 'why-us')} className="hover:text-health-green transition-colors cursor-pointer">Why Sakhi?</a>
            <a href="#pricing" onClick={(e) => handleScroll(e, 'pricing')} className="hover:text-health-green transition-colors cursor-pointer">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login" className="text-health-green font-medium hover:underline">Login</Link>
            <Link to="/login" className="btn-primary py-2 px-5 text-sm">Join Now</Link>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-black/5 py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-health-green rounded flex items-center justify-center text-white">
                <Heart size={16} fill="currentColor" />
              </div>
              <span className="text-lg font-bold text-health-dark">HealthSakhi</span>
            </Link>
            <p className="text-health-gray text-sm max-w-sm">
              Your trusted companion for holistic wellness. Bridging the gap between knowledge and healing with AI, books, and expert guidance.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Product</h4>
            <ul className="space-y-2 text-health-gray text-sm">
              <li><Link to="/app">Dashboard</Link></li>
              <li><Link to="/app/content">Content Library</Link></li>
              <li><Link to="/app/books">Wellness Books</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-health-gray text-sm">
              <li>Contact Us</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-black/5 text-center text-health-gray text-xs">
          © 2026 HealthSakhi. All rights reserved. Built with ❤️ for your wellness.
        </div>
      </footer>
    </div>
  );
};

export default LandingLayout;
