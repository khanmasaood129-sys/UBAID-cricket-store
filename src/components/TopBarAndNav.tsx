import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  Phone,
  Mail,
  ShieldCheck,
  Truck,
  Package,
  User,
  LogOut,
  Shield,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PageView, Product, StoreSettings, UserSession } from '../types';
import { STORE_CONTACT, formatPKR } from '../data/catalog';
import { BrandLogo } from './BrandLogo';
import { ProductMedia } from './EquipmentArtwork';

interface TopBarAndNavProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  cartCount: number;
  wishlistCount: number;
  orderCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (q: string) => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  user: UserSession | null;
  onLogout: () => void;
  storeSettings?: StoreSettings;
}

const NAV_ITEMS: { id: PageView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'categories', label: 'Categories' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

const SocialIconLinks: React.FC = () => (
  <div className="flex items-center gap-3">
    {/* YouTube */}
    <a
      href={STORE_CONTACT.socials.youtube}
      onClick={(e) => e.preventDefault()}
      aria-label="YouTube"
      className="text-zinc-300 hover:text-[#EAB308] transition-colors"
    >
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    </a>
    {/* Facebook */}
    <a
      href={STORE_CONTACT.socials.facebook}
      onClick={(e) => e.preventDefault()}
      aria-label="Facebook"
      className="text-zinc-300 hover:text-[#EAB308] transition-colors"
    >
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.4-.1-2.6-.1-2.5 0-4.3 1.5-4.3 4.4v2.2H7v3.2h2.9V22h3.6Z" />
      </svg>
    </a>
    {/* Instagram */}
    <a
      href={STORE_CONTACT.socials.instagram}
      onClick={(e) => e.preventDefault()}
      aria-label="Instagram"
      className="text-zinc-300 hover:text-[#EAB308] transition-colors"
    >
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    </a>
    {/* TikTok */}
    <a
      href={STORE_CONTACT.socials.tiktok}
      onClick={(e) => e.preventDefault()}
      aria-label="TikTok"
      className="text-zinc-300 hover:text-[#EAB308] transition-colors"
    >
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19.6 6.7a4.9 4.9 0 0 1-3.1-1.1 4.9 4.9 0 0 1-1.7-3.1V2h-3.5v13.7a2.8 2.8 0 1 1-2-2.7V9.4a6.3 6.3 0 1 0 5.5 6.3V9.1a8.3 8.3 0 0 0 4.8 1.5V6.7Z" />
      </svg>
    </a>
  </div>
);

export const TopBarAndNav: React.FC<TopBarAndNavProps> = ({
  activePage,
  onNavigate,
  cartCount,
  wishlistCount,
  orderCount,
  onOpenCart,
  onOpenWishlist,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  products,
  onSelectProduct,
  user,
  onLogout,
  storeSettings,
}) => {
  const contactPhone = storeSettings?.phoneDisplay ?? STORE_CONTACT.phoneDisplay;
  const contactEmail = storeSettings?.email ?? STORE_CONTACT.email;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const suggestions =
    searchQuery.trim().length > 0
      ? products
          .filter((p) => {
            const q = searchQuery.toLowerCase();
            return (
              p.name.toLowerCase().includes(q) ||
              p.brand.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q)
            );
          })
          .slice(0, 5)
      : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    onSearchSubmit(searchQuery);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-[0_2px_0_rgba(200,16,46,0.35)]">
      {/* Slim Black Top Header (desktop/tablet) */}
      <div className="hidden md:block bg-[#0B0B0D] text-zinc-200 border-b border-[#EAB308]/25">
        <div className="max-w-[1380px] mx-auto px-6 h-9 flex items-center justify-between text-[12px] tracking-wide">
          <div className="flex items-center gap-5 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 text-zinc-200">
              <ShieldCheck className="w-3.5 h-3.5 text-[#EAB308]" />
              Premium Quality
            </span>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-200">
              <Truck className="w-3.5 h-3.5 text-[#C8102E]" />
              Free Delivery All Pakistan
            </span>
          </div>

          <div className="flex items-center gap-5 whitespace-nowrap">
            <a
              href={`tel:${contactPhone.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-1.5 hover:text-[#EAB308] transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#EAB308]" />
              {contactPhone}
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="hidden lg:inline-flex items-center gap-1.5 hover:text-[#EAB308] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#C8102E]" />
              {contactEmail}
            </a>
            <span className="hidden lg:inline text-white/20" aria-hidden="true">
              |
            </span>
            <SocialIconLinks />
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Logo */}
        <BrandLogo onClick={() => onNavigate('home')} />

        {/* Navigation Links (Desktop) */}
        <nav className="hidden xl:flex items-center gap-7" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activePage === item.id || (activePage === 'checkout' && item.id === 'shop');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-2 text-[14px] font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-[#C8102E]' : 'text-[#0B0B0D] hover:text-[#C8102E]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#C8102E]"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Search + Wishlist + Cart Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Desktop Search Bar */}
          <div ref={searchContainerRef} className="hidden md:block relative">
            <form onSubmit={handleSubmit} className="relative flex items-center">
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search bats, balls, gear..."
                aria-label="Search cricket products"
                className="w-44 lg:w-60 h-10 pl-3.5 pr-10 text-sm bg-[#F4F4F6] text-[#0B0B0D] placeholder:text-zinc-500 border border-zinc-200 rounded-md focus:outline-none focus:border-[#C8102E] focus:bg-white transition-colors"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="absolute right-0 top-0 h-10 w-10 flex items-center justify-center text-zinc-600 hover:text-[#C8102E] cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Live Search Suggestions */}
            <AnimatePresence>
              {searchOpen && searchQuery.trim().length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 top-12 w-80 bg-white border border-zinc-200 shadow-2xl rounded-lg overflow-hidden z-50"
                >
                  {suggestions.length > 0 ? (
                    <div className="divide-y divide-zinc-100">
                      {suggestions.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => {
                            setSearchOpen(false);
                            onSelectProduct(product);
                          }}
                          className="w-full p-2.5 flex items-center gap-3 hover:bg-zinc-50 transition-colors text-left cursor-pointer"
                        >
                          <div className="w-12 h-10 rounded bg-[#F4F4F6] overflow-hidden shrink-0">
                            <ProductMedia
                              image={product.image}
                              artwork={product.artwork}
                              alt={product.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-[#0B0B0D] truncate">
                              {product.name}
                            </p>
                            <p className="text-xs font-bold text-[#C8102E] tabular-nums">
                              {formatPKR(product.price)}
                            </p>
                          </div>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={handleSubmit}
                        className="w-full py-2.5 text-xs font-bold text-center text-[#0B0B0D] hover:text-[#C8102E] bg-zinc-50 cursor-pointer"
                      >
                        View all results for &ldquo;{searchQuery}&rdquo;
                      </button>
                    </div>
                  ) : (
                    <p className="p-4 text-sm text-zinc-500 text-center">
                      No matching cricket gear found.
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Orders Shortcut (desktop/tablet) */}
          <button
            type="button"
            onClick={() => onNavigate('orders')}
            aria-label={`My Orders (${orderCount})`}
            title="My Orders"
            className={`hidden sm:flex relative h-10 w-10 rounded-md border items-center justify-center transition-colors cursor-pointer ${
              activePage === 'orders'
                ? 'border-[#C8102E] text-[#C8102E] bg-[#C8102E]/5'
                : 'border-zinc-200 text-[#0B0B0D] hover:border-[#C8102E] hover:text-[#C8102E]'
            }`}
          >
            <Package className="w-[18px] h-[18px]" />
            {orderCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C8102E] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {orderCount}
              </span>
            )}
          </button>

          {/* Admin Panel Shortcut (desktop/tablet) */}
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            aria-label="Admin Panel"
            title="Admin Panel"
            className={`hidden sm:flex h-10 w-10 rounded-md border items-center justify-center transition-colors cursor-pointer ${
              activePage === 'admin'
                ? 'border-[#C8102E] text-[#C8102E] bg-[#C8102E]/5'
                : 'border-zinc-200 text-[#0B0B0D] hover:border-[#C8102E] hover:text-[#C8102E]'
            }`}
          >
            <Shield className="w-[18px] h-[18px]" />
          </button>

          {/* Wishlist Trigger */}
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Wishlist (${wishlistCount} items)`}
            className="relative h-10 w-10 rounded-md border border-zinc-200 flex items-center justify-center text-[#0B0B0D] hover:border-[#C8102E] hover:text-[#C8102E] transition-colors cursor-pointer"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#0B0B0D] text-[#EAB308] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Trigger */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Shopping cart (${cartCount} items)`}
            className="relative h-10 px-3 rounded-md bg-[#0B0B0D] text-white hover:bg-[#C8102E] transition-colors inline-flex items-center gap-2 font-semibold text-sm cursor-pointer shrink-0"
          >
            <ShoppingCart className="w-[18px] h-[18px]" />
            <span className="hidden sm:inline whitespace-nowrap">Cart</span>
            <span className="min-w-[20px] h-5 px-1 rounded bg-[#EAB308] text-[#0B0B0D] text-xs font-extrabold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          {/* User Logout Shortcut (desktop) */}
          {user && (
            <button
              type="button"
              onClick={onLogout}
              title={`Signed in as ${user.name} — Click to sign out`}
              aria-label="Sign out"
              className="hidden lg:inline-flex h-10 px-2.5 rounded-md border border-zinc-200 items-center gap-1.5 text-xs font-bold text-[#0B0B0D] hover:border-[#C8102E] hover:text-[#C8102E] transition-colors cursor-pointer max-w-[140px]"
            >
              <User className="w-4 h-4 shrink-0" />
              <span className="truncate">{user.isGuest ? 'Sign In' : user.name.split(' ')[0]}</span>
              {!user.isGuest && <LogOut className="w-3.5 h-3.5 shrink-0 text-zinc-500" />}
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="xl:hidden h-10 w-10 rounded-md border border-zinc-200 flex items-center justify-center text-[#0B0B0D] hover:border-[#C8102E] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="xl:hidden bg-[#0B0B0D] text-white border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-4">
              <form onSubmit={handleSubmit} className="relative flex items-center md:hidden">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search bats, balls, gloves..."
                  className="w-full h-11 pl-3.5 pr-10 text-sm bg-white/10 text-white placeholder:text-zinc-400 border border-white/15 rounded-md focus:outline-none focus:border-[#EAB308]"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="absolute right-0 top-0 h-11 w-11 flex items-center justify-center text-zinc-300"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <nav className="flex flex-col divide-y divide-white/10">
                {NAV_ITEMS.map((item) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigate(item.id);
                      }}
                      className={`py-3 text-left text-base font-semibold tracking-wide cursor-pointer ${
                        isActive ? 'text-[#C8102E]' : 'text-white hover:text-[#EAB308]'
                      }`}
                    >
                    {item.label}
                  </button>
                );
              })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate('admin');
                  }}
                  className={`py-3 text-left text-base font-semibold tracking-wide cursor-pointer flex items-center gap-2 ${
                    activePage === 'admin' ? 'text-[#C8102E]' : 'text-[#EAB308]'
                  }`}
                >
                  <Shield className="w-4 h-4" />
                  Admin Panel
                </button>
              </nav>

              {user && (
                <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-8 h-8 rounded-full bg-[#C8102E]/20 border border-[#C8102E]/40 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-[#EAB308]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white truncate">{user.name}</p>
                      <p className="text-[11px] text-zinc-400 truncate">
                        {user.isGuest ? 'Guest Session' : user.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onLogout();
                    }}
                    className="h-9 px-3 rounded-md bg-white/10 hover:bg-[#C8102E] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    {user.isGuest ? 'Sign In' : 'Logout'}
                  </button>
                </div>
              )}

              <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#EAB308]" />
                  Free Delivery All Pakistan
                </span>
                <SocialIconLinks />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
