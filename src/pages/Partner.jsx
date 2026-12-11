import React from 'react';
import { BreadcrumbTrail } from '../components/uiFramework';
import {
  PartnerOnboardingWizard,
  InventoryQuotaManager,
  DynamicPricingRuleEditor,
  BlackoutDatesCalendar,
  TourGuideAssignmentBoard,
  CheckInQRScannerView,
  PartnerPayoutStatement,
  ServiceVerificationBadge,
  PartnerPerformanceScorecard,
  SupplierMessageInbox,
} from '../components/partnerOperations';
import { TourManagement, TourGuideManagement } from '../components/tour';
import { HotelManagement, RoomManagement, CheckInManagement, CheckOutManagement } from '../components/accommodation';

export default function Partner() {
  return (
    <div className="container-xxl py-4 py-lg-5">
      <BreadcrumbTrail items={[{ label: 'Cổng Đối Tác & Nhà Cung Cấp' }]} />
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <h3 className="fw-bold mb-0"><i className="bi bi-briefcase-fill text-primary me-2" />Cổng Vận Hành Đối Tác Du Lịch</h3>
        <ServiceVerificationBadge />
      </div>

      <div className="row g-3">
        <div className="col-lg-6 d-grid gap-3 align-content-start">
          <PartnerOnboardingWizard />
          <InventoryQuotaManager />
          <DynamicPricingRuleEditor />
          <BlackoutDatesCalendar />
          <CheckInQRScannerView />
          <CheckInManagement />
          <CheckOutManagement />
        </div>
        <div className="col-lg-6 d-grid gap-3 align-content-start">
          <PartnerPayoutStatement />
          <PartnerPerformanceScorecard />
          <TourGuideAssignmentBoard />
          <SupplierMessageInbox />
          <TourManagement />
          <HotelManagement />
          <RoomManagement />
          <TourGuideManagement />
        </div>
      </div>
    </div>
  );
}
