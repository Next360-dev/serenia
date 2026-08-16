'use client';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-6 left-0 right-0 z-[1000] flex justify-center px-4">
        <nav className="bg-neutral-surface rounded-md shadow-nav px-3 py-3 flex items-center justify-between w-full max-w-[864px] gap-3">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden p-2 text-text-primary"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <a className="text-sm font-semibold uppercase tracking-widest px-2" href="/">
              Serenia
            </a>
          </div>

          <div className="hidden md:flex items-center gap-1.5">
            {['Home', 'Programs', 'Schedule', 'Pricing'].map((link) => (
              <a
                key={link}
                className="navbar-menu_item relative px-3 py-2 text-sm font-medium"
                href={link === 'Home' ? '/' : `#${link.toLowerCase()}`}
              >
                <span className="relative z-10">{link}</span>
                <div className="nav-link-hover" />
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="bg-brand-primary text-neutral-surface text-sm font-medium px-6 py-2 rounded-capsule flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            Contact
            <ArrowRight className="w-4 h-4 filter invert" />
          </a>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-neutral-background z-[2000] flex flex-col transition-transform duration-500 ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center px-6 py-8 border-b border-neutral-muted/20">
          <span className="text-sm font-semibold uppercase tracking-widest">Serenia</span>
          <button className="p-2 text-text-primary" onClick={() => setMobileOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>
        <nav className="flex flex-col gap-6 p-8 text-3xl font-medium tracking-tight">
          {['Home', 'Programs', 'Schedule', 'Pricing'].map((link) => (
            <a
              key={link}
              href={link === 'Home' ? '/' : `#${link.toLowerCase()}`}
              className="mobile-nav-link hover:text-brand-accent transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="mobile-nav-link bg-brand-primary text-neutral-surface px-6 py-4 rounded-md text-center text-lg mt-8"
            onClick={() => setMobileOpen(false)}
          >
            Contact
          </a>
        </nav>
      </div>
    </>
  );
}
