import React from 'react';
import { BreadcrumbTrail } from '../components/uiFramework';
import {
  TravelBlog,
  NewsManagement,
  AdvertisementManagement,
  LanguageManagement,
  SocialMediaIntegration,
} from '../components/contentMarketing';
import {
  LiveSupportChatWidget,
  EmergencySOSContactCard,
  DisputeRefundRequestForm,
  FAQAccordionPanel,
  TravelQAThread,
} from '../components/reviewsSupport';
import {
  CustomerSupport,
  CustomerFeedback,
  EmailNotification,
  SMSNotification,
  CustomerHistory,
} from '../components/customerService';

export default function Support() {
  return (
    <div className="container-xxl py-4 py-lg-5">
      <BreadcrumbTrail items={[{ label: 'Hỗ trợ khách hàng & Blog du lịch' }]} />
      <h3 className="fw-bold mb-3"><i className="bi bi-life-preserver text-primary me-2" />Trung Tâm Hỗ Trợ & Cẩm Nang Du Lịch</h3>

      <div className="mb-3"><AdvertisementManagement /></div>

      <div className="row g-4">
        <div className="col-lg-7 d-grid gap-3 align-content-start">
          <FAQAccordionPanel />
          <DisputeRefundRequestForm />
          <TravelQAThread />
          <CustomerFeedback />
          <NewsManagement />
        </div>
        <div className="col-lg-5 d-grid gap-3 align-content-start">
          <CustomerSupport />
          <EmergencySOSContactCard />
          <LiveSupportChatWidget />
          <CustomerHistory />
          <div className="vw-card p-3 d-grid gap-2">
            <h6 className="fw-bold mb-1">Kênh Thông Báo Cá Nhân</h6>
            <EmailNotification />
            <SMSNotification />
          </div>
          <LanguageManagement />
          <div className="vw-card p-3 d-flex justify-content-between align-items-center">
            <span className="small fw-bold">Kết nối mạng xã hội</span>
            <SocialMediaIntegration />
          </div>
        </div>
      </div>

      <section className="mt-5">
        <h4 className="fw-bold mb-3">Bài Viết & Kinh Nghiệm Du Lịch</h4>
        <TravelBlog />
      </section>
    </div>
  );
}
