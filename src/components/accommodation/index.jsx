import React, { useState } from 'react';
import productsData from '../../data/product.json';
import operationsData from '../../data/operations.json';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';

const hotels = productsData.filter((p) => p.type === 'hotel' || p.type === 'homestay');

/** 28. HotelManagement */
export function HotelManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-building text-primary me-2" />Quản Lý Khách Sạn & Villa ({hotels.length})</h6>
      {hotels.map((h) => (
        <div key={h.id} className="d-flex justify-content-between border-bottom py-1">
          <span>{h.title}</span><span className="badge text-bg-warning">{h.stars} ⭐</span>
        </div>
      ))}
    </div>
  );
}

/** 29. HotelInformation */
export function HotelInformation({ hotel = hotels[0] }) {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold">{hotel.title}</h6>
      <p className="text-muted mb-1">{hotel.description}</p>
      <div className="d-flex flex-wrap gap-1">{hotel.amenities.map((a) => <span key={a} className="badge text-bg-light border">{a}</span>)}</div>
    </div>
  );
}

/** 30. HotelSearch */
export function HotelSearch({ onFilter }) {
  const [city, setCity] = useState('');
  return (
    <div className="input-group input-group-sm">
      <input className="form-control" placeholder="Tìm khách sạn theo thành phố..." value={city} onChange={(e) => { setCity(e.target.value); onFilter?.(e.target.value); }} />
    </div>
  );
}

/** 31. RoomManagement */
export function RoomManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Quản Lý Hạng Phòng</h6>
      {operationsData.rooms.map((r) => (
        <div key={r.id} className="d-flex justify-content-between py-1 border-bottom">
          <span>{r.name} ({r.size})</span><span className="badge text-bg-primary">Còn {r.available} phòng</span>
        </div>
      ))}
    </div>
  );
}

/** 32. RoomAvailability */
export function RoomAvailability() {
  const total = operationsData.rooms.reduce((s, r) => s + r.available, 0);
  return <span className="badge text-bg-success">Còn trống {total} phòng hôm nay</span>;
}

/** 33. RoomBooking */
export function RoomBooking() {
  const { addToCart } = useCart();
  return (
    <button className="btn btn-sm btn-primary" onClick={() => addToCart(hotels[0])}>
      <i className="bi bi-door-closed me-1" />Đặt Phòng Nhanh ({hotels[0].location})
    </button>
  );
}

/** 34. RoomPricing */
export function RoomPricing() {
  const { formatPrice } = useLanguage();
  return (
    <div className="d-flex flex-wrap gap-2 small">
      {operationsData.rooms.map((r) => (
        <span key={r.id} className="badge text-bg-light border">{r.name}: {formatPrice(r.price)}/đêm</span>
      ))}
    </div>
  );
}

/** 35. CheckInManagement */
export function CheckInManagement() {
  const [checked, setChecked] = useState(false);
  return (
    <div className="vw-card p-3 small d-flex justify-content-between align-items-center">
      <span><i className="bi bi-box-arrow-in-right text-success me-2" />Check-in Online (14:00)</span>
      <button className={`btn btn-sm ${checked ? 'btn-success' : 'btn-outline-success'}`} onClick={() => setChecked(true)}>
        {checked ? 'Đã Check-in' : 'Xác nhận Check-in'}
      </button>
    </div>
  );
}

/** 36. CheckOutManagement */
export function CheckOutManagement() {
  const [done, setDone] = useState(false);
  return (
    <div className="vw-card p-3 small d-flex justify-content-between align-items-center">
      <span><i className="bi bi-box-arrow-right text-warning me-2" />Check-out Express (12:00)</span>
      <button className={`btn btn-sm ${done ? 'btn-secondary' : 'btn-outline-warning'}`} onClick={() => setDone(true)}>
        {done ? 'Đã Trả Phòng' : 'Trả phòng nhanh'}
      </button>
    </div>
  );
}
