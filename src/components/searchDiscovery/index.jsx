import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import destinationData from '../../data/destination.json';
import productsData from '../../data/product.json';

const HERO_SLIDES = [
  {
    id: 'halong',
    tag: 'Di Sản Thiên Nhiên Thế Giới',
    location: 'Vịnh Hạ Long, Quảng Ninh',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1800&q=85',
    videoUrl: 'https://assets.mixkit.co/videos/4138/4138-720.mp4',
  },
  {
    id: 'hoian',
    tag: 'Đêm Đèn Lồng Phố Cổ',
    location: 'Hội An — Đà Nẵng, Miền Trung',
    image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1800&q=85',
    videoUrl: 'https://assets.mixkit.co/videos/4078/4078-720.mp4',
  },
  {
    id: 'phuquoc',
    tag: 'Thiên Đường Biển Ngọc Nhiệt Đới',
    location: 'Đảo Ngọc Phú Quốc, Kiên Giang',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1800&q=85',
    videoUrl: 'https://assets.mixkit.co/videos/2695/2695-720.mp4',
  },
  {
    id: 'sapa',
    tag: 'Săn Mây Đỉnh Fansipan & Đà Lạt',
    location: 'Tây Bắc & Tây Nguyên',
    image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1800&q=85',
    videoUrl: 'https://assets.mixkit.co/videos/1918/1918-720.mp4',
  },
];

/** 107. MultiServiceSearchTabs */
export function MultiServiceSearchTabs({ activeTab, onChange }) {
  const tabs = [
    { id: 'all', label: 'Tất cả dịch vụ', icon: 'bi-grid-fill' },
    { id: 'tour', label: 'Tour Du Lịch', icon: 'bi-compass-fill' },
    { id: 'hotel', label: 'Khách Sạn & Resort', icon: 'bi-building-fill' },
    { id: 'flight', label: 'Vé Máy Bay', icon: 'bi-airplane-fill' },
    { id: 'train_bus', label: 'Tàu & Xe', icon: 'bi-train-front-fill' },
    { id: 'combo', label: 'Combo Tiết Kiệm', icon: 'bi-stars' },
  ];
  return (
    <div className="d-flex flex-wrap gap-2 mb-3">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`btn rounded-pill px-3 py-2 fw-semibold ${
            activeTab === tab.id ? 'btn-warning text-dark shadow' : 'btn-outline-light'
          }`}
        >
          <i className={`bi ${tab.icon} me-2`} />
          {tab.label}
        </button>
      ))}
    </div>
  );
}

/** 114. VoiceSearchTrigger */
export function VoiceSearchTrigger({ onVoiceResult }) {
  const [listening, setListening] = useState(false);
  const trigger = () => {
    setListening(true);
    setTimeout(() => {
      setListening(false);
      onVoiceResult?.('Phú Quốc');
    }, 800);
  };
  return (
    <button
      type="button"
      onClick={trigger}
      className={`btn px-3 ${listening ? 'btn-danger' : 'btn-light'}`}
      title="Tìm kiếm bằng giọng nói"
    >
      <i className={`bi ${listening ? 'bi-mic-fill' : 'bi-mic'} fs-5`} />
    </button>
  );
}

