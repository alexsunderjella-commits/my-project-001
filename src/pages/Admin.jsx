import React from 'react';
import { BreadcrumbTrail } from '../components/uiFramework';
import {
  AdminKPISummaryRow,
  RevenueAnalyticsChart,
  BookingOrderDataTable,
  RefundApprovalQueue,
  PromoCampaignBuilder,
  FraudDetectionAlertPanel,
  AuditActivityLogTable,
  RolePermissionMatrix,
  SystemNotificationCenter,
} from '../components/adminAnalytics';
import {
  AdminManagement,
  DashboardManagement,
  SystemConfiguration,
  BookingReport,
  RevenueReport,
  CustomerReport,
  DatabaseManagement,
} from '../components/adminReporting';
import { UserManagement, CustomerManagement } from '../components/user';
import { PaymentManagement, InvoiceManagement, CouponManagement } from '../components/payment';

export default function Admin() {
  return (
    <div className="container-xxl py-4 py-lg-5">
      <BreadcrumbTrail items={[{ label: 'Trung tâm Quản trị & Báo cáo' }]} />
      <h3 className="fw-bold mb-3"><i className="bi bi-speedometer2 text-primary me-2" />Quản Trị Hệ Thống & Phân Tích Dữ Liệu</h3>

      <AdminKPISummaryRow />

      <div className="row g-3 mb-3">
        <div className="col-lg-7"><RevenueAnalyticsChart /></div>
        <div className="col-lg-5 d-grid gap-3 align-content-start">
          <FraudDetectionAlertPanel />
          <SystemNotificationCenter />
          <PromoCampaignBuilder />
        </div>
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-4"><BookingReport /></div>
        <div className="col-md-4"><RevenueReport /></div>
        <div className="col-md-4"><CustomerReport /></div>
      </div>

      <div className="row g-3">
        <div className="col-lg-7 d-grid gap-3 align-content-start">
          <BookingOrderDataTable />
          <UserManagement />
          <CustomerManagement />
          <RolePermissionMatrix />
          <AuditActivityLogTable />
        </div>
        <div className="col-lg-5 d-grid gap-3 align-content-start">
          <RefundApprovalQueue />
          <PaymentManagement />
          <InvoiceManagement />
          <CouponManagement />
          <AdminManagement />
          <DashboardManagement />
          <SystemConfiguration />
          <DatabaseManagement />
        </div>
      </div>
    </div>
  );
}
