import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

/** 117. PriceRangeSliderFilter */
export function PriceRangeSliderFilter({ maxPrice, onChange }) {
  const { formatPrice } = useLanguage();
  return (
    <div className="mb-3">
      <label className="form-label fw-semibold small d-flex justify-content-between">
        <span>Ngân sách tối đa</span>
        <span className="text-primary">{formatPrice(maxPrice)}</span>
      </label>
      <input
        type="range"
        className="form-range"
        min="1000000"
        max="35000000"
        step="500000"
        value={maxPrice}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

/** 118. StarRatingCheckboxGroup */
export function StarRatingCheckboxGroup({ minStars, onChange }) {
  return (
    <div className="mb-3">
      <div className="fw-semibold small mb-2">Hạng sao tối thiểu</div>
      {[5, 4, 3].map((star) => (
        <div key={star} className="form-check small">
          <input
            className="form-check-input"
            type="radio"
            name="starFilter"
            id={`star-${star}`}
            checked={minStars === star}
            onChange={() => onChange(star)}
          />
          <label className="form-check-label" htmlFor={`star-${star}`}>
            {'⭐'.repeat(star)} ({star} sao trở lên)
          </label>
        </div>
      ))}
      <div className="form-check small">
        <input
          className="form-check-input"
          type="radio"
          name="starFilter"
          id="star-0"
          checked={minStars === 0}
          onChange={() => onChange(0)}
        />
        <label className="form-check-label" htmlFor="star-0">Tất cả hạng sao</label>
      </div>
    </div>
  );
}

/** 119. AmenityIconFilterChips */
export function AmenityIconFilterChips({ selectedAmenities = [], onToggle }) {
  const amenities = ['Wifi miễn phí', 'Buffet sáng', 'Hồ bơi vô cực', 'Đưa đón sân bay', 'Kayak'];
  return (
    <div className="mb-3">
      <div className="fw-semibold small mb-2">Tiện ích nổi bật</div>
      <div className="d-flex flex-wrap gap-1">
        {amenities.map((a) => {
          const active = selectedAmenities.includes(a);
          return (
            <button
              key={a}
              type="button"
              onClick={() => onToggle(a)}
              className={`btn btn-xs btn-sm rounded-pill ${active ? 'btn-primary' : 'btn-outline-secondary'}`}
              style={{ fontSize: '0.75rem' }}
            >
              {a}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** 125. DistanceRadiusSelector */
export function DistanceRadiusSelector({ radius, onChange }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-semibold small">Bán kính từ trung tâm ({radius} km)</label>
      <select className="form-select form-select-sm" value={radius} onChange={(e) => onChange(Number(e.target.value))}>
        <option value={3}>Trong vòng 3 km</option>
        <option value={10}>Trong vòng 10 km</option>
        <option value={25}>Trong vòng 25 km</option>
        <option value={100}>Toàn khu vực</option>
      </select>
    </div>
  );
}

/** 116. AdvancedFilterSidebar */
export function AdvancedFilterSidebar({ filters, setFilters, onReset }) {
  const toggleAmenity = (am) => {
    const exists = filters.amenities.includes(am);
    setFilters({
      ...filters,
      amenities: exists ? filters.amenities.filter((x) => x !== am) : [...filters.amenities, am],
    });
  };
  return (
    <aside className="vw-card p-3 vw-sticky-sidebar">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="fw-bold mb-0"><i className="bi bi-funnel me-2 text-primary" />Bộ Lọc Nâng Cao</h6>
        <button className="btn btn-sm btn-link text-decoration-none p-0" onClick={onReset}>Đặt lại</button>
      </div>
      <div className="mb-3">
        <label className="form-label fw-semibold small">Loại dịch vụ</label>
        <select
          className="form-select form-select-sm"
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        >
          <option value="all">Tất cả dịch vụ</option>
          <option value="tour">Tour Du Lịch</option>
          <option value="hotel">Khách Sạn & Resort</option>
          <option value="homestay">Homestay & Villa</option>
          <option value="flight">Vé Máy Bay</option>
          <option value="train_bus">Tàu Hỏa & Xe Khách</option>
          <option value="car">Thuê Xe</option>
          <option value="activity">Vé Tham Quan</option>
          <option value="cruise">Du Thuyền Quốc Tế</option>
          <option value="combo">Combo Tiết Kiệm</option>
        </select>
      </div>
      <PriceRangeSliderFilter maxPrice={filters.maxPrice} onChange={(val) => setFilters({ ...filters, maxPrice: val })} />
      <StarRatingCheckboxGroup minStars={filters.minStars} onChange={(val) => setFilters({ ...filters, minStars: val })} />
      <AmenityIconFilterChips selectedAmenities={filters.amenities} onToggle={toggleAmenity} />
      <DistanceRadiusSelector radius={filters.radius} onChange={(val) => setFilters({ ...filters, radius: val })} />
    </aside>
  );
}

/** 120. SortResultsDropdown */
export function SortResultsDropdown({ sortBy, onChange }) {
  return (
    <select className="form-select form-select-sm w-auto" value={sortBy} onChange={(e) => onChange(e.target.value)}>
      <option value="featured">Sắp xếp: Phổ biến nhất</option>
      <option value="price_asc">Giá: Thấp → Cao</option>
      <option value="price_desc">Giá: Cao → Thấp</option>
      <option value="rating_desc">Đánh giá cao nhất</option>
    </select>
  );
}

/** 121. ActiveFilterTagsBar */
export function ActiveFilterTagsBar({ filters, onClearKey }) {
  const tags = [];
  if (filters.type && filters.type !== 'all') tags.push({ key: 'type', label: `Loại: ${filters.type}` });
  if (filters.query) tags.push({ key: 'query', label: `Từ khóa: "${filters.query}"` });
  if (filters.minStars > 0) tags.push({ key: 'minStars', label: `${filters.minStars}+ sao` });
  if (filters.amenities?.length) tags.push({ key: 'amenities', label: `${filters.amenities.length} tiện ích` });
  if (tags.length === 0) return null;

  return (
    <div className="d-flex flex-wrap gap-2 mb-3">
      {tags.map((t) => (
        <span key={t.key} className="badge text-bg-primary d-inline-flex align-items-center gap-1 px-3 py-2">
          {t.label}
          <button type="button" className="btn-close btn-close-white ms-1" style={{ fontSize: '0.55rem' }} onClick={() => onClearKey(t.key)} />
        </span>
      ))}
    </div>
  );
}

/** 123. MapPricePinMarker */
export function MapPricePinMarker({ product, active, onClick }) {
  const { formatPrice } = useLanguage();
  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn btn-sm rounded-pill shadow-sm ${active ? 'btn-warning fw-bold text-dark' : 'btn-primary'}`}
    >
      <i className="bi bi-geo-alt-fill me-1" />
      {product.location.split(',')[0]} · {formatPrice(product.price)}
    </button>
  );
}

/** 124. MapClusterBubble */
export function MapClusterBubble({ count, area }) {
  return (
    <span className="badge rounded-pill text-bg-info p-2 shadow-sm">
      <i className="bi bi-layers-fill me-1" />{area}: {count} dịch vụ
    </span>
  );
}

/** 122. InteractiveGeoMapView */
export function InteractiveGeoMapView({ products = [], onSelectProduct }) {
  const [selectedId, setSelectedId] = React.useState(products[0]?.id);
  const activeProduct = products.find((p) => p.id === selectedId) || products[0];

  return (
    <div className="vw-map-canvas p-3 mb-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h6 className="fw-bold mb-0"><i className="bi bi-map-fill text-primary me-2" />Bản Đồ Giá & Vị Trí Dịch Vụ</h6>
          <small className="text-muted">Nhấp vào ghim giá để xem chi tiết tọa độ</small>
        </div>
        <div className="d-flex gap-2">
          <MapClusterBubble area="Việt Nam" count={products.length} />
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 mb-3">
        {products.slice(0, 6).map((p) => (
          <MapPricePinMarker
            key={p.id}
            product={p}
            active={activeProduct?.id === p.id}
            onClick={() => {
              setSelectedId(p.id);
              onSelectProduct?.(p);
            }}
          />
        ))}
      </div>

      {activeProduct && (
        <div className="vw-card p-2 d-flex align-items-center gap-3">
          <img src={activeProduct.image} alt={activeProduct.title} width="64" height="64" className="rounded object-fit-cover" />
          <div className="flex-grow-1">
            <div className="fw-bold small">{activeProduct.title}</div>
            <small className="text-muted">
              Lat: {activeProduct.coordinates?.lat} · Lng: {activeProduct.coordinates?.lng} · ⭐ {activeProduct.rating}
            </small>
          </div>
        </div>
      )}
    </div>
  );
}
