import React from 'react';
import { Link } from 'react-router-dom';
import productsData from '../data/product.json';
import { useLanguage } from '../context/LanguageContext';
import {
  HeroSearchBanner,
  TrendingDestinationsGrid,
  SeasonalTravelCarousel,
  TravelInspirationStoryCard,
  NearbyAttractionsRadar,
} from '../components/searchDiscovery';
import { FlashSaleCountdownCard, ProductTypeCard } from '../components/productDisplay';
import {
  BannerManagement,
  NewsletterManagement,
  TravelBlog,
  TravelVideoReelsSection,
  TravelPhotoMosaicSection,
} from '../components/contentMarketing';
import { WeatherInformation, CurrencyConversion } from '../components/utilities';

const TRUST_FEATURES = [
  { icon: 'bi-qr-code-scan', color: 'primary', title: 'Thanh toán VietQR, MoMo, VNPay', desc: 'Xác nhận vé điện tử tức thì chỉ trong 3 giây, không phí ẩn.' },
  { icon: 'bi-shield-check', color: 'success', title: 'Hoàn hủy & đổi lịch linh hoạt', desc: 'Chính sách bảo vệ khách hàng minh bạch trước mọi thay đổi.' },
  { icon: 'bi-headset', color: 'warning', title: 'Tổng đài tiếng Việt 24/7', desc: 'Đội ngũ tư vấn viên bản địa đồng hành xuyên suốt hành trình.' },
  { icon: 'bi-award-fill', color: 'danger', title: 'Đối tác du lịch xác thực', desc: 'Chọn lọc kỹ lưỡng từ 2.500+ hãng lữ hành & resort uy tín.' },
];

export default function Home() {
  const { t } = useLanguage();
  const flashSales = productsData.filter((p) => p.isFlashSale);
  const featured = productsData.slice(0, 6);

  return (
    <div className="container-xxl py-4 py-lg-5">
      <HeroSearchBanner />

      {/* Phần 2: Dải cam kết bo góc */}
      <section className="vw-section-box my-5">
        <div className="row g-3 g-lg-4">
          {TRUST_FEATURES.map((f, i) => (
            <div key={i} className="col-12 col-sm-6 col-lg-3">
              <div className="vw-card vw-card-hover p-3 p-lg-4 h-100 d-flex align-items-start gap-3">
                <div className={`rounded-4 bg-${f.color}-subtle text-${f.color} p-3 flex-shrink-0`}>
                  <i className={`bi ${f.icon} fs-3`} />
                </div>
                <div>
                  <h6 className="fw-bold mb-1">{f.title}</h6>
                  <p className="text-muted small mb-0">{f.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Phần 3: Video Du Lịch Sống Động */}
      <TravelVideoReelsSection />

      {/* Phần 4: Flash Sale Giờ Vàng */}
      <section className="vw-section-box vw-section-sunset my-5">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
          <div>
            <span className="badge text-bg-danger px-3 py-2 rounded-pill mb-2">
              <span className="vw-live-dot me-2" />Săn Deal Giờ Vàng
            </span>
            <h2 className="fw-bold mb-0"><i className="bi bi-lightning-charge-fill text-danger me-2" />{t('flashSale')}</h2>
          </div>
          <Link to="/products" className="btn btn-outline-danger rounded-pill px-4 fw-semibold">
            Xem tất cả ưu đãi <i className="bi bi-arrow-right ms-1" />
          </Link>
        </div>
        <div className="row g-4">
          {flashSales.map((p) => (
            <div key={p.id} className="col-md-6 col-lg-4">
              <FlashSaleCountdownCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Phần 5: Điểm Đến Thịnh Hành */}
      <TrendingDestinationsGrid />

      {/* Phần 6: Khoảnh Khắc Việt Nam & Thế Giới */}
      <TravelPhotoMosaicSection />

      {/* Phần 7: Sản Phẩm & Dịch Vụ Du Lịch Nổi Bật */}
      <section className="vw-section-box vw-section-jade my-5">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
          <div>
            <span className="badge text-bg-primary px-3 py-2 rounded-pill mb-2">
              Được đánh giá 4.8★ trở lên
            </span>
            <h2 className="fw-bold mb-0"><i className="bi bi-compass text-primary me-2" />{t('featuredProducts')}</h2>
          </div>
          <Link to="/products" className="btn btn-primary rounded-pill px-4 fw-semibold">
            Khám phá thêm ({productsData.length} dịch vụ) <i className="bi bi-arrow-right ms-1" />
          </Link>
        </div>
        <div className="row g-4">
          {featured.map((p) => (
            <div key={p.id} className="col-md-6 col-lg-4">
              <ProductTypeCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Phần 8: Du Lịch Bốn Mùa */}
      <SeasonalTravelCarousel />

      {/* Phần 9: Trợ Lý Thông Minh */}
      <section className="vw-section-box my-5">
        <div className="mb-4">
          <span className="badge text-bg-success rounded-pill px-3 py-2 mb-2">Công cụ hữu ích</span>
          <h2 className="fw-bold mb-0"><i className="bi bi-tools text-primary me-2" />Trợ Lý Thông Minh Cho Chuyến Đi</h2>
        </div>
        <div className="row g-4">
          <div className="col-lg-4"><WeatherInformation /></div>
          <div className="col-lg-4"><CurrencyConversion /></div>
          <div className="col-lg-4"><NearbyAttractionsRadar /></div>
        </div>
      </section>

      <div className="my-5"><BannerManagement /></div>

      {/* Phần 10: Cẩm Nang & Blog */}
      <section className="vw-section-box my-5">
        <div className="mb-4">
          <span className="badge text-bg-info rounded-pill px-3 py-2 mb-2">Kinh nghiệm thực tế</span>
          <h2 className="fw-bold mb-0"><i className="bi bi-journal-richtext text-primary me-2" />Cẩm Nang & Cảm Hứng Du Lịch</h2>
        </div>
        <TravelBlog />
      </section>

      <div className="row g-4 my-5 align-items-stretch">
        <div className="col-md-6"><TravelInspirationStoryCard /></div>
        <div className="col-md-6"><NewsletterManagement /></div>
      </div>
    </div>
  );
}
