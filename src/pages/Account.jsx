import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BreadcrumbTrail } from '../components/uiFramework';
import {
  TwoFactorVerifyPrompt,
  TravelerProfileSettings,
  SavedTravelersList,
  MyBookingsDashboard,
  ETicketQRWallet,
  WishlistCollectionBoard,
  LoyaltyTierProgressBar,
  PointsRedemptionCatalog,
  ReferralInviteWidget,
} from '../components/accountExperience';
import { UserProfile, PasswordManagement, UserNotification, UserAuthorization } from '../components/user';

export default function Account() {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return (
      <div className="container py-5 text-center">
        <div className="vw-card p-5 mx-auto" style={{ maxWidth: 480 }}>
          <h4 className="fw-bold">Bạn chưa đăng nhập</h4>
          <p className="text-muted small">Vui lòng đăng nhập để xem Ví Vé QR, lịch sử đặt chỗ và điểm thưởng.</p>
          <Link to="/login" className="btn btn-primary">Đi tới Trang Đăng Nhập</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-xxl py-4 py-lg-5">
      <BreadcrumbTrail items={[{ label: 'Tài khoản & Trải nghiệm du khách' }]} />
      <h3 className="fw-bold mb-3"><i className="bi bi-person-badge text-primary me-2" />Trung Tâm Tài Khoản Du Khách</h3>

      <div className="row g-3">
        <div className="col-lg-4 d-grid gap-3 align-content-start">
          <UserProfile />
          <LoyaltyTierProgressBar />
          <UserAuthorization />
          <UserNotification />
          <TwoFactorVerifyPrompt />
          <PasswordManagement />
          <ReferralInviteWidget />
        </div>
        <div className="col-lg-8 d-grid gap-3 align-content-start">
          <ETicketQRWallet />
          <MyBookingsDashboard />
          <WishlistCollectionBoard />
          <div className="row g-3">
            <div className="col-md-6"><SavedTravelersList /></div>
            <div className="col-md-6"><PointsRedemptionCatalog /></div>
          </div>
          <TravelerProfileSettings />
        </div>
      </div>
    </div>
  );
}
