import React, { useState } from 'react';
import contentData from '../../data/content.json';
import { useLanguage } from '../../context/LanguageContext';

/** 66. ContentManagement */
export function ContentManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-file-earmark-richtext text-primary me-2" />Quản Lý Nội Dung (CMS)</h6>
      <div className="text-muted">Đã xuất bản {contentData.blogs.length} bài viết cẩm nang & 4 banner chiến dịch.</div>
    </div>
  );
}

/** 67. TravelBlog */
export function TravelBlog() {
  return (
    <div className="row g-4">
      {contentData.blogs.map((b) => (
        <div key={b.id} className="col-md-4">
          <div className="vw-card vw-card-hover overflow-hidden h-100 d-flex flex-column">
            <div className="vw-img-zoom-wrap">
              <img src={b.image} alt={b.title} height="220" className="vw-img-cover" />
              <span className="badge bg-primary position-absolute top-0 start-0 m-3 px-3 py-2">{b.category}</span>
            </div>
            <div className="p-4 flex-grow-1 d-flex flex-column">
              <h5 className="fw-bold mb-2" style={{ lineHeight: 1.4 }}>{b.title}</h5>
              <p className="text-muted mb-3">{b.excerpt}</p>
              <div className="mt-auto small text-muted fw-semibold">
                <i className="bi bi-person-circle me-1" />{b.author} · {b.readTime}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/** 68. NewsManagement */
export function NewsManagement() {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-newspaper text-info me-2" />Tin Tức Du Lịch Mới Nhất</h6>
      <div className="text-muted">Mở đường bay thẳng Hà Nội — Phú Quốc tăng tần suất dịp lễ hội cuối năm.</div>
    </div>
  );
}

/** 69. ImageManagement */
export function ImageManagement() {
  return (
    <div className="vw-card p-3 small">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className="fw-bold"><i className="bi bi-images text-primary me-2" />Kho Ảnh Du Lịch HD</span>
        <span className="badge text-bg-primary">{contentData.photoMosaic.length} Bộ ảnh nổi bật</span>
      </div>
      <div className="d-flex gap-2 overflow-auto">
        {contentData.photoMosaic.slice(0, 5).map((p) => (
          <img key={p.id} src={p.image} alt={p.title} width="64" height="48" className="rounded-3 object-fit-cover flex-shrink-0" />
        ))}
      </div>
    </div>
  );
}

/** 70. VideoManagement */
export function VideoManagement() {
  const first = contentData.travelVideos[0];
  return (
    <div className="vw-card p-3 small">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className="fw-bold"><i className="bi bi-play-circle-fill text-danger me-2" />{first.title}</span>
        <span className="badge text-bg-danger">HD Video</span>
      </div>
      <video className="w-100 rounded-3" height="140" style={{ objectFit: 'cover' }} autoPlay muted loop playsInline poster={first.poster}>
        <source src={first.videoUrl} type="video/mp4" />
      </video>
    </div>
  );
}

/** Rich Video Reels Gallery for Home */
export function TravelVideoReelsSection() {
  const [activeVideo, setActiveVideo] = useState(null);
  return (
    <section className="vw-section-box vw-section-sunset my-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
        <div>
          <span className="badge text-bg-danger rounded-pill px-3 py-2 mb-2">
            <i className="bi bi-camera-reels-fill me-1" />Trải Nghiệm Qua Thước Phim Thực Tế
          </span>
          <h2 className="fw-bold mb-0"><i className="bi bi-play-btn-fill text-danger me-2" />Video Du Lịch Sống Động</h2>
        </div>
        <span className="badge rounded-pill text-bg-light border px-3 py-2">Nhấp vào video để xem toàn màn hình</span>
      </div>

      <div className="row g-4">
        {contentData.travelVideos.map((v) => (
          <div key={v.id} className="col-12 col-sm-6 col-lg-3">
            <div className="vw-video-card" role="button" onClick={() => setActiveVideo(v)}>
              <video autoPlay muted loop playsInline poster={v.poster}>
                <source src={v.videoUrl} type="video/mp4" />
              </video>
              <div className="vw-dest-overlay">
                <div className="d-flex justify-content-between align-items-center mb-auto">
                  <span className="badge bg-danger rounded-pill px-3 py-1">{v.tag}</span>
                  <span className="badge bg-dark bg-opacity-75 rounded-pill"><i className="bi bi-clock me-1" />{v.duration}</span>
                </div>
                <div className="text-center my-auto">
                  <span className="btn btn-light rounded-circle shadow-lg d-inline-flex align-items-center justify-content-center" style={{ width: 54, height: 54 }}>
                    <i className="bi bi-play-fill fs-3 text-danger" />
                  </span>
                </div>
                <div>
                  <div className="small text-warning fw-semibold mb-1"><i className="bi bi-geo-alt-fill me-1" />{v.location}</div>
                  <h6 className="fw-bold mb-1">{v.title}</h6>
                  <small className="opacity-75"><i className="bi bi-eye me-1" />{v.views}</small>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeVideo && (
        <div className="modal d-block bg-dark bg-opacity-75" tabIndex="-1" onClick={() => setActiveVideo(null)}>
          <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content vw-card overflow-hidden">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{activeVideo.title} — {activeVideo.location}</h5>
                <button type="button" className="btn-close" onClick={() => setActiveVideo(null)} />
              </div>
              <div className="modal-body p-0 bg-black">
                <video className="w-100" style={{ maxHeight: '70vh' }} controls autoPlay playsInline poster={activeVideo.poster}>
                  <source src={activeVideo.videoUrl} type="video/mp4" />
                </video>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/** Rich Photo Mosaic Gallery for Home */
export function TravelPhotoMosaicSection() {
  const photos = contentData.photoMosaic;
  return (
    <section className="vw-section-box my-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
        <div>
          <span className="badge text-bg-info rounded-pill px-3 py-2 mb-2">
            <i className="bi bi-images me-1" />Góc Nhìn Từ Cộng Đồng Du Khách
          </span>
          <h2 className="fw-bold mb-0"><i className="bi bi-camera-fill text-primary me-2" />Khoảnh Khắc Việt Nam & Thế Giới</h2>
        </div>
      </div>
      <div className="row g-3">
        {photos.map((p, idx) => (
          <div key={p.id} className={idx === 0 || idx === 5 ? 'col-12 col-md-6 col-lg-6' : 'col-6 col-md-3 col-lg-3'}>
            <div className="vw-mosaic-tile h-100" style={{ minHeight: 230 }}>
              <img src={p.image} alt={p.title} className="w-100 h-100 object-fit-cover" style={{ height: 240 }} />
              <div className="vw-dest-overlay p-3">
                <span className="badge bg-warning text-dark align-self-start rounded-pill mb-1">{p.place}</span>
                <div className="fw-bold">{p.title}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/** 71. AdvertisementManagement */
export function AdvertisementManagement() {
  return (
    <div className="alert alert-warning py-2 small mb-0">
      <i className="bi bi-megaphone-fill me-2" /><strong>Tài trợ:</strong> Giảm thêm 500.000₫ khi mở thẻ tín dụng du lịch VietWander Platinum.
    </div>
  );
}

/** 72. BannerManagement */
export function BannerManagement() {
  return (
    <div className="vw-vn-ribbon p-4 p-md-5 shadow d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
      <div>
        <span className="badge bg-warning text-dark fw-bold px-3 py-2 mb-2">ƯU ĐÃI MÙA LỄ HỘI VIỆT NAM</span>
        <h3 className="fw-bold mb-1">Lễ Hội Tuyết Sapa & Săn Mây Đà Lạt 2026</h3>
        <p className="mb-0 opacity-90">Giảm ngay đến 500.000₫ khi nhập mã <strong>TET2027</strong> & thanh toán qua VNPay QR / MoMo.</p>
      </div>
      <a href="/products" className="btn btn-light btn-lg fw-bold text-primary px-4 flex-shrink-0">
        Săn Deal Ngay <i className="bi bi-arrow-right ms-1" />
      </a>
    </div>
  );
}

/** 73. NewsletterManagement */
export function NewsletterManagement() {
  const [email, setEmail] = useState('');
  const [ok, setOk] = useState(false);
  return (
    <div className="vw-card p-4 h-100 d-flex flex-column justify-content-center">
      <span className="badge text-bg-warning text-dark align-self-start px-3 py-2 mb-2">Tặng Voucher 200.000₫</span>
      <h4 className="fw-bold mb-2"><i className="bi bi-envelope-paper text-primary me-2" />Đăng Ký Nhận Tin Khuyến Mãi</h4>
      <p className="text-muted mb-3">Nhận sớm thông báo Flash Sale tour nội địa, vé máy bay giá tốt và cẩm nang du lịch cuối tuần.</p>
      <div className="input-group input-group-lg">
        <input className="form-control" type="email" placeholder="Nhập email nhận voucher 200K..." value={email} onChange={(e) => setEmail(e.target.value)} />
        <button className="btn btn-primary fw-bold px-4" onClick={() => email && setOk(true)}>Đăng ký</button>
      </div>
      {ok && <small className="text-success fw-semibold mt-2 d-block">Đăng ký nhận bản tin du lịch thành công!</small>}
    </div>
  );
}

/** 74. SocialMediaIntegration */
export function SocialMediaIntegration() {
  return (
    <div className="d-flex gap-2">
      <span className="btn btn-sm btn-outline-primary"><i className="bi bi-facebook" /></span>
      <span className="btn btn-sm btn-outline-danger"><i className="bi bi-youtube" /></span>
      <span className="btn btn-sm btn-outline-info"><i className="bi bi-tiktok" /></span>
      <span className="btn btn-sm btn-outline-warning"><i className="bi bi-instagram" /></span>
    </div>
  );
}

/** 75. LanguageManagement */
export function LanguageManagement() {
  const { languages, lang, changeLang } = useLanguage();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-translate text-primary me-2" />Quản Lý Đa Ngôn Ngữ ({languages.length} ngôn ngữ)</h6>
      <div className="d-flex flex-wrap gap-1">
        {languages.map((l) => (
          <button key={l.code} className={`btn btn-sm ${lang === l.code ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => changeLang(l.code)}>
            {l.flag} {l.name}
          </button>
        ))}
      </div>
    </div>
  );
}
