import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import productsData from '../data/product.json';
import { BreadcrumbTrail } from '../components/uiFramework';
import { SavedSearchAlertButton } from '../components/searchDiscovery';
import {
  AdvancedFilterSidebar,
  SortResultsDropdown,
  ActiveFilterTagsBar,
  InteractiveGeoMapView,
} from '../components/filteringMap';
import { ProductTypeCard } from '../components/productDisplay';
import { TransportSchedule } from '../components/transportation';

export default function Product() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlType = searchParams.get('type') || 'all';
  const urlQuery = searchParams.get('q') || '';
  const [extraFilters, setExtraFilters] = useState({
    maxPrice: 35000000,
    minStars: 0,
    amenities: [],
    radius: 100,
  });
  const [sortBy, setSortBy] = useState('featured');
  const [showMap, setShowMap] = useState(true);

  const filters = { type: urlType, query: urlQuery, ...extraFilters };

  const setFilters = (nextOrUpdater) => {
    const next = typeof nextOrUpdater === 'function' ? nextOrUpdater(filters) : nextOrUpdater;
    const params = new URLSearchParams();
    if (next.type && next.type !== 'all') params.set('type', next.type);
    if (next.query) params.set('q', next.query);
    setSearchParams(params, { replace: true });
    setExtraFilters({
      maxPrice: next.maxPrice,
      minStars: next.minStars,
      amenities: next.amenities,
      radius: next.radius,
    });
  };

  const filtered = useMemo(() => {
    let list = productsData.filter((p) => {
      if (filters.type !== 'all' && p.type !== filters.type) return false;
      if (filters.query) {
        const q = filters.query.toLowerCase();
        const hit =
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (p.price > filters.maxPrice) return false;
      if (filters.minStars > 0 && p.stars < filters.minStars) return false;
      if (filters.amenities.length > 0) {
        const hasAll = filters.amenities.every((a) => p.amenities.includes(a));
        if (!hasAll) return false;
      }
      return true;
    });

    if (sortBy === 'price_asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating_desc') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [filters, sortBy]);

  const resetFilters = () =>
    setFilters({ type: 'all', query: '', maxPrice: 35000000, minStars: 0, amenities: [], radius: 100 });

  const clearKey = (key) => {
    if (key === 'type') setFilters((f) => ({ ...f, type: 'all' }));
    if (key === 'query') setFilters((f) => ({ ...f, query: '' }));
    if (key === 'minStars') setFilters((f) => ({ ...f, minStars: 0 }));
    if (key === 'amenities') setFilters((f) => ({ ...f, amenities: [] }));
  };

  return (
    <div className="container-xxl py-4 py-lg-5">
      <BreadcrumbTrail items={[{ label: 'Sản phẩm & Dịch vụ du lịch' }]} />

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <div>
          <h2 className="fw-bold mb-1">Danh Mục Dịch Vụ Du Lịch ({filtered.length})</h2>
          <p className="text-muted mb-0">Tour, Khách sạn, Villa, Vé máy bay, Tàu xe, Du thuyền & Combo trọn gói</p>
        </div>
        <div className="d-flex flex-wrap gap-2 align-items-center">
          <input
            className="form-control w-auto"
            placeholder="Lọc nhanh tên/điểm đến..."
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
          />
          <SavedSearchAlertButton query={filters.query} />
          <SortResultsDropdown sortBy={sortBy} onChange={setSortBy} />
          <button className="btn btn-outline-primary" onClick={() => setShowMap(!showMap)}>
            <i className="bi bi-map me-1" />{showMap ? 'Ẩn bản đồ' : 'Hiện bản đồ'}
          </button>
        </div>
      </div>

      <ActiveFilterTagsBar filters={filters} onClearKey={clearKey} />

      <div className="row g-4">
        <div className="col-lg-3">
          <AdvancedFilterSidebar filters={filters} setFilters={setFilters} onReset={resetFilters} />
        </div>
        <div className="col-lg-9">
          {showMap && filtered.length > 0 && <InteractiveGeoMapView products={filtered} />}

          {filtered.length === 0 ? (
            <div className="vw-card p-5 text-center">
              <i className="bi bi-search fs-1 text-muted" />
              <h5 className="mt-2">Không tìm thấy dịch vụ phù hợp</h5>
              <button className="btn btn-primary btn-sm mt-2" onClick={resetFilters}>Xóa bộ lọc</button>
            </div>
          ) : (
            <div className="row g-3">
              {filtered.map((p) => (
                <div key={p.id} className="col-md-6 col-xl-4">
                  <ProductTypeCard product={p} />
                </div>
              ))}
            </div>
          )}

          <div className="mt-4">
            <TransportSchedule />
          </div>
        </div>
      </div>
    </div>
  );
}
