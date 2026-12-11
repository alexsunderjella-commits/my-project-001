import React, { useState } from 'react';
import contentData from '../../data/content.json';

/** 76. AdminManagement */
export function AdminManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-shield-check text-primary me-2" />Quản Trị Viên Hệ Thống</h6>
      <div className="text-muted">Super Admin: Phan Tiến Đạt · Trạng thái máy chủ: Hoạt động 99.98%.</div>
    </div>
  );
}

/** 77. DashboardManagement */
export function DashboardManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1">Điều Khiển Dashboard Tổng Quan</h6>
      <div className="text-muted">Đồng bộ dữ liệu thời gian thực từ 6 phân hệ: Tour, Khách sạn, Vé bay, Thanh toán, Đối tác, CSKH.</div>
    </div>
  );
}

/** 78. SystemConfiguration */
export function SystemConfiguration() {
  const [maintenance, setMaintenance] = useState(false);
  return (
    <div className="vw-card p-3 small d-flex justify-content-between align-items-center">
      <span>Chế độ bảo trì hệ thống (Maintenance Mode)</span>
      <div className="form-check form-switch mb-0">
        <input className="form-check-input" type="checkbox" checked={maintenance} onChange={() => setMaintenance(!maintenance)} />
      </div>
    </div>
  );
}

/** 79. RoleManagement */
export function RoleManagement() {
  const roles = ['Super Admin', 'Partner / Supplier', 'Customer Support', 'Traveler'];
  return (
    <div className="d-flex flex-wrap gap-1">
      {roles.map((r) => <span key={r} className="badge text-bg-primary">{r}</span>)}
    </div>
  );
}

/** 80. PermissionManagement */
export function PermissionManagement() {
  return <span className="badge text-bg-info">RBAC Permission Guard Enabled (24 quyền chi tiết)</span>;
}

/** 81. BookingReport */
export function BookingReport() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1">Báo Cáo Đặt Chỗ</h6>
      <div className="text-muted">Tổng đơn tháng 12: <strong>1.428 đơn</strong> (Tỷ lệ hoàn tất 96.4%).</div>
    </div>
  );
}

/** 82. RevenueReport */
export function RevenueReport() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1">Báo Cáo Doanh Thu</h6>
      <div className="text-success fw-bold">4,82 tỷ VNĐ (+18.4% so với tháng trước)</div>
    </div>
  );
}

/** 83. CustomerReport */
export function CustomerReport() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1">Báo Cáo Khách Hàng</h6>
      <div className="text-muted">Khách quay lại đặt lần 2+: <strong>42%</strong> · NPS Score: <strong>74</strong>.</div>
    </div>
  );
}

/** 84. ActivityLog */
export function ActivityLog() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Nhật Ký Hoạt Động Gần Đây</h6>
      {contentData.analytics.auditLogs.map((l) => (
        <div key={l.id} className="border-bottom py-1 d-flex justify-content-between">
          <span><strong>{l.actor}</strong>: {l.action}</span>
          <small className="text-muted">{l.time}</small>
        </div>
      ))}
    </div>
  );
}

/** 85. DatabaseManagement */
export function DatabaseManagement() {
  const [backedUp, setBackedUp] = useState(false);
  return (
    <div className="vw-card p-3 small d-flex justify-content-between align-items-center">
      <span><i className="bi bi-database-check text-success me-2" />JSON Data Store (7 Collections)</span>
      <button className="btn btn-sm btn-outline-primary" onClick={() => setBackedUp(true)}>
        {backedUp ? 'Đã sao lưu Snapshot' : 'Sao lưu dữ liệu'}
      </button>
    </div>
  );
}
