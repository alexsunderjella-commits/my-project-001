import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import operationsData from '../../data/operations.json';

/** 138. ItineraryDayTimeline */
export function ItineraryDayTimeline({ itinerary = [] }) {
  return (
    <div className="vw-card p-3 mb-3">
      <h6 className="fw-bold mb-3"><i className="bi bi-calendar2-week text-primary me-2" />Lịch Trình Chi Tiết</h6>
      {itinerary.map((day) => (
        <div key={day.day} className="border-start border-primary border-3 ps-3 mb-3">
          <div className="fw-bold text-primary">Ngày {day.day}: {day.title}</div>
          <ul className="small text-muted mb-0 mt-1">
            {day.activities.map((act, i) => <li key={i}>{act}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** 139. InclusionExclusionList */
export function InclusionExclusionList({ inclusions = [], exclusions = [] }) {
  return (
    <div className="vw-card p-3 mb-3">
      <div className="row g-3">
        <div className="col-md-6">
          <h6 className="fw-bold text-success"><i className="bi bi-check-circle-fill me-2" />Dịch vụ bao gồm</h6>
          <ul className="list-unstyled small mb-0 d-grid gap-1">
            {inclusions.map((inc, i) => <li key={i}><i className="bi bi-check2 text-success me-1" />{inc}</li>)}
          </ul>
        </div>
        <div className="col-md-6">
          <h6 className="fw-bold text-danger"><i className="bi bi-x-circle-fill me-2" />Không bao gồm</h6>
          <ul className="list-unstyled small mb-0 d-grid gap-1">
            {exclusions.map((exc, i) => <li key={i}><i className="bi bi-dash text-danger me-1" />{exc}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** 140. RoomTypeComparisonTable */
export function RoomTypeComparisonTable({ onSelectRoom }) {
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 mb-3">
      <h6 className="fw-bold mb-2"><i className="bi bi-door-open text-primary me-2" />So Sánh Hạng Phòng</h6>
      <div className="table-responsive">
        <table className="table table-sm align-middle mb-0 small">
          <thead>
            <tr><th>Hạng phòng</th><th>Diện tích</th><th>Sức chứa</th><th>Giá/đêm</th><th></th></tr>
          </thead>
          <tbody>
            {operationsData.rooms.map((rm) => (
              <tr key={rm.id}>
                <td className="fw-semibold">{rm.name}</td>
                <td>{rm.size} · {rm.bed}</td>
                <td>{rm.capacity} khách</td>
                <td className="text-primary fw-bold">{formatPrice(rm.price)}</td>
                <td><button className="btn btn-sm btn-outline-primary" onClick={() => onSelectRoom?.(rm)}>Chọn</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** 141. FlightSeatMapSelector */
export function FlightSeatMapSelector({ selectedSeat, onSelectSeat }) {
  const rows = [1, 2, 3, 4];
  const cols = ['A', 'B', 'C', 'D'];
  const occupied = ['1B', '2C', '3A'];
  return (
    <div className="vw-card p-3 mb-3">
      <h6 className="fw-bold mb-2"><i className="bi bi-airplane-engines text-primary me-2" />Chọn Ghế Ngồi ({selectedSeat || 'Chưa chọn'})</h6>
      <div className="d-grid gap-2" style={{ maxWidth: 240 }}>
        {rows.map((r) => (
          <div key={r} className="d-flex gap-2 justify-content-center">
            {cols.map((c) => {
              const seat = `${r}${c}`;
              const isBusy = occupied.includes(seat);
              const isSelected = selectedSeat === seat;
              return (
                <button
                  key={seat}
                  type="button"
                  disabled={isBusy}
                  onClick={() => onSelectSeat?.(seat)}
                  className={`btn btn-sm ${isBusy ? 'btn-secondary' : isSelected ? 'btn-warning fw-bold' : 'btn-outline-primary'}`}
                  style={{ width: 46 }}
                >
                  {seat}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

/** 142. AvailabilityPriceCalendar */
export function AvailabilityPriceCalendar({ basePrice = 3000000, selectedDate, onSelectDate }) {
  const { formatPrice } = useLanguage();
  const dates = [
    { date: '2026-12-24', mult: 1.15 },
    { date: '2026-12-26', mult: 1.0 },
    { date: '2026-12-28', mult: 1.0 },
    { date: '2026-12-31', mult: 1.25 },
  ];
  return (
    <div className="mb-3">
      <label className="form-label small fw-bold">Lịch khởi hành & Giá theo ngày</label>
      <div className="row g-2">
        {dates.map((d) => (
          <div key={d.date} className="col-6">
            <button
              type="button"
              onClick={() => onSelectDate?.(d.date)}
              className={`btn btn-sm w-100 text-start ${selectedDate === d.date ? 'btn-primary' : 'btn-outline-secondary'}`}
            >
              <div className="fw-bold">{d.date}</div>
              <small>{formatPrice(basePrice * d.mult)}</small>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 143. CancellationPolicyBadge */
export function CancellationPolicyBadge({ policy = 'Miễn phí hủy trước 48 giờ' }) {
  return (
    <span className="badge text-bg-success bg-opacity-75 px-3 py-2">
      <i className="bi bi-shield-check me-1" />{policy}
    </span>
  );
}

/** 144. HostProviderProfileCard */
export function HostProviderProfileCard({ name = 'Heritage Cruises', rating = 4.9 }) {
  return (
    <div className="vw-card p-3 mb-3 d-flex align-items-center justify-content-between">
      <div className="d-flex align-items-center gap-2">
        <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style={{ width: 42, height: 42 }}>
          <i className="bi bi-building-check" />
        </div>
        <div>
          <div className="fw-bold small">{name}</div>
          <small className="text-muted">Đối tác xác thực · ⭐ {rating} · Phản hồi 99%</small>
        </div>
      </div>
      <span className="badge text-bg-primary">Verified</span>
    </div>
  );
}

/** 145. SafetyHygieneCertificationBox */
export function SafetyHygieneCertificationBox() {
  return (
    <div className="alert alert-info d-flex align-items-center gap-2 small py-2">
      <i className="bi bi-patch-check-fill fs-5 text-info" />
      <span>Đạt chuẩn an toàn du lịch quốc gia & Bảo hiểm hành khách toàn diện.</span>
    </div>
  );
}

/** 146. GuestCountRoomSelector */
export function GuestCountRoomSelector({ guests, onChange }) {
  const g = guests || { adults: 2, children: 0, rooms: 1 };
  const upd = (k, delta) => onChange({ ...g, [k]: Math.max(k === 'adults' ? 1 : 0, g[k] + delta) });
  return (
    <div className="vw-card p-2 mb-3 small">
      <div className="d-flex justify-content-between align-items-center py-1">
        <span>Người lớn</span>
        <div className="btn-group btn-group-sm">
          <button className="btn btn-outline-secondary" onClick={() => upd('adults', -1)}>-</button>
          <span className="btn btn-light disabled">{g.adults}</span>
          <button className="btn btn-outline-secondary" onClick={() => upd('adults', 1)}>+</button>
        </div>
      </div>
      <div className="d-flex justify-content-between align-items-center py-1">
        <span>Trẻ em</span>
        <div className="btn-group btn-group-sm">
          <button className="btn btn-outline-secondary" onClick={() => upd('children', -1)}>-</button>
          <span className="btn btn-light disabled">{g.children}</span>
          <button className="btn btn-outline-secondary" onClick={() => upd('children', 1)}>+</button>
        </div>
      </div>
    </div>
  );
}

/** 147. TravelCartDrawer */
export function TravelCartDrawer() {
  const { cartItems, drawerOpen, setDrawerOpen, removeFromCart, grandTotal } = useCart();
  const { formatPrice } = useLanguage();
  if (!drawerOpen) return null;

  return (
    <div className="position-fixed top-0 end-0 bottom-0 vw-card rounded-0 p-3 shadow-lg d-flex flex-column" style={{ width: 340, zIndex: 1055 }}>
      <div className="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
        <h6 className="fw-bold mb-0"><i className="bi bi-cart3 me-2 text-primary" />Giỏ Hàng Du Lịch ({cartItems.length})</h6>
        <button type="button" className="btn-close" onClick={() => setDrawerOpen(false)} />
      </div>
      <div className="flex-grow-1 overflow-auto d-grid gap-2 align-content-start">
        {cartItems.length === 0 && <p className="text-muted small text-center my-4">Chưa có dịch vụ nào trong giỏ.</p>}
        {cartItems.map((item) => (
          <div key={item.product.id} className="border rounded p-2 d-flex gap-2 align-items-center">
            <img src={item.product.image} alt={item.product.title} width="54" height="54" className="rounded object-fit-cover" />
            <div className="flex-grow-1 small">
              <div className="fw-semibold text-truncate" style={{ maxWidth: 180 }}>{item.product.title}</div>
              <div className="text-primary fw-bold">{item.quantity} × {formatPrice(item.product.price)}</div>
            </div>
            <button className="btn btn-sm text-danger" onClick={() => removeFromCart(item.product.id)}>
              <i className="bi bi-trash" />
            </button>
          </div>
        ))}
      </div>
      <div className="border-top pt-3">
        <div className="d-flex justify-content-between fw-bold mb-2">
          <span>Tổng cộng:</span>
          <span className="text-primary">{formatPrice(grandTotal)}</span>
        </div>
        <Link to="/cart" onClick={() => setDrawerOpen(false)} className="btn btn-primary w-100">
          Đi tới Giỏ hàng & Thanh toán
        </Link>
      </div>
    </div>
  );
}

/** 148. PassengerDetailsForm */
export function PassengerDetailsForm({ passenger, onChange }) {
  const p = passenger || { fullName: '', phone: '', email: '' };
  return (
    <div className="vw-card p-3 mb-3">
      <h6 className="fw-bold mb-3"><i className="bi bi-person-vcard text-primary me-2" />Thông Tin Hành Khách Liên Hệ</h6>
      <div className="row g-2">
        <div className="col-md-4">
          <input className="form-control form-control-sm" placeholder="Họ và tên" value={p.fullName} onChange={(e) => onChange?.({ ...p, fullName: e.target.value })} />
        </div>
        <div className="col-md-4">
          <input className="form-control form-control-sm" placeholder="Số điện thoại" value={p.phone} onChange={(e) => onChange?.({ ...p, phone: e.target.value })} />
        </div>
        <div className="col-md-4">
          <input className="form-control form-control-sm" placeholder="Email nhận E-Ticket" value={p.email} onChange={(e) => onChange?.({ ...p, email: e.target.value })} />
        </div>
      </div>
    </div>
  );
}

/** 149. PassportVisaInfoInput */
export function PassportVisaInfoInput({ passport, onChange }) {
  const data = passport || { number: '', expiry: '', nationality: 'Việt Nam' };
  return (
    <div className="vw-card p-3 mb-3">
      <h6 className="fw-bold mb-2"><i className="bi bi-passport text-primary me-2" />Hộ Chiếu & Visa (Tour Quốc Tế / Bay)</h6>
      <div className="row g-2">
        <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Số hộ chiếu" value={data.number} onChange={(e) => onChange?.({ ...data, number: e.target.value })} /></div>
        <div className="col-md-4"><input type="date" className="form-control form-control-sm" value={data.expiry} onChange={(e) => onChange?.({ ...data, expiry: e.target.value })} /></div>
        <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Quốc tịch" value={data.nationality} onChange={(e) => onChange?.({ ...data, nationality: e.target.value })} /></div>
      </div>
    </div>
  );
}

/** 150. AddOnInsuranceSelector */
export function AddOnInsuranceSelector({ selectedId, onChange }) {
  const { insurances } = useCart();
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 mb-3">
      <h6 className="fw-bold mb-2"><i className="bi bi-shield-plus text-success me-2" />Bảo Hiểm Du Lịch Mở Rộng</h6>
      {insurances.map((ins) => (
        <div key={ins.id} className="form-check small mb-1">
          <input className="form-check-input" type="radio" name="ins" id={ins.id} checked={selectedId === ins.id} onChange={() => onChange(ins.id)} />
          <label className="form-check-label d-flex justify-content-between w-100" htmlFor={ins.id}>
            <span>{ins.name} ({ins.coverage})</span>
            <strong className="text-primary">+{formatPrice(ins.price)}</strong>
          </label>
        </div>
      ))}
    </div>
  );
}

/** 151. AirportTransferPicker */
export function AirportTransferPicker({ selectedId, onChange }) {
  const { transfers } = useCart();
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 mb-3">
      <h6 className="fw-bold mb-2"><i className="bi bi-car-front text-info me-2" />Dịch Vụ Đưa Đón Sân Bay</h6>
      <select className="form-select form-select-sm" value={selectedId} onChange={(e) => onChange(e.target.value)}>
        {transfers.map((t) => (
          <option key={t.id} value={t.id}>{t.name} (+{formatPrice(t.price)})</option>
        ))}
      </select>
    </div>
  );
}

/** 152. PromoVoucherInputBox */
export function PromoVoucherInputBox() {
  const { applyCouponCode, appliedCoupon, coupons } = useCart();
  const [code, setCode] = useState(appliedCoupon?.code || '');
  const [msg, setMsg] = useState('');

  const handleApply = () => {
    const res = applyCouponCode(code);
    setMsg(res.ok ? `Áp dụng mã ${res.coupon.code} thành công!` : res.message);
  };

  return (
    <div className="mb-3">
      <label className="form-label small fw-bold">Mã giảm giá / Voucher</label>
      <div className="input-group input-group-sm">
        <input className="form-control" placeholder="Nhập WANDER200 hoặc TET2027" value={code} onChange={(e) => setCode(e.target.value)} />
        <button className="btn btn-outline-primary" type="button" onClick={handleApply}>Áp dụng</button>
      </div>
      <div className="d-flex flex-wrap gap-1 mt-1">
        {coupons.map((c) => (
          <button key={c.code} type="button" className="badge bg-info-subtle text-info-emphasis border-0" onClick={() => { setCode(c.code); applyCouponCode(c.code); }}>
            {c.code}
          </button>
        ))}
      </div>
      {msg && <small className="text-success d-block mt-1">{msg}</small>}
    </div>
  );
}

/** 153. PriceBreakdownSummary */
export function PriceBreakdownSummary() {
  const { subtotal, insuranceTotal, transferTotal, discount, grandTotal } = useCart();
  const { formatPrice } = useLanguage();
  return (
    <div className="small d-grid gap-1 mb-3">
      <div className="d-flex justify-content-between"><span>Tạm tính dịch vụ</span><span>{formatPrice(subtotal)}</span></div>
      <div className="d-flex justify-content-between"><span>Bảo hiểm du lịch</span><span>{formatPrice(insuranceTotal)}</span></div>
      <div className="d-flex justify-content-between"><span>Đưa đón sân bay</span><span>{formatPrice(transferTotal)}</span></div>
      <div className="d-flex justify-content-between text-success"><span>Giảm giá Voucher</span><span>-{formatPrice(discount)}</span></div>
      <hr className="my-1" />
      <div className="d-flex justify-content-between fw-bold fs-6 text-primary">
        <span>Tổng thanh toán</span><span>{formatPrice(grandTotal)}</span>
      </div>
    </div>
  );
}

/** 154. PaymentGatewaySelector */
export function PaymentGatewaySelector({ method, onChange }) {
  const methods = [
    { id: 'VNPay QR', label: 'VNPay QR (Giảm thêm 50K)', icon: 'bi-qr-code-scan' },
    { id: 'MoMo', label: 'Ví điện tử MoMo', icon: 'bi-wallet2' },
    { id: 'Visa / Mastercard', label: 'Thẻ quốc tế Visa / Master / JCB', icon: 'bi-credit-card' },
    { id: 'Chuyển khoản 24/7', label: 'Chuyển khoản ngân hàng VietQR', icon: 'bi-bank' },
  ];
  return (
    <div className="mb-3">
      <div className="fw-bold small mb-2">Phương thức thanh toán</div>
      <div className="d-grid gap-2">
        {methods.map((m) => (
          <label key={m.id} className={`border rounded p-2 small d-flex align-items-center gap-2 ${method === m.id ? 'border-primary bg-primary-subtle' : ''}`} role="button">
            <input type="radio" name="payMethod" checked={method === m.id} onChange={() => onChange(m.id)} />
            <i className={`bi ${m.icon} text-primary`} />
            <span>{m.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

/** 155. BookingConfirmationReceipt */
export function BookingConfirmationReceipt({ booking }) {
  const { formatPrice } = useLanguage();
  if (!booking) return null;
  return (
    <div className="vw-card p-4 border-success border-2">
      <div className="text-center mb-3">
        <i className="bi bi-check-circle-fill text-success display-4" />
        <h4 className="fw-bold mt-2">Đặt Dịch Vụ Thành Công!</h4>
        <p className="text-muted small mb-0">Mã đặt chỗ: <strong>{booking.id}</strong> · E-Ticket: <span className="badge text-bg-primary">{booking.eTicketCode}</span></p>
      </div>
      <div className="border-top pt-3 small d-grid gap-1">
        <div><strong>Dịch vụ:</strong> {booking.productTitle}</div>
        <div><strong>Ngày khởi hành:</strong> {booking.travelDate}</div>
        <div><strong>Thanh toán:</strong> {booking.paymentMethod} — <span className="text-primary fw-bold">{formatPrice(booking.totalAmount)}</span></div>
      </div>
      <div className="mt-3 text-center">
        <Link to="/account" className="btn btn-sm btn-primary">Mở Ví Vé QR Trong Tài Khoản</Link>
      </div>
    </div>
  );
}
