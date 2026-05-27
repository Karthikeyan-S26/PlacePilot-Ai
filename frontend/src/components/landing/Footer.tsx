'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-background relative z-10 border-t border-white/5 pt-20 pb-8 overflow-hidden">
      {/* Top Gradient Accent Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          {/* Column 1: Logo & Brand Pitch */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight select-none focus:outline-none mb-4"
            >
              <span>🚀</span>
              <span className="gradient-text-primary">PlacePilot AI</span>
            </a>
            <p className="text-sm text-muted leading-relaxed max-w-sm mb-6">
              India&apos;s smartest adaptive placement preparation ecosystem. Guiding students in Tier-2 and Tier-3 institutions to land dream careers.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="p-2.5 rounded-lg border border-white/5 hover:border-primary/30 bg-white/5 hover:bg-primary/5 text-muted hover:text-white transition-all duration-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg border border-white/5 hover:border-primary/30 bg-white/5 hover:bg-primary/5 text-muted hover:text-white transition-all duration-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg border border-white/5 hover:border-primary/30 bg-white/5 hover:bg-primary/5 text-muted hover:text-white transition-all duration-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-lg border border-white/5 hover:border-primary/30 bg-white/5 hover:bg-primary/5 text-muted hover:text-white transition-all duration-200"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
          </div>

          {/* Columns 2-4: Links */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-6 sm:gap-8">
            {/* Product column */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Product
              </h4>
              <ul className="flex flex-col gap-2.5">
                {['Features', 'Pricing', 'AI Roadmap', 'API Status'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted hover:text-white transition-colors duration-150">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company column */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Company
              </h4>
              <ul className="flex flex-col gap-2.5">
                {['About Us', 'Careers', 'Blog', 'Newsroom'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted hover:text-white transition-colors duration-150">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support column */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
                Support
              </h4>
              <ul className="flex flex-col gap-2.5">
                {['Help Desk', 'Contact Us', 'Privacy Policy', 'Terms of Use'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted hover:text-white transition-colors duration-150">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 5: Newsletter */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Stay Prepared
            </h4>
            <p className="text-xs text-muted leading-relaxed mb-4">
              Get the latest company recruitment pattern analyses and updates delivered weekly.
            </p>
            
            {subscribed ? (
              <div className="flex items-center gap-2 px-4 py-3.5 rounded-xl border border-secondary/20 bg-secondary/5 text-xs text-secondary-light font-semibold">
                <CheckCircle2 className="w-4 h-4 text-secondary" />
                Subscribed Successfully!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs font-semibold px-4 py-3 rounded-xl border border-white/5 hover:border-white/10 focus:border-primary/40 bg-white/5 text-white placeholder-white/35 focus:outline-none transition-all duration-150"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="p-3 rounded-xl bg-gradient-to-r from-primary to-secondary hover:from-primary/95 hover:to-secondary/95 text-white shadow-md shadow-primary/10 transition-all duration-150 flex items-center justify-center shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} PlacePilot AI. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-[11px] text-muted font-medium">
            <a href="#" className="hover:text-white transition-colors">Security</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            <a href="#" className="hover:text-white transition-colors">Recruiters Portal</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
