import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2 } from 'lucide-react';
import type { CategoryId, PageView, StoreSettings } from '../types';
import { CATEGORIES, STORE_CONTACT } from '../data/catalog';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onSelectCategory: (categoryId: CategoryId) => void;
  storeSettings?: StoreSettings;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCategory, storeSettings }) => {
  const contact = storeSettings ?? STORE_CONTACT;
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0B0B0D] text-zinc-300 border-t border-[#EAB308]/25">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand + Socials */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" onClick={() => onNavigate('home')} />
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Trusted destination for cricket players across Pakistan — offering genuine English
              willow bats, leather balls, protective armor, spikes, and full kits.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[
                {
                  name: 'YouTube',
                  href: STORE_CONTACT.socials.youtube,
                  icon: (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                    </svg>
                  ),
                },
                {
                  name: 'Facebook',
                  href: STORE_CONTACT.socials.facebook,
                  icon: (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.4-.1-2.6-.1-2.5 0-4.3 1.5-4.3 4.4v2.2H7v3.2h2.9V22h3.6Z" />
                    </svg>
                  ),
                },
                {
                  name: 'Instagram',
                  href: STORE_CONTACT.socials.instagram,
                  icon: (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                      <circle cx="12" cy="12" r="4.2" />
                      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
                    </svg>
                  ),
                },
                {
                  name: 'TikTok',
                  href: STORE_CONTACT.socials.tiktok,
                  icon: (
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19.6 6.7a4.9 4.9 0 0 1-3.1-1.1 4.9 4.9 0 0 1-1.7-3.1V2h-3.5v13.7a2.8 2.8 0 1 1-2-2.7V9.4a6.3 6.3 0 1 0 5.5 6.3V9.1a8.3 8.3 0 0 0 4.8 1.5V6.7Z" />
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  onClick={(e) => e.preventDefault()}
                  aria-label={social.name}
                  className="w-9 h-9 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-zinc-200 hover:bg-[#C8102E] hover:border-[#C8102E] hover:text-white transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-lg font-bold tracking-wide text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  ['home', 'Home'],
                  ['shop', 'Shop All Gear'],
                  ['categories', 'Categories'],
                  ['orders', 'My Orders'],
                  ['about', 'About Us'],
                  ['contact', 'Contact Us'],
                  ['admin', 'Admin Panel'],
                ] as const
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="text-zinc-400 hover:text-[#EAB308] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-lg font-bold tracking-wide text-white mb-4">
              Product Categories
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-zinc-400 hover:text-[#EAB308] transition-colors text-left cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact + Newsletter */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h3 className="font-display text-lg font-bold tracking-wide text-white mb-4">
                Contact Us
              </h3>
              <ul className="space-y-2.5 text-sm text-zinc-400">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#EAB308] shrink-0 mt-0.5" />
                  <span className="tabular-nums">{contact.phoneDisplay}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                  <span className="break-all">{contact.email}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#EAB308] shrink-0 mt-0.5" />
                  <span>{contact.location}</span>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="text-xs font-bold tracking-wider text-white uppercase mb-2.5">
                Newsletter
              </p>
              {subscribed ? (
                <p className="inline-flex items-center gap-2 text-xs text-[#EAB308] font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  Subscribed! Check back for new match-day drops.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2" noValidate>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      aria-label="Email address for newsletter"
                      className="flex-1 min-w-0 h-10 px-3 text-sm bg-white/5 border border-white/15 rounded-md text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#EAB308]"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to newsletter"
                      className="h-10 px-3.5 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white transition-colors shrink-0 inline-flex items-center justify-center cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                  {error && <p className="text-xs text-[#F87171]">{error}</p>}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>© 2026 Ubaid Cricket Store.</p>
          <p>Sample placeholder contact details — editable in store settings.</p>
        </div>
      </div>
    </footer>
  );
};
