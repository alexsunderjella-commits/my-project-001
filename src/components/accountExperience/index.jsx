import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import productsData from '../../data/product.json';
import { UserLogin, UserRegistration, SocialLogin } from '../user';

/** 156. UserAuthModal */
export function UserAuthModal() {
  const { authModalOpen, setAuthModalOpen } = useAuth();
  const [tab, setTab] = useState('login');
  if (!authModalOpen) return null;

  return (
    <div className="modal d-block bg-dark bg-opacity-50" tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content vw-card">
          <div className="modal-header">
            <h5 className="modal-title fw-bold">{tab === 'login' ? 'Đăng nhập VietWander' : 'Đăng ký thành viên'}</h5>
            <button type="button" className="btn-close" onClick={() => setAuthModalOpen(false)} />
          </div>
          <div className="modal-body">
            <div className="btn-group w-100 mb-3">
              <button className={`btn btn-sm ${tab === 'login' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setTab('login')}>Đăng nhập</button>
              <button className={`btn btn-sm ${tab === 'register' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setTab('register')}>Đăng ký</button>
            </div>
            {tab === 'login' ? <UserLogin onSuccess={() => setAuthModalOpen(false)} /> : <UserRegistration onSuccess={() => setAuthModalOpen(false)} />}
            <hr />
            <SocialLogin onSuccess={() => setAuthModalOpen(false)} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** 157. TwoFactorVerifyPrompt */
export function TwoFactorVerifyPrompt() {
  const [otp, setOtp] = useState('482910');
  const [verified, setVerified] = useState(false);
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-shield-lock-fill text-primary me-2" />Xác Thực 2 Lớp (2FA OTP)</h6>
      <div className="input-group input-group-sm">
        <input className="form-control" value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={6} />
        <button className="btn btn-primary" onClick={() => setVerified(true)}>Xác minh</button>
      </div>
      {verified && <small className="text-success mt-1 d-block">Xác minh OTP hợp lệ!</small>}
    </div>
  );
}

/** 158. TravelerProfileSettings */
export function TravelerProfileSettings() {
  const { currentUser, updateProfile } = useAuth();
  const [name, setName] = useState(currentUser?.fullName || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [saved, setSaved] = useState(false);

  if (!currentUser) return null;
  const save = (e) => {
    e.preventDefault();
    updateProfile({ fullName: name, phone });
    setSaved(true);
  };
  return (
    <form onSubmit={save} className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-gear text-primary me-2" />Cài Đặt Hồ Sơ Du Lịch</h6>
      <div className="row g-2">
        <div className="col-md-6"><input className="form-control form-control-sm" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div className="col-md-6"><input className="form-control form-control-sm" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
      </div>
      <button className="btn btn-sm btn-primary mt-2">Lưu thay đổi</button>
      {saved && <span className="text-success ms-2">Đã lưu!</span>}
    </form>
  );
}

/** 159. SavedTravelersList */
export function SavedTravelersList() {
  const { currentUser } = useAuth();
  const list = currentUser?.savedTravelers || [];
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-people text-info me-2" />Hành Khách Đã Lưu ({list.length})</h6>
      {list.length === 0 ? <span className="text-muted">Chưa có hành khách đi cùng.</span> : (
        <ul className="list-unstyled mb-0 d-grid gap-1">
          {list.map((t) => (
            <li key={t.id} className="border-bottom pb-1 d-flex justify-content-between">
              <span><strong>{t.name}</strong> ({t.nationality})</span>
              <code>HC: {t.passport}</code>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** 160. MyBookingsDashboard */
export function MyBookingsDashboard() {
  const { bookings } = useCart();
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-suitcase-lg text-primary me-2" />Lịch Sử Đặt Chỗ Của Tôi ({bookings.length})</h6>
      <div className="table-responsive">
        <table className="table table-sm align-middle mb-0">
          <thead><tr><th>Mã Đơn</th><th>Dịch Vụ</th><th>Ngày Đi</th><th>Tổng Tiền</th><th>Trạng Thái</th></tr></thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td><strong>{b.id}</strong></td>
                <td>{b.productTitle}</td>
                <td>{b.travelDate}</td>
                <td className="text-primary fw-bold">{formatPrice(b.totalAmount)}</td>
                <td><span className={`badge ${b.bookingStatus === 'confirmed' ? 'text-bg-success' : 'text-bg-warning'}`}>{b.bookingStatus}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** 161. ETicketQRWallet */
export function ETicketQRWallet() {
  const { bookings } = useCart();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-qr-code text-primary me-2" />Ví Vé Điện Tử E-Ticket QR</h6>
      <div className="row g-2">
        {bookings.slice(0, 2).map((b) => (
          <div key={b.id} className="col-md-6">
            <div className="border rounded p-2 d-flex align-items-center gap-3">
              <div className="bg-white text-dark p-2 rounded border text-center">
                <i className="bi bi-qr-code-scan fs-2" />
              </div>
              <div>
                <div className="fw-bold text-primary">{b.eTicketCode}</div>
                <div className="text-truncate" style={{ maxWidth: 180 }}>{b.productTitle}</div>
                <small className="text-muted">Ngày: {b.travelDate}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 162. WishlistCollectionBoard */
export function WishlistCollectionBoard() {
  const { currentUser, toggleWishlist } = useAuth();
  const favs = productsData.filter((p) => currentUser?.wishlist?.includes(p.id));
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-heart-fill text-danger me-2" />Bộ Sưu Tập Yêu Thích ({favs.length})</h6>
      <div className="d-grid gap-2">
        {favs.map((p) => (
          <div key={p.id} className="d-flex justify-content-between align-items-center border-bottom pb-1">
            <span>{p.title}</span>
            <button className="btn btn-sm btn-outline-danger py-0" onClick={() => toggleWishlist(p.id)}>Bỏ thích</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 163. LoyaltyTierProgressBar */
export function LoyaltyTierProgressBar() {
  const { currentUser } = useAuth();
  if (!currentUser) return null;
  const pct = Math.min(100, Math.round((currentUser.points / Math.max(1, currentUser.nextTierPoints)) * 100));
  return (
    <div className="vw-card p-3 small">
      <div className="d-flex justify-content-between mb-1">
        <span className="fw-bold"><i className="bi bi-award-fill text-warning me-1" />Hạng: {currentUser.tier}</span>
        <span className="text-primary fw-bold">{currentUser.points.toLocaleString()} / {currentUser.nextTierPoints.toLocaleString()} điểm</span>
      </div>
      <div className="progress" style={{ height: 10 }}>
        <div className="progress-bar bg-warning" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/** 164. PointsRedemptionCatalog */
export function PointsRedemptionCatalog() {
  const [redeemed, setRedeemed] = useState('');
  const rewards = [
    { id: 'RW-1', name: 'Voucher giảm 200.000₫', pts: 2000 },
    { id: 'RW-2', name: 'Nâng hạng phòng Resort miễn phí', pts: 5000 },
    { id: 'RW-3', name: 'Phòng chờ Thương gia Sân bay', pts: 3500 },
  ];
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-gift text-danger me-2" />Đổi Điểm Thưởng</h6>
      {rewards.map((r) => (
        <div key={r.id} className="d-flex justify-content-between align-items-center border-bottom py-1">
          <span>{r.name} ({r.pts} điểm)</span>
          <button className="btn btn-sm btn-outline-primary py-0" onClick={() => setRedeemed(r.name)}>Đổi ngay</button>
        </div>
      ))}
      {redeemed && <small className="text-success d-block mt-1">Đã đổi quà: {redeemed}!</small>}
    </div>
  );
}

/** 165. ReferralInviteWidget */
export function ReferralInviteWidget() {
  const [copied, setCopied] = useState(false);
  const code = 'VIETWANDER-2026';
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-share text-success me-2" />Mời Bạn Bè Nhận 300.000₫</h6>
      <div className="input-group input-group-sm mt-2">
        <input className="form-control" readOnly value={code} />
        <button className="btn btn-success" onClick={() => { navigator.clipboard?.writeText(code); setCopied(true); }}>
          {copied ? 'Đã chép' : 'Sao chép mã'}
        </button>
      </div>
    </div>
  );
}