/** 108. SmartAutocompleteSearchBar */
export function SmartAutocompleteSearchBar({ value, onChange, onSubmit }) {
  const { t } = useLanguage();
  const [focused, setFocused] = useState(false);
  const suggestions = productsData
    .filter(
      (p) =>
        !value ||
        p.title.toLowerCase().includes(value.toLowerCase()) ||
        p.location.toLowerCase().includes(value.toLowerCase())
    )
    .slice(0, 4);

  return (
    <div className="position-relative flex-grow-1">
      <div className="input-group input-group-lg shadow-lg rounded-pill overflow-hidden border border-2 border-white">
        <span className="input-group-text bg-white text-primary border-0 ps-4">
          <i className="bi bi-search fs-5" />
        </span>
        <input
          type="text"
          className="form-control border-0 text-dark py-3 fs-6"
          placeholder={t('searchPlaceholder')}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 180)}
          onKeyDown={(e) => e.key === 'Enter' && onSubmit?.()}
          onChange={(e) => onChange(e.target.value)}
        />
        <VoiceSearchTrigger onVoiceResult={(text) => onChange(text)} />
        <button type="button" className="btn btn-warning fw-bold px-4 px-md-5 fs-6 text-dark rounded-pill m-1" onClick={onSubmit}>
          {t('searchBtn')}
        </button>
      </div>
      {focused && suggestions.length > 0 && (
        <div className="position-absolute start-0 end-0 mt-2 vw-card p-3 text-body z-3 shadow-lg">
          <div className="small text-muted fw-semibold mb-2">Gợi ý điểm đến & dịch vụ nổi bật</div>
          {suggestions.map((s) => (
            <button
              key={s.id}
              type="button"
              className="btn btn-link text-decoration-none text-start d-flex align-items-center gap-2 w-100 text-reset py-2 border-bottom"
              onClick={() => onChange(s.location)}
            >
              <i className="bi bi-geo-alt-fill text-primary fs-5" />
              <div>
                <strong className="d-block">{s.location}</strong>
                <small className="text-muted">{s.title}</small>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** 109. RecentSearchHistoryChips */
export function RecentSearchHistoryChips({ history = ['Vịnh Hạ Long', 'Phú Quốc', 'Đà Lạt', 'Hội An', 'Sapa', 'Nhật Bản'], onPick }) {
  return (
    <div className="d-flex flex-wrap align-items-center gap-2 mt-3">
      <span className="opacity-90 fw-medium"><i className="bi bi-fire text-warning me-1" />Điểm đến đang hot:</span>
      {history.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onPick?.(item)}
          className="badge rounded-pill text-bg-light text-dark border-0 px-3 py-2 fs-6 fw-medium shadow-sm"
        >
          {item}
        </button>
      ))}
    </div>
  );
}

/** 115. SavedSearchAlertButton */
export function SavedSearchAlertButton({ query }) {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setSaved((s) => !s)}
      className={`btn rounded-pill ${saved ? 'btn-success' : 'btn-outline-primary'}`}
    >
      <i className={`bi ${saved ? 'bi-bell-fill' : 'bi-bell'} me-1`} />
      {saved ? `Đã bật báo giá "${query || 'Tất cả'}"` : 'Nhận thông báo giảm giá'}
    </button>
  );
}

