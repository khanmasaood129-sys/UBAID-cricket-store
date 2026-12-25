import React, { useMemo, useState, useEffect } from 'react';
import { SlidersHorizontal, Search, RotateCcw, ChevronDown } from 'lucide-react';
import type { CategoryId, Product } from '../types';
import { CATEGORIES, ALL_BRANDS, ALL_LEAGUES } from '../data/catalog';
import { ProductCard } from './ProductCard';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount' | 'rating';
export type PriceRangeId = 'all' | 'under-5k' | '5k-15k' | '15k-35k' | '35k-50k' | 'over-50k';

const PAGE_SIZE = 12;

interface ShopViewProps {
  products: Product[];
  selectedCategory: CategoryId;
  onCategoryChange: (cat: CategoryId) => void;
  selectedBrand: string;
  onBrandChange: (brand: string) => void;
  selectedLeague: string;
  onLeagueChange: (league: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  dealsOnly: boolean;
  onToggleDealsOnly: (val: boolean) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  products,
  selectedCategory,
  onCategoryChange,
  selectedBrand,
  onBrandChange,
  selectedLeague,
  onLeagueChange,
  searchQuery,
  onSearchChange,
  dealsOnly,
  onToggleDealsOnly,
  sortBy,
  onSortChange,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onQuickView,
}) => {
  const [priceRange, setPriceRange] = useState<PriceRangeId>('all');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory, selectedBrand, selectedLeague, searchQuery, dealsOnly, sortBy, priceRange]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      if (selectedLeague !== 'all' && p.league !== selectedLeague) return false;
      if (dealsOnly && !p.isSpecialOffer && p.discountPercent < 20) return false;
      if (priceRange === 'under-5k' && p.price >= 5000) return false;
      if (priceRange === '5k-15k' && (p.price < 5000 || p.price > 15000)) return false;
      if (priceRange === '15k-35k' && (p.price < 15000 || p.price > 35000)) return false;
      if (priceRange === '35k-50k' && (p.price < 35000 || p.price > 50000)) return false;
      if (priceRange === 'over-50k' && p.price <= 50000) return false;

      if (q) {
        const hay = `${p.name} ${p.brand} ${p.category} ${p.league ?? ''} ${p.shortDescription}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'discount':
        sorted.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      default:
        sorted.sort(
          (a, b) =>
            Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
            Number(Boolean(b.trending)) - Number(Boolean(a.trending))
        );
    }
    return sorted;
  }, [products, selectedCategory, selectedBrand, selectedLeague, priceRange, searchQuery, dealsOnly, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const remaining = Math.max(0, filteredProducts.length - visibleCount);

  const headingTitle = (() => {
    if (dealsOnly) return 'Special Offer Deals (Up to 50% Off)';
    if (selectedLeague !== 'all') return `${selectedLeague} Team Jerseys`;
    if (selectedBrand !== 'all' && selectedCategory === 'all') return `${selectedBrand} Collection`;
    if (selectedCategory === 'all') return 'All Cricket Equipment & Jerseys';
    return CATEGORIES.find((c) => c.id === selectedCategory)?.name ?? 'Cricket Equipment';
  })();

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedBrand !== 'all' ||
    selectedLeague !== 'all' ||
    priceRange !== 'all' ||
    searchQuery.trim().length > 0 ||
    dealsOnly;

  const resetFilters = () => {
    onCategoryChange('all');
    onBrandChange('all');
    onLeagueChange('all');
    onSearchChange('');
    onToggleDealsOnly(false);
    onSortChange('featured');
    setPriceRange('all');
  };

  return (
    <section className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Header */}
      <div className="flex flex-col gap-5 pb-6 border-b border-white/15">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-[#EAB308] uppercase">
              Ubaid Cricket Store Catalog
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
              {headingTitle}
            </h1>
            <p className="text-sm text-zinc-300 mt-1 tabular-nums">
              Showing {visibleProducts.length} of {filteredProducts.length} matching products (
              {products.length} total in store)
            </p>
          </div>

          <div className="relative">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search bats, teams, PSL, Gray-Nicolls..."
              aria-label="Filter catalog products"
              className="h-10 w-full md:w-72 pl-9 pr-3 text-sm bg-white border border-zinc-300 rounded-md focus:outline-none focus:border-[#C8102E]"
            />
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedBrand}
            onChange={(e) => onBrandChange(e.target.value)}
            aria-label="Filter by brand company"
            className="h-10 px-3 text-sm font-medium bg-white border border-zinc-300 rounded-md text-[#0B0B0D] focus:outline-none focus:border-[#C8102E] cursor-pointer"
          >
            <option value="all">All Brands ({ALL_BRANDS.length})</option>
            {ALL_BRANDS.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>

          <select
            value={selectedLeague}
            onChange={(e) => onLeagueChange(e.target.value)}
            aria-label="Filter by cricket league"
            className="h-10 px-3 text-sm font-medium bg-white border border-zinc-300 rounded-md text-[#0B0B0D] focus:outline-none focus:border-[#C8102E] cursor-pointer"
          >
            <option value="all">All Leagues &amp; ICC</option>
            {ALL_LEAGUES.map((league) => (
              <option key={league} value={league}>
                {league}
              </option>
            ))}
          </select>

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value as PriceRangeId)}
            aria-label="Filter by price range"
            className="h-10 px-3 text-sm font-medium bg-white border border-zinc-300 rounded-md text-[#0B0B0D] focus:outline-none focus:border-[#C8102E] cursor-pointer"
          >
            <option value="all">All Prices</option>
            <option value="under-5k">Under Rs. 5,000</option>
            <option value="5k-15k">Rs. 5,000 – 15,000</option>
            <option value="15k-35k">Rs. 15,000 – 35,000</option>
            <option value="35k-50k">Rs. 35,000 – 50,000</option>
            <option value="over-50k">Over Rs. 50,000</option>
          </select>

          <button
            type="button"
            onClick={() => onToggleDealsOnly(!dealsOnly)}
            className={`h-10 px-3.5 rounded-md text-xs font-bold tracking-wide border transition-colors cursor-pointer whitespace-nowrap ${
              dealsOnly
                ? 'bg-[#EAB308] text-[#0B0B0D] border-[#EAB308]'
                : 'bg-white text-[#0B0B0D] border-zinc-300 hover:border-[#0B0B0D]'
            }`}
          >
            Special Deals
          </button>

          <label className="inline-flex items-center gap-2 h-10 px-3 bg-white border border-zinc-300 rounded-md text-sm ml-auto">
            <SlidersHorizontal className="w-4 h-4 text-zinc-500" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort products"
              className="bg-transparent text-sm font-medium text-[#0B0B0D] focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Biggest Discount</option>
              <option value="rating">Top Rated</option>
            </select>
          </label>
        </div>
      </div>

      {/* Category Filter Strip with Counts */}
      <div className="flex items-center gap-2 overflow-x-auto py-5 no-scrollbar">
        <button
          type="button"
          onClick={() => {
            onCategoryChange('all');
            onLeagueChange('all');
          }}
          className={`h-9 px-4 rounded-md text-xs font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
            selectedCategory === 'all' && selectedLeague === 'all'
              ? 'bg-[#C8102E] text-white'
              : 'bg-[#1D181A] text-zinc-100 border border-white/10 hover:border-[#EAB308]'
          }`}
        >
          All Products ({products.length})
        </button>
        {CATEGORIES.map((cat) => {
          const count = products.filter((p) => p.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                onCategoryChange(cat.id);
                onLeagueChange('all');
              }}
              className={`h-9 px-4 rounded-md text-xs font-bold tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                selectedCategory === cat.id
                  ? 'bg-[#C8102E] text-white'
                  : 'bg-[#1D181A] text-zinc-100 border border-white/10 hover:border-[#EAB308]'
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="h-9 px-3 rounded-md text-xs font-bold text-[#C8102E] hover:bg-[#C8102E]/10 whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer ml-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset All
          </button>
        )}
      </div>

      {/* Product Grid */}
      {visibleProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 mt-2">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
                onQuickView={onQuickView}
              />
            ))}
          </div>

          {remaining > 0 && (
            <div className="mt-10 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="h-12 px-8 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white text-xs font-bold tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer tabular-nums"
              >
                LOAD MORE PRODUCTS ({remaining} MORE)
                <ChevronDown className="w-4 h-4" />
              </button>
              <p className="text-xs text-zinc-400 tabular-nums">
                Viewing {visibleProducts.length} of {filteredProducts.length} products
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="my-12 py-16 px-6 text-center bg-white border border-zinc-200 rounded-lg">
          <h3 className="font-display text-2xl font-bold text-[#0B0B0D]">
            No matching products found
          </h3>
          <p className="text-sm text-zinc-500 mt-2 max-w-md mx-auto">
            Try clearing your brand, league, price range, or search filters to view all{' '}
            {products.length} items.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 h-10 px-5 rounded-md bg-[#0B0B0D] hover:bg-[#C8102E] text-white text-xs font-bold tracking-wider inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
};
