import React, { useState } from 'react';
import bookingData from '../../data/booking.json';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';

/** 47. PaymentManagement */
export function PaymentManagement() {
  const { bookings } = useCart();
  const paidCount = bookings.filter((b) => b.paymentStatus === 'paid').length;
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-credit-card-2-front text-primary me-2" />Quản Lý Thanh Toán</h6>
      <div className="text-muted">Đã thanh toán: <strong>{paidCount}</strong> giao dịch · Tổng giao dịch: <strong>{bookings.length}</strong></div>
    </div>
  );
}

/** 48. OnlinePayment */
export function OnlinePayment() {
  return <span className="badge text-bg-success"><i className="bi bi-shield-lock me-1" />Thanh toán trực tuyến bảo mật 3D-Secure</span>;
}

/** 49. PaymentGateway */
export function PaymentGateway() {
  return (
    <div className="d-flex flex-wrap gap-2 small">
      <span className="badge text-bg-primary">VNPay</span>
      <span className="badge text-bg-danger">MoMo</span>
      <span className="badge text-bg-info">ZaloPay</span>
      <span className="badge text-bg-dark">Stripe / Visa</span>
    </div>
  );
}

/** 50. PaymentVerification */
export function PaymentVerification() {
  const [verified, setVerified] = useState(true);
  return (
    <div className="vw-card p-3 small d-flex justify-content-between align-items-center">
      <span>Xác thực chữ ký giao dịch (Webhook Checksum)</span>
      <button className={`btn btn-sm ${verified ? 'btn-success' : 'btn-warning'}`} onClick={() => setVerified(!verified)}>
        {verified ? 'Hợp lệ (SHA-256)' : 'Kiểm tra lại'}
      </button>
    </div>
  );
}

/** 51. TransactionManagement */
export function TransactionManagement() {
  const { bookings } = useCart();
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Lịch Sử Giao Dịch</h6>
      {bookings.slice(0, 4).map((b) => (
        <div key={b.id} className="d-flex justify-content-between border-bottom py-1">
          <span>{b.id} ({b.paymentMethod})</span>
          <strong className="text-primary">{formatPrice(b.totalAmount)}</strong>
        </div>
      ))}
    </div>
  );
}

/** 52. InvoiceManagement */
export function InvoiceManagement() {
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-receipt text-primary me-2" />Quản Lý Hóa Đơn Điện Tử (VAT)</h6>
      {bookingData.invoices.map((inv) => (
        <div key={inv.id} className="d-flex justify-content-between border-bottom py-1">
          <span>{inv.id} — {inv.customer}</span>
          <span>{formatPrice(inv.amount)} <span className="badge text-bg-success">{inv.status}</span></span>
        </div>
      ))}
    </div>
  );
}

/** 53. RefundManagement */
export function RefundManagement() {
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-arrow-counterclockwise text-warning me-2" />Xử Lý Hoàn Tiền</h6>
      {bookingData.refundRequests.map((r) => (
        <div key={r.id} className="d-flex justify-content-between border-bottom py-1">
          <span>{r.bookingId} — {r.customer}</span>
          <span className="badge text-bg-warning">{formatPrice(r.amount)} · {r.status}</span>
        </div>
      ))}
    </div>
  );
}

/** 54. DiscountManagement */
export function DiscountManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1">Chương Trình Chiết Khấu Mùa Cao Điểm</h6>
      <div className="text-muted">Đang kích hoạt: Early Bird (-12%), Flash Sale (-24%), Hội viên Gold (-5%).</div>
    </div>
  );
}

/** 55. CouponManagement */
export function CouponManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Kho Mã Khuyến Mãi (Coupons)</h6>
      {bookingData.coupons.map((c) => (
        <div key={c.code} className="d-flex justify-content-between py-1 border-bottom">
          <code>{c.code}</code><span>{c.title}</span>
        </div>
      ))}
    </div>
  );
}

/** 56. PricingCalculation */
export function PricingCalculation() {
  const { formatPrice } = useLanguage();
  const [adults, setAdults] = useState(2);
  const [unit] = useState(3850000);
  const tax = unit * adults * 0.08;
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Bộ Tính Giá Nhanh (Đã gồm thuế VAT 8%)</h6>
      <div className="d-flex align-items-center gap-2 mb-1">
        <span>Số khách:</span>
        <input type="number" min="1" max="20" value={adults} onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))} className="form-control form-control-sm w-auto" />
      </div>
      <div>Tổng tạm tính (+8% VAT): <strong className="text-primary">{formatPrice(unit * adults + tax)}</strong></div>
    </div>
  );
}
