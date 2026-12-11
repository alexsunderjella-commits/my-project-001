import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { BreadcrumbTrail } from '../components/uiFramework';
import {
  PassengerDetailsForm,
  PassportVisaInfoInput,
  AddOnInsuranceSelector,
  AirportTransferPicker,
  PromoVoucherInputBox,
  PriceBreakdownSummary,
  PaymentGatewaySelector,
  BookingConfirmationReceipt,
} from '../components/bookingCheckout';
import { OnlinePayment, PaymentVerification } from '../components/payment';

export default function Cart() {
  const { cartItems, removeFromCart, updateCartQty, updateCartOption, checkout } = useCart();
  const { currentUser } = useAuth();
  const { formatPrice } = useLanguage();

  const [passenger, setPassenger] = useState({
    fullName: currentUser?.fullName || 'Nguyễn Minh Anh',
    phone: currentUser?.phone || '0905 123 456',
    email: currentUser?.email || 'minhanh@vietwander.vn',
  });
  const [passport, setPassport] = useState({ number: 'C8829104', expiry: '2030-05-12', nationality: 'Việt Nam' });
  const [paymentMethod, setPaymentMethod] = useState('VNPay QR');
  const [receipt, setReceipt] = useState(null);

  const handleCheckout = () => {
    const res = checkout(paymentMethod, currentUser?.id || 'USR-001');
    if (res) setReceipt(res);
  };

  return (
    <div className="container-xxl py-4 py-lg-5">
      <BreadcrumbTrail items={[{ label: 'Giỏ hàng & Thanh toán' }]} />
      <h2 className="fw-bold mb-4"><i className="bi bi-cart3 text-primary me-2" />Giỏ Hàng & Đặt Chỗ Du Lịch</h2>

      {receipt && (
        <div className="mb-4">
          <BookingConfirmationReceipt booking={receipt} />
        </div>
      )}

      {cartItems.length === 0 ? (
        <div className="vw-card p-5 text-center">
          <i className="bi bi-bag-x fs-1 text-muted" />
          <h5 className="mt-2">Giỏ hàng của bạn đang trống</h5>
          <Link to="/products" className="btn btn-primary mt-2">Khám phá tour & khách sạn ngay</Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="vw-card p-3 mb-3 d-grid gap-3">
              {cartItems.map((item) => (
                <div key={item.product.id} className="border-bottom pb-3">
                  <div className="d-flex flex-column flex-sm-row gap-3 align-items-sm-center">
                    <img src={item.product.image} alt={item.product.title} width="100" height="75" className="rounded object-fit-cover" />
                    <div className="flex-grow-1">
                      <Link to={`/products/${item.product.id}`} className="fw-bold text-decoration-none text-reset">
                        {item.product.title}
                      </Link>
                      <div className="small text-muted">Ngày khởi hành: {item.travelDate} · {item.product.location}</div>
                      <div className="text-primary fw-bold mt-1">{formatPrice(item.product.price)} / khách</div>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <div className="btn-group btn-group-sm">
                        <button className="btn btn-outline-secondary" onClick={() => updateCartQty(item.product.id, -1)}>-</button>
                        <span className="btn btn-light disabled">{item.quantity}</span>
                        <button className="btn btn-outline-secondary" onClick={() => updateCartQty(item.product.id, 1)}>+</button>
                      </div>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(item.product.id)}>
                        <i className="bi bi-trash" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <PassengerDetailsForm passenger={passenger} onChange={setPassenger} />
            <PassportVisaInfoInput passport={passport} onChange={setPassport} />
            <AddOnInsuranceSelector
              selectedId={cartItems[0]?.insuranceId}
              onChange={(id) => updateCartOption(cartItems[0].product.id, { insuranceId: id })}
            />
            <AirportTransferPicker
              selectedId={cartItems[0]?.transferId}
              onChange={(id) => updateCartOption(cartItems[0].product.id, { transferId: id })}
            />
            <PaymentVerification />
          </div>

          <div className="col-lg-4">
            <div className="vw-card p-3 vw-sticky-sidebar">
              <div className="mb-2"><OnlinePayment /></div>
              <PromoVoucherInputBox />
              <PriceBreakdownSummary />
              <PaymentGatewaySelector method={paymentMethod} onChange={setPaymentMethod} />
              <button className="btn btn-primary w-100 fw-bold py-2" onClick={handleCheckout}>
                <i className="bi bi-lock-fill me-2" />Xác Nhận & Thanh Toán Ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
