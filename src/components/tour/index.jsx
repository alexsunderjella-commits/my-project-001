import React, { useState } from 'react';
import productsData from '../../data/product.json';
import operationsData from '../../data/operations.json';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';

const tours = productsData.filter((p) => p.type === 'tour' || p.type === 'cruise' || p.type === 'combo');

/** 18. TourManagement */
export function TourManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-map-fill text-primary me-2" />Quản Lý Danh Mục Tour ({tours.length})</h6>
      <ul className="list-group list-group-flush">
        {tours.map((t) => (
          <li key={t.id} className="list-group-item bg-transparent px-0 d-flex justify-content-between">
            <span>{t.title}</span><span className="badge text-bg-success">{t.availableSlots} chỗ</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 19. TourInformation */
export function TourInformation({ tour = tours[0] }) {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold">{tour.title}</h6>
      <p className="text-muted mb-1">{tour.description}</p>
      <span className="badge text-bg-info">Khởi hành: {tour.departure} · {tour.duration}</span>
    </div>
  );
}

/** 20. TourSearch */
export function TourSearch({ onPick }) {
  const [kw, setKw] = useState('');
  const list = tours.filter((t) => t.title.toLowerCase().includes(kw.toLowerCase()));
  return (
    <div className="vw-card p-3 small">
      <input className="form-control form-control-sm mb-2" placeholder="Tìm nhanh tour..." value={kw} onChange={(e) => setKw(e.target.value)} />
      {list.map((t) => (
        <div key={t.id} className="d-flex justify-content-between align-items-center py-1 border-bottom">
          <span className="text-truncate me-2">{t.title}</span>
          <button className="btn btn-sm btn-outline-primary py-0" onClick={() => onPick?.(t)}>Chọn</button>
        </div>
      ))}
    </div>
  );
}

/** 21. TourCategory */
export function TourCategory({ active, onChange }) {
  const cats = ['Tất cả', 'Tour Biển Đảo', 'Tour Quốc Tế', 'Du Thuyền Quốc Tế', 'Combo Tiết Kiệm'];
  return (
    <div className="d-flex flex-wrap gap-1">
      {cats.map((c) => <button key={c} className={`btn btn-sm ${active === c ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => onChange?.(c)}>{c}</button>)}
    </div>
  );
}

/** 22. TourSchedule */
export function TourSchedule({ tour = tours[0] }) {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Lịch Khởi Hành Tour</h6>
      {tour.itinerary?.map((d) => <div key={d.day} className="mb-1"><strong>Ngày {d.day}:</strong> {d.title}</div>)}
    </div>
  );
}

/** 23. TourBooking */
export function TourBooking({ tour = tours[0] }) {
  const { addToCart } = useCart();
  const [date, setDate] = useState('2026-12-26');
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Đặt Nhanh Tour: {tour.location}</h6>
      <div className="d-flex gap-2">
        <input type="date" className="form-control form-control-sm" value={date} onChange={(e) => setDate(e.target.value)} />
        <button className="btn btn-sm btn-primary text-nowrap" onClick={() => addToCart(tour, { travelDate: date })}>Đặt Tour</button>
      </div>
    </div>
  );
}

/** 24. TourAvailability */
export function TourAvailability({ tour = tours[0] }) {
  return (
    <div className="alert alert-success py-2 small mb-0">
      <i className="bi bi-check-circle me-1" />Còn <strong>{tour.availableSlots}</strong> suất nhận khách cho đợt khởi hành kế tiếp.
    </div>
  );
}

/** 25. TourPricing */
export function TourPricing({ tour = tours[0] }) {
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 small d-flex justify-content-between align-items-center">
      <span>Giá người lớn: <strong className="text-primary">{formatPrice(tour.price)}</strong></span>
      <span>Trẻ em (75%): <strong>{formatPrice(tour.price * 0.75)}</strong></span>
    </div>
  );
}

/** 26. TourGuideManagement */
export function TourGuideManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-person-badge text-info me-2" />Đội Ngũ Hướng Dẫn Viên</h6>
      {operationsData.tourGuides.map((g) => (
        <div key={g.id} className="d-flex justify-content-between border-bottom py-1">
          <span><strong>{g.name}</strong> ({g.languages.join(', ')})</span>
          <span className="badge text-bg-info">⭐ {g.rating} · {g.status}</span>
        </div>
      ))}
    </div>
  );
}

/** 27. TourCancellation */
export function TourCancellation() {
  const [cancelled, setCancelled] = useState(false);
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Hủy Tour & Chính Sách Hoàn Tiền</h6>
      <button className="btn btn-sm btn-outline-danger" onClick={() => setCancelled(true)} disabled={cancelled}>
        {cancelled ? 'Đã gửi yêu cầu hủy tour' : 'Yêu cầu hủy tour mẫu'}
      </button>
    </div>
  );
}
