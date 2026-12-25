import React from 'react';
import { Home, Store, LayoutGrid, Package, ShoppingCart } from 'lucide-react';
import type { PageView } from '../types';

interface MobileAppBarProps {
  activePage: PageView;
  cartCount: number;
  orderCount: number;
  onNavigate: (page: PageView) => void;
  onOpenCart: () => void;
}

/**
 * Fixed mobile bottom app navigation bar giving the site a true
 * online shopping app feel on phones.
 */
export const MobileAppBar: React.FC<MobileAppBarProps> = ({
  activePage,
  cartCount,
  orderCount,
  onNavigate,
  onOpenCart,
}) => {
  const itemClass = (active: boolean) =>
    `relative flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-[10px] font-bold tracking-wide transition-colors cursor-pointer ${
      active ? 'text-[#C8102E]' : 'text-zinc-600'
    }`;

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 backdrop-blur border-t border-zinc-200 flex items-center px-1 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
    >
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className={itemClass(activePage === 'home')}
      >
        <Home className="w-[18px] h-[18px]" />
        <span>Home</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('shop')}
        className={itemClass(activePage === 'shop')}
      >
        <Store className="w-[18px] h-[18px]" />
        <span>Shop</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('categories')}
        className={itemClass(activePage === 'categories')}
      >
        <LayoutGrid className="w-[18px] h-[18px]" />
        <span>Categories</span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate('orders')}
        className={itemClass(activePage === 'orders')}
      >
        <span className="relative">
          <Package className="w-[18px] h-[18px]" />
          {orderCount > 0 && (
            <span className="absolute -top-1 -right-2 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#0B0B0D] text-[#EAB308] text-[9px] flex items-center justify-center tabular-nums">
              {orderCount}
            </span>
          )}
        </span>
        <span>Orders</span>
      </button>

      <button type="button" onClick={onOpenCart} className={itemClass(activePage === 'checkout')}>
        <span className="relative">
          <ShoppingCart className="w-[18px] h-[18px]" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-0.5 rounded-full bg-[#C8102E] text-white text-[9px] flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </span>
        <span>Cart</span>
      </button>
    </nav>
  );
};
