import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import { products, categories } from '../data/products';
import './Shop.css';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'discount', label: 'Biggest Discount' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState('featured');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, [query, category, sort]);

  useEffect(() => {
    const c = searchParams.get('category');
    if (c) setCategory(c);
  }, [searchParams]);

  const selectCategory = (c) => {
    setCategory(c);
    if (c === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', c);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== 'All') {
      list = list.filter((p) => p.category === category);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'discount': list.sort((a, b) => b.discount - a.discount); break;
      default: list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return list;
  }, [category, query, sort]);

  return (
    <div className="shop">
      <section className="page-header">
        <div className="container">
          <span className="chip">Marketplace</span>
          <h1 className="page-header-title">Shop Gear</h1>
          <p className="page-header-subtitle">
            Browse {products.length} premium products across {categories.length} categories.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Toolbar */}
          <div className="shop-toolbar glass">
            <div className="shop-search">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" className="shop-search-icon">
                <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm10 2l-4.3-4.3" />
              </svg>
              <input
                type="search"
                className="shop-search-input"
                placeholder="Search products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search products"
              />
            </div>
            <div className="shop-sort">
              <label htmlFor="sort" className="shop-sort-label">Sort by</label>
              <select
                id="sort"
                className="select shop-sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Categories */}
          <div className="shop-categories" role="tablist" aria-label="Filter by category">
            <button
              type="button"
              className={`shop-cat-chip ${category === 'All' ? 'active' : ''}`}
              onClick={() => selectCategory('All')}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`shop-cat-chip ${category === c.name ? 'active' : ''}`}
                onClick={() => selectCategory(c.name)}
              >
                <span aria-hidden="true">{c.icon}</span> {c.name}
              </button>
            ))}
          </div>

          <div className="shop-results">
            <span className="shop-results-count">
              {loading ? 'Loading...' : `${filtered.length} product${filtered.length !== 1 ? 's' : ''}`}
            </span>
          </div>

          <ProductGrid products={filtered} loading={loading} />
        </div>
      </section>
    </div>
  );
}
