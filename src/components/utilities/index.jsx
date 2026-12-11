import React, { useState } from 'react';
import productsData from '../../data/product.json';
import destinationData from '../../data/destination.json';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

/** 86. SearchEngine */
export function SearchEngine() {
  const [q, setQ] = useState('');
  const hits = productsData.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()) || p.location.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-search text-primary me-2" />Công Cụ Tìm Kiếm Toàn Hệ Thống</h6>
      <input className="form-control form-control-sm mb-2" placeholder="Tìm tour, khách sạn, vé bay..." value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="small text-muted">Tìm thấy {hits.length} kết quả phù hợp.</div>
    </div>
  );
}

/** 87. RecommendationEngine */
export function RecommendationEngine() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-magic text-primary me-2" />Gợi Ý Thông Minh Cho Bạn</h6>
      <div className="d-grid gap-2">
        {productsData.slice(0, 3).map((p) => (
          <Link key={p.id} to={`/products/${p.id}`} className="text-decoration-none text-reset border rounded p-2 d-flex justify-content-between align-items-center">
            <span className="fw-semibold text-truncate me-2">{p.title}</span>
            <span className="badge text-bg-primary">⭐ {p.rating}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** 88. GoogleMapsIntegration */
export function GoogleMapsIntegration({ lat = 20.9101, lng = 107.1839, place = 'Vịnh Hạ Long' }) {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-pin-map-fill text-danger me-2" />Tích Hợp Bản Đồ — {place}</h6>
      <div className="bg-body-secondary rounded p-3 text-center">
        <div className="fw-semibold">Tọa độ GPS: {lat}, {lng}</div>
        <a
          href={`https://www.google.com/maps?q=${lat},${lng}`}
          target="_blank"
          rel="noreferrer"
          className="btn btn-sm btn-outline-primary mt-2"
        >
          Mở trên Google Maps <i className="bi bi-box-arrow-up-right ms-1" />
        </a>
      </div>
    </div>
  );
}

/** 89. WeatherInformation */
export function WeatherInformation() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-cloud-sun-fill text-warning me-2" />Thời Tiết Điểm Đến</h6>
      <div className="row g-2">
        {destinationData.destinations.slice(0, 4).map((d) => (
          <div key={d.id} className="col-6">
            <div className="border rounded p-2">
              <div className="fw-bold">{d.name}</div>
              <div className="text-primary">{d.avgTemp} · {d.weather}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 90. CurrencyConversion */
export function CurrencyConversion() {
  const { currencies, currency, changeCurrency, formatPrice } = useLanguage();
  const [vnd, setVnd] = useState(5000000);
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-currency-exchange text-success me-2" />Quy Đổi Tiền Tệ Du Lịch</h6>
      <div className="row g-2 align-items-center">
        <div className="col-6">
          <input type="number" className="form-control form-control-sm" value={vnd} onChange={(e) => setVnd(Number(e.target.value))} />
        </div>
        <div className="col-6">
          <select className="form-select form-select-sm" value={currency} onChange={(e) => changeCurrency(e.target.value)}>
            {currencies.map((c) => <option key={c.code} value={c.code}>{c.code}</option>)}
          </select>
        </div>
      </div>
      <div className="mt-2 fw-bold text-primary">Kết quả quy đổi: {formatPrice(vnd)}</div>
    </div>
  );
}

/** 91. TravelItineraryPlanner */
export function TravelItineraryPlanner() {
  const [items, setItems] = useState(['Ngày 1: Bay đến Đà Nẵng & Check-in Mỹ Khê', 'Ngày 2: Bà Nà Hills & Cầu Vàng', 'Ngày 3: Phố cổ Hội An']);
  const [text, setText] = useState('');
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-journal-check text-primary me-2" />Lập Kế Hoạch Lịch Trình Cá Nhân</h6>
      <ul className="list-group list-group-flush mb-2">
        {items.map((it, i) => <li key={i} className="list-group-item bg-transparent px-0 py-1">{it}</li>)}
      </ul>
      <div className="input-group input-group-sm">
        <input className="form-control" placeholder="Thêm hoạt động mới..." value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-primary" onClick={() => { if (text.trim()) { setItems([...items, text.trim()]); setText(''); } }}>Thêm</button>
      </div>
    </div>
  );
}

/** 92. FavoriteManagement */
export function FavoriteManagement() {
  const { currentUser } = useAuth();
  const favCount = currentUser?.wishlist?.length || 0;
  return (
    <div className="vw-card p-3 small d-flex justify-content-between align-items-center">
      <span><i className="bi bi-heart-fill text-danger me-2" />Danh Sách Yêu Thích</span>
      <span className="badge text-bg-danger">{favCount} dịch vụ</span>
    </div>
  );
}

/** 93. TravelInsurance */
export function TravelInsurance() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-umbrella-fill text-info me-2" />Bảo Hiểm Du Lịch Chubb & Liberty</h6>
      <div className="text-muted">Bảo vệ tới 2 tỷ đồng cho rủi ro y tế, trễ chuyến bay và thất lạc hành lý.</div>
    </div>
  );
}

/** 94. APIIntegration */
export function APIIntegration() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-plug-fill text-success me-2" />Cổng Tích Hợp API Đối Tác</h6>
      <div className="d-flex flex-wrap gap-1">
        <span className="badge text-bg-success">Amadeus GDS</span>
        <span className="badge text-bg-success">VNPay Gateway</span>
        <span className="badge text-bg-success">Google Maps API</span>
        <span className="badge text-bg-success">OpenWeather</span>
      </div>
    </div>
  );
}

/** 95. SecurityManagement */
export function SecurityManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-shield-shaded text-primary me-2" />Bảo Mật & An Toàn Hệ Thống</h6>
      <div className="text-muted">Mã hóa TLS 1.3 · Bảo vệ CSRF/XSS · Xác thực 2 lớp (2FA) · Chuẩn PCI-DSS.</div>
    </div>
  );
}
