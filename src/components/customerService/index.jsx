import React, { useState } from 'react';
import contentData from '../../data/content.json';

/** 57. CustomerSupport */
export function CustomerSupport() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-headset text-primary me-2" />Trung Tâm Hỗ Trợ Khách Hàng 24/7</h6>
      <p className="text-muted mb-0">Hotline 1900 6868 99 · Thời gian phản hồi trung bình: 45 giây.</p>
    </div>
  );
}

/** 58. CustomerFeedback */
export function CustomerFeedback() {
  const [sent, setSent] = useState(false);
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Gửi Góp Ý Trải Nghiệm</h6>
      <div className="input-group input-group-sm">
        <input className="form-control" placeholder="Chia sẻ cảm nhận của bạn..." />
        <button className="btn btn-primary" onClick={() => setSent(true)}>Gửi</button>
      </div>
      {sent && <small className="text-success mt-1 d-block">Cảm ơn bạn đã đóng góp ý kiến!</small>}
    </div>
  );
}

/** 59. ReviewManagement */
export function ReviewManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Quản Lý Đánh Giá ({contentData.reviews.length})</h6>
      {contentData.reviews.map((r) => (
        <div key={r.id} className="border-bottom py-1">
          <strong>{r.author}</strong> ({r.rating}⭐): <span className="text-muted">{r.comment}</span>
        </div>
      ))}
    </div>
  );
}

/** 60. RatingSystem */
export function RatingSystem({ score = 4.9 }) {
  return (
    <div className="d-inline-flex align-items-center gap-1 badge text-bg-warning text-dark">
      <i className="bi bi-star-fill" /> {score} / 5.0 Tuyệt vời
    </div>
  );
}

/** 61. ComplaintManagement */
export function ComplaintManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1 text-danger"><i className="bi bi-exclamation-diamond me-2" />Quản Lý Khiếu Nại</h6>
      <div className="text-muted">Hiện có 0 khiếu nại chưa giải quyết · SLA cam kết xử lý trong 4 giờ.</div>
    </div>
  );
}

/** 62. FAQManagement */
export function FAQManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Quản Lý Câu Hỏi Thường Gặp ({contentData.faqs.length})</h6>
      <ul className="mb-0 ps-3">
        {contentData.faqs.map((f) => <li key={f.id}>{f.question}</li>)}
      </ul>
    </div>
  );
}

/** 63. EmailNotification */
export function EmailNotification() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="form-check form-switch small">
      <input className="form-check-input" type="checkbox" id="emailNotif" checked={enabled} onChange={() => setEnabled(!enabled)} />
      <label className="form-check-label" htmlFor="emailNotif">Gửi xác nhận E-Ticket & Hóa đơn qua Email</label>
    </div>
  );
}

/** 64. SMSNotification */
export function SMSNotification() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="form-check form-switch small">
      <input className="form-check-input" type="checkbox" id="smsNotif" checked={enabled} onChange={() => setEnabled(!enabled)} />
      <label className="form-check-label" htmlFor="smsNotif">Nhắc lịch khởi hành & OTP qua SMS</label>
    </div>
  );
}

/** 65. CustomerHistory */
export function CustomerHistory() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1">Lịch Sử Tương Tác Khách Hàng</h6>
      <div className="text-muted">Đã đặt 2 tour · Tích lũy 14.850 điểm · Chưa có lịch sử hủy đơn.</div>
    </div>
  );
}
