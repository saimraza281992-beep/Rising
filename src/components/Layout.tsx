import { Outlet, Link } from 'react-router-dom';
import { Palette, User, Settings, Crown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-rp flex items-center justify-center text-white font-bold group-hover:rotate-12 transition-transform">
                R
              </div>
              <span className="font-display font-bold text-xl tracking-tight">RisingPak</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              <Link to="/" className="text-sm font-medium hover:text-rp-magenta transition-colors">Feed</Link>
              <Link to="/marketing-kit" className="text-sm font-medium hover:text-rp-magenta transition-colors">Marketing Kit</Link>
              <Link to="/premium" className="text-sm font-medium flex items-center gap-1 text-rp-orange hover:text-rp-magenta transition-colors">
                <Crown className="w-4 h-4" /> Premium
              </Link>
              <Link to="/dashboard" className="p-2 rounded-full hover:bg-white/5 transition-colors">
                <User className="w-5 h-5" />
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-white/10 z-40"
          >
            <div className="flex flex-col p-4 gap-4">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="font-medium p-2 hover:bg-white/5 rounded-md">Feed</Link>
              <Link to="/marketing-kit" onClick={() => setIsMobileMenuOpen(false)} className="font-medium p-2 hover:bg-white/5 rounded-md">Marketing Kit</Link>
              <Link to="/premium" onClick={() => setIsMobileMenuOpen(false)} className="font-medium p-2 hover:bg-white/5 rounded-md text-rp-orange flex items-center gap-2">
                <Crown className="w-4 h-4" /> Premium
              </Link>
              <Link to="/dashboard" onClick={() => setIsMobileMenuOpen(false)} className="font-medium p-2 hover:bg-white/5 rounded-md flex items-center gap-2">
                <User className="w-4 h-4" /> Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-white/10 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gradient-rp flex items-center justify-center text-white text-xs font-bold">R</div>
            <span className="font-display font-bold text-sm">RisingPak Spotlight</span>
          </div>
          <p className="text-sm text-foreground/60">
            © 2026 RisingPak. Empowering South Asian Artists.
          </p>
          <div className="flex gap-4">
            <Link to="/admin" className="text-sm text-foreground/40 hover:text-foreground">Admin</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