/** 106. HeroSearchBanner */
export function HeroSearchBanner() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [serviceType, setServiceType] = useState('all');
  const [query, setQuery] = useState('');
  const [slideIdx, setSlideIdx] = useState(0);
  const [videoMode, setVideoMode] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (serviceType !== 'all') params.set('type', serviceType);
    if (query.trim()) params.set('q', query.trim());
    navigate(`/products?${params.toString()}`);
  };

  const currentSlide = HERO_SLIDES[slideIdx];

  return (
    <section className="vw-hero-carousel p-3 p-md-5 mb-5 d-flex align-items-center">
      {videoMode ? (
        <video
          key={currentSlide.videoUrl}
          className="vw-hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster={currentSlide.image}
        >
          <source src={currentSlide.videoUrl} type="video/mp4" />
        </video>
      ) : (
        HERO_SLIDES.map((s, idx) => (
          <div
            key={s.id}
            className={`vw-hero-slide ${idx === slideIdx ? 'active' : ''}`}
            style={{ backgroundImage: `url('${s.image}')` }}
          />
        ))
      )}
      <div className="vw-hero-overlay" />

      <div className="vw-hero-content w-100 py-2">
        {/* Top pill bar separating status & media switcher */}
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div className="d-flex flex-wrap gap-2">
            <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fs-6 fw-bold shadow-sm">
              <i className="bi bi-stars me-1" />Xin Chào Việt Nam — {currentSlide.tag}
            </span>
            <span className="badge bg-dark bg-opacity-50 px-3 py-2 rounded-pill fs-6 border border-white border-opacity-25">
              <i className="bi bi-geo-alt-fill text-warning me-1" />{currentSlide.location}
            </span>
          </div>

          <div className="btn-group rounded-pill overflow-hidden bg-dark bg-opacity-50 p-1 border border-white border-opacity-25">
            <button
              type="button"
              onClick={() => setVideoMode(true)}
              className={`btn btn-sm rounded-pill px-3 fw-semibold ${videoMode ? 'btn-warning text-dark' : 'text-white'}`}
            >
              <i className="bi bi-play-circle-fill me-1" />Video Sống Động
            </button>
            <button
              type="button"
              onClick={() => setVideoMode(false)}
              className={`btn btn-sm rounded-pill px-3 fw-semibold ${!videoMode ? 'btn-warning text-dark' : 'text-white'}`}
            >
              <i className="bi bi-image-fill me-1" />Ảnh Kỳ Quan
            </button>
          </div>
        </div>

        {/* Distinct Rounded Heading Block */}
        <div className="vw-hero-heading-pill p-4 p-md-5 mb-4 shadow">
          <h1 className="display-5 fw-bold mb-2" style={{ lineHeight: 1.2 }}>
            {t('heroTitle')}
          </h1>
          <p className="fs-5 opacity-90 mb-0" style={{ maxWidth: 820 }}>
            {t('heroSub')}
          </p>
        </div>

        {/* Distinct Rounded Search Box */}
        <div className="vw-glass-panel p-3 p-md-4 mb-4 shadow-lg">
          <MultiServiceSearchTabs activeTab={serviceType} onChange={setServiceType} />
          <SmartAutocompleteSearchBar value={query} onChange={setQuery} onSubmit={handleSearch} />
          <RecentSearchHistoryChips onPick={(txt) => navigate(`/products?q=${encodeURIComponent(txt)}`)} />
        </div>

        {/* Interactive Rounded Destination Switcher Cards */}
        <div className="row g-3 align-items-center">
          <div className="col-lg-8">
            <div className="row g-2">
              {HERO_SLIDES.map((s, idx) => (
                <div key={s.id} className="col-6 col-sm-3">
                  <button
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className={`w-100 text-start p-2 rounded-4 border d-flex align-items-center gap-2 transition ${
                      idx === slideIdx
                        ? 'bg-warning text-dark border-warning fw-bold shadow'
                        : 'bg-dark bg-opacity-50 text-white border-white border-opacity-25'
                    }`}
                  >
                    <img src={s.image} alt={s.location} width="42" height="42" className="rounded-3 object-fit-cover flex-shrink-0" />
                    <div className="text-truncate small">{s.location.split(',')[0]}</div>
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-4 d-flex flex-wrap justify-content-lg-end gap-2 small fw-semibold">
            <span className="badge rounded-pill bg-dark bg-opacity-50 px-3 py-2 border border-white border-opacity-25">
              <i className="bi bi-patch-check-fill text-warning me-1" />500.000+ Khách Việt
            </span>
            <span className="badge rounded-pill bg-dark bg-opacity-50 px-3 py-2 border border-white border-opacity-25">
              <i className="bi bi-headset text-info me-1" />Hỗ trợ 24/7
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 110. TrendingDestinationsGrid */
export function TrendingDestinationsGrid() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  return (
    <section className="vw-section-box vw-section-jade my-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
        <div>
          <span className="badge text-bg-danger rounded-pill px-3 py-2 mb-2">
            <i className="bi bi-heart-fill me-1" />Điểm đến được yêu thích nhất
          </span>
          <h2 className="fw-bold mb-0"><i className="bi bi-geo-alt-fill text-danger me-2" />{t('trendingDest')}</h2>
        </div>
        <button className="btn btn-outline-primary rounded-pill px-4 fw-semibold" onClick={() => navigate('/products')}>
          Xem tất cả điểm đến <i className="bi bi-arrow-right ms-1" />
        </button>
      </div>
      <div className="row g-4">
        {destinationData.destinations.map((d) => (
          <div key={d.id} className="col-12 col-sm-6 col-lg-4">
            <div
              className="vw-dest-card"
              role="button"
              onClick={() => navigate(`/products?q=${encodeURIComponent(d.name)}`)}
            >
              <img src={d.image} alt={d.name} />
              <div className="vw-dest-overlay">
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="badge bg-warning text-dark rounded-pill fw-semibold px-3">{d.region}</span>
                  <span className="badge bg-dark bg-opacity-75 rounded-pill px-3"><i className="bi bi-thermometer-sun text-warning me-1" />{d.avgTemp}</span>
                </div>
                <h4 className="fw-bold mb-1">{d.name}</h4>
                <div className="d-flex justify-content-between align-items-center small opacity-90">
                  <span>{d.toursCount} tour · {d.hotelsCount} khách sạn</span>
                  <span className="fw-semibold text-warning">Khám phá <i className="bi bi-arrow-right-short" /></span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** 111. SeasonalTravelCarousel */
export function SeasonalTravelCarousel() {
  const navigate = useNavigate();
  const seasons = [
    {
      season: 'Mùa Đông Săn Mây',
      dest: 'Sapa & Đà Lạt',
      discount: 'Giảm tới 20%',
      desc: 'Tàu đêm Victoria & Villa rừng thông view thung lũng',
      image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80',
    },
    {
      season: 'Biển Nắng Cuối Năm',
      dest: 'Phú Quốc & Nha Trang',
      discount: 'Combo từ 5.49M',
      desc: 'Vé máy bay khứ hồi + Resort 5 sao sát biển Bãi Dài',
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=900&q=80',
    },
    {
      season: 'Hành Trình Nhật Bản',
      dest: 'Tokyo — Kyoto — Osaka',
      discount: 'Bao đậu Visa',
      desc: 'Trải nghiệm tàu cao tốc Shinkansen & tắm khoáng Onsen',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
    },
  ];
  return (
    <section className="vw-section-box my-5">
      <div className="mb-4">
        <span className="badge text-bg-primary rounded-pill px-3 py-2 mb-2">
          Gợi ý lịch trình chuẩn gu người Việt
        </span>
        <h2 className="fw-bold mb-0"><i className="bi bi-calendar-heart text-primary me-2" />Du Lịch Bốn Mùa Trọn Vẹn</h2>
      </div>
      <div className="row g-4">
        {seasons.map((s, idx) => (
          <div key={idx} className="col-md-4">
            <div className="vw-card vw-card-hover overflow-hidden h-100 d-flex flex-column" role="button" onClick={() => navigate(`/products?q=${encodeURIComponent(s.dest.split(' ')[0])}`)}>
              <div className="vw-img-zoom-wrap">
                <img src={s.image} alt={s.season} height="220" className="vw-img-cover" />
                <span className="badge bg-warning text-dark rounded-pill fw-bold position-absolute top-0 start-0 m-3 px-3 py-2">{s.discount}</span>
              </div>
              <div className="p-4 flex-grow-1 d-flex flex-column">
                <h5 className="fw-bold mb-1">{s.season}</h5>
                <div className="text-primary fw-bold mb-2">{s.dest}</div>
                <p className="text-muted mb-0">{s.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** 112. TravelInspirationStoryCard */
export function TravelInspirationStoryCard({ story }) {
  const item = story || {
    title: 'Hành trình 48 giờ sống chậm tại Phố Cổ Hội An & Làng Gốm Thanh Hà',
    tag: 'Cảm hứng Việt',
    author: 'Ban Biên Tập VietWander',
    image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1000&q=80',
  };
  return (
    <div className="vw-card vw-card-hover overflow-hidden h-100">
      <div className="vw-img-zoom-wrap">
        <img src={item.image} alt={item.title} height="250" className="vw-img-cover" />
      </div>
      <div className="p-4">
        <span className="badge text-bg-info rounded-pill px-3 py-2 mb-2">{item.tag}</span>
        <h4 className="fw-bold mb-2">{item.title}</h4>
        <div className="text-muted"><i className="bi bi-pen me-2" />{item.author}</div>
      </div>
    </div>
  );
}

/** 113. NearbyAttractionsRadar */
export function NearbyAttractionsRadar() {
  return (
    <div className="vw-card p-4 h-100">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0"><i className="bi bi-radar text-success me-2" />Điểm Tham Quan Gần Bạn</h5>
        <span className="badge text-bg-success rounded-pill px-3 py-2">GPS Live</span>
      </div>
      <div className="list-group list-group-flush">
        {destinationData.nearbyAttractions.map((a) => (
          <div key={a.id} className="list-group-item bg-transparent px-0 py-2 d-flex justify-content-between align-items-center">
            <div>
              <div className="fw-bold">{a.name}</div>
              <small className="text-muted">{a.category} · ⭐ {a.rating}</small>
            </div>
            <span className="badge text-bg-primary rounded-pill px-3 py-2">{a.distanceKm} km</span>
          </div>
        ))}
      </div>
    </div>
  );
}
