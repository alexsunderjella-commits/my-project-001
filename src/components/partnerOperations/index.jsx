import React, { useState } from 'react';
import operationsData from '../../data/operations.json';
import { useLanguage } from '../../context/LanguageContext';

/** 176. PartnerOnboardingWizard */
export function PartnerOnboardingWizard() {
  const [step, setStep] = useState(1);
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-building-add text-primary me-2" />Đăng Ký Đối Tác Mới (Bước {step}/3)</h6>
      <div className="progress mb-2" style={{ height: 6 }}>
        <div className="progress-bar" style={{ width: `${(step / 3) * 100}%` }} />
      </div>
      <div className="mb-2 text-muted">
        {step === 1 && 'Bước 1: Nhập thông tin doanh nghiệp lữ hành / khách sạn.'}
        {step === 2 && 'Bước 2: Tải lên Giấy phép kinh doanh & Tài khoản ngân hàng.'}
        {step === 3 && 'Bước 3: Hoàn tất! Hồ sơ đã sẵn sàng duyệt trong 24h.'}
      </div>
      <div className="d-flex gap-2">
        <button className="btn btn-sm btn-outline-secondary" disabled={step === 1} onClick={() => setStep(step - 1)}>Quay lại</button>
        <button className="btn btn-sm btn-primary" onClick={() => setStep(step < 3 ? step + 1 : 1)}>{step < 3 ? 'Tiếp tục' : 'Làm lại'}</button>
      </div>
    </div>
  );
}

/** 177. InventoryQuotaManager */
export function InventoryQuotaManager() {
  const [quota, setQuota] = useState(14);
  return (
    <div className="vw-card p-3 small d-flex justify-content-between align-items-center">
      <span><i className="bi bi-box-seam text-primary me-2" />Tồn kho cabin Hạ Long hôm nay: <strong>{quota}</strong></span>
      <div className="btn-group btn-group-sm">
        <button className="btn btn-outline-secondary" onClick={() => setQuota(Math.max(0, quota - 1))}>-1</button>
        <button className="btn btn-outline-primary" onClick={() => setQuota(quota + 1)}>+1</button>
      </div>
    </div>
  );
}

/** 178. DynamicPricingRuleEditor */
export function DynamicPricingRuleEditor() {
  const [rules, setRules] = useState(operationsData.pricingRules);
  const toggle = (id) => setRules((prev) => prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-sliders text-warning me-2" />Quy Tắc Giá Động (Dynamic Pricing)</h6>
      {rules.map((r) => (
        <div key={r.id} className="d-flex justify-content-between align-items-center border-bottom py-1">
          <span>{r.name} (<strong className="text-primary">{r.adjustment}</strong>)</span>
          <input type="checkbox" className="form-check-input" checked={r.active} onChange={() => toggle(r.id)} />
        </div>
      ))}
    </div>
  );
}

/** 179. BlackoutDatesCalendar */
export function BlackoutDatesCalendar() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-calendar-x text-danger me-2" />Ngày Ngừng Nhận Khách (Blackout Dates)</h6>
      <div className="d-flex flex-wrap gap-1">
        {operationsData.blackoutDates.map((d) => <span key={d} className="badge text-bg-danger">{d}</span>)}
      </div>
    </div>
  );
}

/** 180. TourGuideAssignmentBoard */
export function TourGuideAssignmentBoard() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-person-check text-success me-2" />Phân Công Hướng Dẫn Viên</h6>
      {operationsData.tourGuides.map((g) => (
        <div key={g.id} className="d-flex justify-content-between border-bottom py-1">
          <span>{g.name} → <em>{g.assignedTour}</em></span>
          <span className="badge text-bg-primary">{g.status}</span>
        </div>
      ))}
    </div>
  );
}

/** 181. CheckInQRScannerView */
export function CheckInQRScannerView() {
  const [code, setCode] = useState('VW-HL-994821');
  const [result, setResult] = useState('');
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-qr-code-scan text-primary me-2" />Quét Mã QR Check-in Tại Điểm Đón</h6>
      <div className="input-group input-group-sm">
        <input className="form-control" value={code} onChange={(e) => setCode(e.target.value)} />
        <button className="btn btn-success" onClick={() => setResult(`Vé ${code} hợp lệ — Đã xác nhận lên tàu!`)}>Check-in</button>
      </div>
      {result && <small className="text-success d-block mt-1">{result}</small>}
    </div>
  );
}

/** 182. PartnerPayoutStatement */
export function PartnerPayoutStatement() {
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-cash-coin text-success me-2" />Bảng Đối Soát Thanh Toán Đối Tác</h6>
      {operationsData.partners.map((p) => (
        <div key={p.id} className="d-flex justify-content-between border-bottom py-1">
          <span>{p.name}</span>
          <span><strong>{formatPrice(p.revenueMonth)}</strong> <span className="badge text-bg-info">{p.payoutStatus}</span></span>
        </div>
      ))}
    </div>
  );
}

/** 183. ServiceVerificationBadge */
export function ServiceVerificationBadge() {
  return <span className="badge text-bg-primary px-3 py-2"><i className="bi bi-patch-check-fill me-1" />Đối Tác Đã Xác Thực Pháp Lý</span>;
}

/** 184. PartnerPerformanceScorecard */
export function PartnerPerformanceScorecard() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-speedometer2 text-primary me-2" />Điểm Chất Lượng Đối Tác</h6>
      {operationsData.partners.map((p) => (
        <div key={p.id} className="mb-2">
          <div className="d-flex justify-content-between"><span>{p.name}</span><strong>{p.score}/100</strong></div>
          <div className="progress" style={{ height: 6 }}><div className="progress-bar bg-success" style={{ width: `${p.score}%` }} /></div>
        </div>
      ))}
    </div>
  );
}

/** 185. SupplierMessageInbox */
export function SupplierMessageInbox() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-inbox-fill text-info me-2" />Hộp Thư Nhà Cung Cấp</h6>
      <div className="text-muted">2 tin nhắn mới từ khách đặt đoàn công ty (20 người) cho Tour Hạ Long.</div>
    </div>
  );
}
