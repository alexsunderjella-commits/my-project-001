import React, { useState } from 'react';
import operationsData from '../../data/operations.json';
import productsData from '../../data/product.json';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';

/** 37. TransportationManagement */
export function TransportationManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-signpost-split text-primary me-2" />Điều Phối Vận Chuyển Đa Phương Tiện</h6>
      <div className="d-flex flex-wrap gap-2">
        <span className="badge text-bg-primary">Máy bay</span>
        <span className="badge text-bg-info">Tàu hỏa</span>
        <span className="badge text-bg-success">Xe Limousine</span>
        <span className="badge text-bg-warning">Thuê xe tự lái</span>
      </div>
    </div>
  );
}

/** 38. FlightSearch */
export function FlightSearch() {
  const [from, setFrom] = useState('Hà Nội (HAN)');
  const [to, setTo] = useState('Đà Nẵng (DAD)');
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-airplane text-primary me-2" />Tìm Chuyến Bay</h6>
      <div className="row g-2">
        <div className="col-6"><input className="form-control form-control-sm" value={from} onChange={(e) => setFrom(e.target.value)} /></div>
        <div className="col-6"><input className="form-control form-control-sm" value={to} onChange={(e) => setTo(e.target.value)} /></div>
      </div>
    </div>
  );
}

/** 39. FlightBooking */
export function FlightBooking() {
  const { addToCart } = useCart();
  const flight = productsData.find((p) => p.type === 'flight') || productsData[0];
  return <button className="btn btn-sm btn-primary" onClick={() => addToCart(flight)}>Đặt Vé Bay {flight.guideName}</button>;
}

/** 40. BusBooking */
export function BusBooking() {
  const { addToCart } = useCart();
  const item = productsData.find((p) => p.type === 'train_bus') || productsData[0];
  return <button className="btn btn-sm btn-outline-success" onClick={() => addToCart(item)}>Đặt Xe Limousine Hà Nội - Sapa</button>;
}

/** 41. TrainBooking */
export function TrainBooking() {
  const { addToCart } = useCart();
  const item = productsData.find((p) => p.type === 'train_bus') || productsData[0];
  return <button className="btn btn-sm btn-outline-info" onClick={() => addToCart(item)}>Đặt Vé Tàu Hạng Sang Victoria</button>;
}

/** 42. CarRental */
export function CarRental() {
  const { addToCart } = useCart();
  const car = productsData.find((p) => p.type === 'car') || productsData[0];
  return <button className="btn btn-sm btn-outline-warning" onClick={() => addToCart(car)}>Thuê Xe Điện VinFast VF8</button>;
}

/** 43. VehicleManagement */
export function VehicleManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Đội Xe & Phương Tiện Đối Tác</h6>
      {operationsData.transportSchedules.map((t) => (
        <div key={t.id} className="d-flex justify-content-between border-bottom py-1">
          <span>{t.carrier} ({t.code})</span><span className="badge text-bg-light border">{t.seatsLeft} chỗ trống</span>
        </div>
      ))}
    </div>
  );
}

/** 44. TransportSchedule */
export function TransportSchedule() {
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-clock text-primary me-2" />Lịch Trình Khởi Hành Hôm Nay</h6>
      <div className="table-responsive">
        <table className="table table-sm mb-0">
          <thead><tr><th>Hãng</th><th>Tuyến</th><th>Giờ</th><th>Giá</th><th>Trạng thái</th></tr></thead>
          <tbody>
            {operationsData.transportSchedules.map((s) => (
              <tr key={s.id}>
                <td>{s.carrier}</td><td>{s.from} → {s.to}</td><td>{s.departTime}</td>
                <td className="text-primary fw-bold">{formatPrice(s.price)}</td>
                <td><span className="badge text-bg-success">{s.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** 45. TicketManagement */
export function TicketManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-ticket-perforated text-danger me-2" />Quản Lý Vé Điện Tử</h6>
      <p className="text-muted mb-0">Hỗ trợ xuất vé tức thì, đổi giờ bay/tàu và đồng bộ mã QR lên Apple/Google Wallet.</p>
    </div>
  );
}

/** 46. TransportTracking */
export function TransportTracking() {
  return (
    <div className="vw-card p-3 small">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h6 className="fw-bold mb-0"><i className="bi bi-broadcast text-success me-2" />Theo Dõi Chuyến Đi Thời Gian Thực</h6>
        <span className="badge text-bg-success">Live GPS</span>
      </div>
      <div className="progress" style={{ height: 10 }}>
        <div className="progress-bar progress-bar-striped progress-bar-animated" style={{ width: '65%' }} />
      </div>
      <small className="text-muted mt-1 d-block">Chuyến VN163 (HAN → DAD): Đang bay qua vùng trời Vinh — Dự kiến hạ cánh đúng giờ 08:50.</small>
    </div>
  );
}
