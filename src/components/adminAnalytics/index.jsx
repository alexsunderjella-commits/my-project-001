import React, { useState } from 'react';
import contentData from '../../data/content.json';
import bookingData from '../../data/booking.json';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';

/** 186. AdminKPISummaryRow */
export function AdminKPISummaryRow() {
  return (
    <div className="row g-3 mb-4">
      {contentData.analytics.kpis.map((k, idx) => (
        <div key={idx} className="col-6 col-lg-3">
          <div className="vw-card p-3 h-100">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="small text-muted">{k.label}</span>
              <i className={`bi ${k.icon} text-${k.color} fs-5`} />
            </div>
            <div className="fs-4 fw-bold">{k.value}</div>
            <span className="badge text-bg-success">{k.growth}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/** 187. RevenueAnalyticsChart */
export function RevenueAnalyticsChart() {
  const data = contentData.analytics.monthlyRevenue;
  const max = Math.max(...data.map((d) => d.revenue));
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-3"><i className="bi bi-bar-chart-line-fill text-primary me-2" />Biểu Đồ Doanh Thu 6 Tháng (Triệu VNĐ)</h6>
      <div className="d-flex align-items-end justify-content-around gap-2" style={{ height: 170 }}>
        {data.map((d) => (
          <div key={d.month} className="text-center flex-grow-1">
            <div className="small fw-semibold mb-1">{d.revenue}M</div>
            <div
              className="bg-primary vw-bar-chart-col mx-auto"
              style={{ height: `${Math.round((d.revenue / max) * 115)}px`, maxWidth: 40 }}
            />
            <div className="small text-muted mt-1">{d.month}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** 188. BookingOrderDataTable */
export function BookingOrderDataTable() {
  const { bookings } = useCart();
  const { formatPrice } = useLanguage();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-table text-primary me-2" />Bảng Quản Lý Đơn Đặt Chỗ</h6>
      <div className="table-responsive">
        <table className="table table-sm align-middle mb-0">
          <thead><tr><th>Mã Đơn</th><th>Dịch Vụ</th><th>Thanh Toán</th><th>Giá Trị</th><th>Trạng Thái</th></tr></thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b.id}>
                <td><strong>{b.id}</strong></td>
                <td className="text-truncate" style={{ maxWidth: 220 }}>{b.productTitle}</td>
                <td>{b.paymentMethod}</td>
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

/** 189. RefundApprovalQueue */
export function RefundApprovalQueue() {
  const [queue, setQueue] = useState(bookingData.refundRequests);
  const { formatPrice } = useLanguage();
  const approve = (id) => setQueue((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'Đã duyệt hoàn tiền' } : r)));
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-cash-stack text-warning me-2" />Hàng Đợi Duyệt Hoàn Tiền</h6>
      {queue.map((r) => (
        <div key={r.id} className="d-flex justify-content-between align-items-center border-bottom py-2">
          <div>
            <strong>{r.bookingId}</strong> — {r.customer} ({formatPrice(r.amount)})
            <div className="text-muted">{r.reason}</div>
          </div>
          {r.status === 'Chờ duyệt' ? (
            <button className="btn btn-sm btn-success" onClick={() => approve(r.id)}>Duyệt</button>
          ) : (
            <span className="badge text-bg-success">{r.status}</span>
          )}
        </div>
      ))}
    </div>
  );
}

/** 190. PromoCampaignBuilder */
export function PromoCampaignBuilder() {
  const [code, setCode] = useState('SUMMER2027');
  const [created, setCreated] = useState(false);
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-megaphone text-danger me-2" />Tạo Chiến Dịch Khuyến Mãi</h6>
      <div className="input-group input-group-sm">
        <input className="form-control" value={code} onChange={(e) => setCode(e.target.value)} />
        <button className="btn btn-danger" onClick={() => setCreated(true)}>Kích hoạt</button>
      </div>
      {created && <small className="text-success d-block mt-1">Đã phát hành chiến dịch {code}!</small>}
    </div>
  );
}

/** 191. FraudDetectionAlertPanel */
export function FraudDetectionAlertPanel() {
  return (
    <div className="vw-card p-3 small border-warning border">
      <h6 className="fw-bold text-warning mb-1"><i className="bi bi-shield-exclamation me-2" />Cảnh Báo Gian Lận Giao Dịch</h6>
      <div className="text-muted">Phát hiện 1 giao dịch thử thẻ liên tiếp từ IP lạ — Hệ thống đã tự động yêu cầu xác thực 3DS.</div>
    </div>
  );
}

/** 192. AuditActivityLogTable */
export function AuditActivityLogTable() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-journal-text text-info me-2" />Nhật Ký Kiểm Toán Hệ Thống</h6>
      <div className="table-responsive">
        <table className="table table-sm mb-0">
          <thead><tr><th>Tác nhân</th><th>Hành động</th><th>Module</th><th>Thời gian</th></tr></thead>
          <tbody>
            {contentData.analytics.auditLogs.map((l) => (
              <tr key={l.id}><td>{l.actor}</td><td>{l.action}</td><td><span className="badge text-bg-light border">{l.module}</span></td><td>{l.time}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** 193. RolePermissionMatrix */
export function RolePermissionMatrix() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-grid-3x3-gap text-primary me-2" />Ma Trận Phân Quyền RBAC</h6>
      <div className="table-responsive">
        <table className="table table-sm text-center align-middle mb-0">
          <thead><tr><th className="text-start">Vai trò</th><th>Users</th><th>Products</th><th>Payments</th><th>Refunds</th><th>Reports</th></tr></thead>
          <tbody>
            {contentData.analytics.rolesMatrix.map((row) => (
              <tr key={row.role}>
                <td className="text-start fw-semibold">{row.role}</td>
                <td>{row.users ? '✅' : '—'}</td>
                <td>{row.products ? '✅' : '—'}</td>
                <td>{row.payments ? '✅' : '—'}</td>
                <td>{row.refunds ? '✅' : '—'}</td>
                <td>{row.reports ? '✅' : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** 194. SystemNotificationCenter */
export function SystemNotificationCenter() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-broadcast-pin text-primary me-2" />Trung Tâm Thông Báo Toàn Hệ Thống</h6>
      <div className="text-muted">Đã gửi thông báo đẩy (Push Notification) bảo trì định kỳ lúc 02:00 AM tới 18.940 người dùng.</div>
    </div>
  );
}
