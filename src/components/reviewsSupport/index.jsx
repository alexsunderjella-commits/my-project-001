import React, { useState } from 'react';
import contentData from '../../data/content.json';

/** 166. RatingBreakdownChart */
export function RatingBreakdownChart() {
  const bars = [
    { star: 5, pct: 84 },
    { star: 4, pct: 12 },
    { star: 3, pct: 3 },
    { star: 2, pct: 1 },
    { star: 1, pct: 0 },
  ];
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Phân Bổ Đánh Giá (4.9/5.0)</h6>
      {bars.map((b) => (
        <div key={b.star} className="d-flex align-items-center gap-2 mb-1">
          <span style={{ width: 38 }}>{b.star} ⭐</span>
          <div className="progress flex-grow-1" style={{ height: 8 }}>
            <div className="progress-bar bg-warning" style={{ width: `${b.pct}%` }} />
          </div>
          <span style={{ width: 32 }}>{b.pct}%</span>
        </div>
      ))}
    </div>
  );
}

/** 167. VerifiedReviewCard */
export function VerifiedReviewCard({ review }) {
  return (
    <div className="vw-card p-3 small mb-2">
      <div className="d-flex justify-content-between mb-1">
        <strong>{review.author} {review.verified && <span className="badge text-bg-success ms-1">Đã trải nghiệm</span>}</strong>
        <span className="text-warning">{'⭐'.repeat(review.rating)}</span>
      </div>
      <p className="mb-1 text-muted">{review.comment}</p>
      <small className="text-muted">{review.date} · 👍 {review.helpful} hữu ích</small>
    </div>
  );
}

/** 168. ReviewFilterSortBar */
export function ReviewFilterSortBar({ minStar, onChange }) {
  return (
    <div className="d-flex flex-wrap gap-1 mb-2">
      {[0, 5, 4].map((s) => (
        <button key={s} className={`btn btn-sm ${minStar === s ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => onChange?.(s)}>
          {s === 0 ? 'Tất cả đánh giá' : `${s} Sao`}
        </button>
      ))}
    </div>
  );
}

/** 169. WriteReviewPhotoModal */
export function WriteReviewPhotoModal({ onAddReview }) {
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddReview?.({ id: `REV-${Date.now()}`, author: 'Bạn', rating, date: '2026-12-11', verified: true, comment: text, helpful: 1 });
    setText('');
  };
  return (
    <form onSubmit={submit} className="vw-card p-3 small mb-3">
      <h6 className="fw-bold mb-2"><i className="bi bi-pencil-square text-primary me-2" />Viết Đánh Giá & Đính Kèm Ảnh</h6>
      <div className="d-flex gap-2 mb-2">
        <select className="form-select form-select-sm w-auto" value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          <option value={5}>5 ⭐ Tuyệt vời</option>
          <option value={4}>4 ⭐ Rất tốt</option>
          <option value={3}>3 ⭐ Bình thường</option>
        </select>
        <input className="form-control form-control-sm" placeholder="Chia sẻ trải nghiệm thực tế..." value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-sm btn-primary text-nowrap">Gửi</button>
      </div>
    </form>
  );
}

/** 170. TravelQAThread */
export function TravelQAThread() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-chat-left-quote text-info me-2" />Hỏi Đáp Cộng Đồng Du Lịch</h6>
      {contentData.qaThreads.map((q) => (
        <div key={q.id} className="border-bottom pb-2 mb-2">
          <div className="fw-semibold">❓ {q.question} <small className="text-muted">({q.asker})</small></div>
          <div className="text-success mt-1">💬 {q.answer} <small className="text-muted">— {q.answeredBy}</small></div>
        </div>
      ))}
    </div>
  );
}

/** 171. TravelerBlogArticleCard */
export function TravelerBlogArticleCard({ blog = contentData.blogs[0] }) {
  return (
    <div className="vw-card overflow-hidden h-100">
      <img src={blog.image} alt={blog.title} height="150" className="vw-img-cover" />
      <div className="p-3 small">
        <span className="badge text-bg-info mb-1">{blog.category}</span>
        <h6 className="fw-bold">{blog.title}</h6>
        <p className="text-muted mb-0">{blog.excerpt}</p>
      </div>
    </div>
  );
}

/** 172. LiveSupportChatWidget */
export function LiveSupportChatWidget() {
  const [msgs, setMsgs] = useState([
    { from: 'bot', text: 'Xin chào! Trợ lý VietWander có thể giúp gì cho chuyến đi của bạn?' },
  ]);
  const [input, setInput] = useState('');
  const send = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMsgs([...msgs, { from: 'user', text: input }, { from: 'bot', text: 'Đã ghi nhận yêu cầu! Nhân viên CSKH sẽ phản hồi trong giây lát.' }]);
    setInput('');
  };
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-chat-dots-fill text-primary me-2" />Chat Trực Tuyến CSKH</h6>
      <div className="bg-body-secondary rounded p-2 mb-2" style={{ maxHeight: 150, overflowY: 'auto' }}>
        {msgs.map((m, i) => (
          <div key={i} className={`mb-1 ${m.from === 'user' ? 'text-end text-primary fw-semibold' : ''}`}>{m.text}</div>
        ))}
      </div>
      <form onSubmit={send} className="input-group input-group-sm">
        <input className="form-control" placeholder="Nhập câu hỏi..." value={input} onChange={(e) => setInput(e.target.value)} />
        <button className="btn btn-primary">Gửi</button>
      </form>
    </div>
  );
}

/** 173. EmergencySOSContactCard */
export function EmergencySOSContactCard() {
  return (
    <div className="vw-card p-3 small border-danger border">
      <h6 className="fw-bold text-danger mb-1"><i className="bi bi-telephone-forward-fill me-2" />Đường Dây Khẩn Cấp SOS Du Lịch</h6>
      <div className="text-muted">Cứu hộ khẩn cấp 24/7: <strong>+84 1900 6868 99</strong> · Hỗ trợ Y tế & Thất lạc hộ chiếu toàn cầu.</div>
    </div>
  );
}

/** 174. DisputeRefundRequestForm */
export function DisputeRefundRequestForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-file-earmark-medical text-warning me-2" />Gửi Yêu Cầu Hoàn Tiền / Khiếu Nại</h6>
      <div className="row g-2">
        <div className="col-md-5"><input className="form-control form-control-sm" placeholder="Mã đặt chỗ (VD: BK-2026-8901)" /></div>
        <div className="col-md-5"><input className="form-control form-control-sm" placeholder="Lý do yêu cầu hoàn tiền" /></div>
        <div className="col-md-2"><button className="btn btn-sm btn-warning w-100" onClick={() => setSubmitted(true)}>Gửi</button></div>
      </div>
      {submitted && <small className="text-success d-block mt-1">Đã tạo phiếu hoàn tiền thành công!</small>}
    </div>
  );
}

/** 175. FAQAccordionPanel */
export function FAQAccordionPanel() {
  return (
    <div className="accordion" id="vwFaq">
      {contentData.faqs.map((f, idx) => (
        <div key={f.id} className="accordion-item">
          <h2 className="accordion-header">
            <button className={`accordion-button ${idx !== 0 ? 'collapsed' : ''} small fw-semibold`} type="button" data-bs-toggle="collapse" data-bs-target={`#faq-${f.id}`}>
              {f.question}
            </button>
          </h2>
          <div id={`faq-${f.id}`} className={`accordion-collapse collapse ${idx === 0 ? 'show' : ''}`} data-bs-parent="#vwFaq">
            <div className="accordion-body small text-muted">{f.answer}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
