import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

/** 100. LanguageCurrencySwitcher */
export function LanguageCurrencySwitcher() {
  const { lang, changeLang, currency, changeCurrency, languages, currencies } = useLanguage();
  return (
    <div className="d-flex align-items-center gap-1">
      <select
        aria-label="Language"
        className="form-select form-select-sm w-auto"
        value={lang}
        onChange={(e) => changeLang(e.target.value)}
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code}>
            {l.flag} {l.name}
          </option>
        ))}
      </select>
      <select
        aria-label="Currency"
        className="form-select form-select-sm w-auto"
        value={currency}
        onChange={(e) => changeCurrency(e.target.value)}
      >
        {currencies.map((c) => (
          <option key={c.code} value={c.code}>
            {c.code} ({c.symbol})
          </option>
        ))}
      </select>
    </div>
  );
}

/** 101. ThemeToggleSwitch */
export function ThemeToggleSwitch() {
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center gap-1"
      title={isDark ? t('lightMode') : t('darkMode')}
    >
      <i className={`bi ${isDark ? 'bi-sun-fill text-warning' : 'bi-moon-stars-fill'}`} />
      <span className="d-none d-xl-inline">{isDark ? t('lightMode') : t('darkMode')}</span>
    </button>
  );
}

/** 102. GlobalAnnouncementBanner */
export function GlobalAnnouncementBanner() {
  const [visible, setVisible] = useState(true);
  const { t } = useLanguage();
  if (!visible) return null;
  return (
    <div className="vw-flash-gradient py-1 px-3 small d-flex justify-content-between align-items-center">
      <div className="mx-auto text-center fw-medium">{t('announcement')}</div>
      <button
        type="button"
        className="btn-close btn-close-white btn-sm"
        aria-label="Close"
        onClick={() => setVisible(false)}
      />
    </div>
  );
}

/** 96. NavbarHeader */
export function NavbarHeader() {
  const { t } = useLanguage();
  const { currentUser, logout } = useAuth();
  const { cartItems, setDrawerOpen } = useCart();
  const totalQty = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <header className="sticky-top">
      <GlobalAnnouncementBanner />
      <nav className="navbar navbar-expand-xl vw-navbar py-3">
        <div className="container-xxl gap-2">
          <Link className="navbar-brand vw-brand-pill fw-bold fs-5 d-flex align-items-center gap-2 m-0" to="/">
            <span className="badge vw-badge-gradient rounded-circle p-2 shadow-sm d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
              <i className="bi bi-compass-fill fs-5" />
            </span>
            <div className="lh-1">
              <div>{t('brand')}</div>
              <small className="text-muted fw-normal" style={{ fontSize: '0.68rem' }}>Du Lịch Việt 4.0</small>
            </div>
          </Link>

          <button
            className="navbar-toggler rounded-pill px-3"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse justify-content-between gap-2 mt-2 mt-xl-0" id="mainNav">
            <ul className="navbar-nav vw-nav-pill-group mx-xl-auto mb-2 mb-xl-0 gap-1 align-items-xl-center">
              <li className="nav-item">
                <NavLink className="nav-link vw-nav-link" to="/">{t('navHome')}</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link vw-nav-link" to="/products">{t('navProducts')}</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link vw-nav-link" to="/explore">{t('navExplore')}</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link vw-nav-link" to="/support">{t('navSupport')}</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link vw-nav-link" to="/partner">{t('navPartner')}</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link vw-nav-link" to="/admin">{t('navAdmin')}</NavLink>
              </li>
            </ul>

            <div className="vw-action-pill-group d-flex flex-wrap align-items-center gap-2">
              <LanguageCurrencySwitcher />
              <ThemeToggleSwitch />
              <button
                type="button"
                className="btn btn-sm btn-outline-primary rounded-pill position-relative px-3"
                onClick={() => setDrawerOpen(true)}
                title={t('navCart')}
              >
                <i className="bi bi-cart3" />
                {totalQty > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {totalQty}
                  </span>
                )}
              </button>
              <Link className="btn btn-sm btn-outline-info rounded-pill fw-semibold px-3" to="/cart">
                {t('navCart')}
              </Link>
              {currentUser ? (
                <div className="dropdown">
                  <button
                    className="btn btn-sm btn-primary rounded-pill dropdown-toggle d-flex align-items-center gap-2 fw-semibold px-3"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.fullName}
                      width="22"
                      height="22"
                      className="rounded-circle object-fit-cover"
                    />
                    <span className="d-none d-md-inline">{currentUser.fullName.split(' ').slice(-1)[0]}</span>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end rounded-4 shadow">
                    <li><Link className="dropdown-item" to="/account"><i className="bi bi-person me-2" />{t('navAccount')}</Link></li>
                    <li><Link className="dropdown-item" to="/login"><i className="bi bi-arrow-repeat me-2" />Đổi tài khoản</Link></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item text-danger" onClick={logout}>
                        <i className="bi bi-box-arrow-right me-2" />Đăng xuất
                      </button>
                    </li>
                  </ul>
                </div>
              ) : (
                <Link className="btn btn-sm btn-primary rounded-pill fw-semibold px-3" to="/login">
                  <i className="bi bi-person-circle me-1" />{t('navLogin')}
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

/** 97. FooterSitemap */
export function FooterSitemap() {
  const { t } = useLanguage();
  return (
    <footer className="border-top mt-5 py-5 bg-body-tertiary">
      <div className="container-xxl">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5 className="fw-bold d-flex align-items-center gap-2">
              <i className="bi bi-compass-fill text-primary" /> {t('brand')}
            </h5>
            <p className="text-muted small">{t('tagline')}. Nền tảng đặt tour, khách sạn, vé máy bay, tàu xe và trải nghiệm du lịch hàng đầu Việt Nam.</p>
            <div className="d-flex gap-2">
              <span className="badge text-bg-primary">IATA Certified</span>
              <span className="badge text-bg-success">SSL 256-bit</span>
              <span className="badge text-bg-warning">24/7 Support</span>
            </div>
          </div>
          <div className="col-6 col-lg-2">
            <h6 className="fw-semibold">Dịch vụ</h6>
            <ul className="list-unstyled small d-grid gap-1">
              <li><Link className="text-decoration-none text-muted" to="/products?type=tour">Tour Du Lịch</Link></li>
              <li><Link className="text-decoration-none text-muted" to="/products?type=hotel">Khách Sạn & Resort</Link></li>
              <li><Link className="text-decoration-none text-muted" to="/products?type=flight">Vé Máy Bay</Link></li>
              <li><Link className="text-decoration-none text-muted" to="/products?type=combo">Combo Tiết Kiệm</Link></li>
            </ul>
          </div>
          <div className="col-6 col-lg-3">
            <h6 className="fw-semibold">Hệ sinh thái</h6>
            <ul className="list-unstyled small d-grid gap-1">
              <li><Link className="text-decoration-none text-muted" to="/explore">Bản đồ & 194 Modules</Link></li>
              <li><Link className="text-decoration-none text-muted" to="/partner">Cổng Đối Tác & Nhà Cung Cấp</Link></li>
              <li><Link className="text-decoration-none text-muted" to="/admin">Trung Tâm Quản Trị</Link></li>
              <li><Link className="text-decoration-none text-muted" to="/support">Blog & Hỗ Trợ Khách Hàng</Link></li>
            </ul>
          </div>
          <div className="col-lg-3">
            <h6 className="fw-semibold">Tổng đài hỗ trợ</h6>
            <p className="small text-muted mb-1"><i className="bi bi-telephone-fill text-primary me-2" />1900 6868 99 (24/7)</p>
            <p className="small text-muted mb-1"><i className="bi bi-envelope-fill text-primary me-2" />cskh@vietwander.vn</p>
            <p className="small text-muted mb-0"><i className="bi bi-geo-alt-fill text-primary me-2" />120 Nguyễn Huệ, Q.1, TP.HCM</p>
          </div>
        </div>
        <hr className="my-4" />
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center small text-muted">
          <span>© 2026 VietWander Travel System — Built with ReactJS, React Router & Bootstrap 5.</span>
          <span>194 Modules Architecture Ready</span>
        </div>
      </div>
    </footer>
  );
}

/** 98. MobileBottomTabBar */
export function MobileBottomTabBar() {
  const { cartItems } = useCart();
  const { t } = useLanguage();
  return (
    <div className="vw-mobile-tabbar d-lg-none py-1 px-2">
      <div className="d-flex justify-content-around text-center small">
        <NavLink to="/" className="text-decoration-none py-1 text-reset">
          <i className="bi bi-house-door d-block fs-5" />
          <span style={{ fontSize: '0.7rem' }}>{t('navHome')}</span>
        </NavLink>
        <NavLink to="/products" className="text-decoration-none py-1 text-reset">
          <i className="bi bi-grid d-block fs-5" />
          <span style={{ fontSize: '0.7rem' }}>Dịch vụ</span>
        </NavLink>
        <NavLink to="/explore" className="text-decoration-none py-1 text-reset">
          <i className="bi bi-compass d-block fs-5" />
          <span style={{ fontSize: '0.7rem' }}>Khám phá</span>
        </NavLink>
        <NavLink to="/cart" className="text-decoration-none py-1 text-reset position-relative">
          <i className="bi bi-cart3 d-block fs-5" />
          <span style={{ fontSize: '0.7rem' }}>{t('navCart')} ({cartItems.length})</span>
        </NavLink>
        <NavLink to="/account" className="text-decoration-none py-1 text-reset">
          <i className="bi bi-person d-block fs-5" />
          <span style={{ fontSize: '0.7rem' }}>{t('navAccount')}</span>
        </NavLink>
      </div>
    </div>
  );
}

/** 99. BreadcrumbTrail */
export function BreadcrumbTrail({ items = [] }) {
  return (
    <nav aria-label="breadcrumb" className="my-2">
      <ol className="breadcrumb small mb-0">
        <li className="breadcrumb-item"><Link to="/">Trang chủ</Link></li>
        {items.map((it, idx) => (
          <li key={idx} className={`breadcrumb-item ${idx === items.length - 1 ? 'active' : ''}`}>
            {it.to && idx !== items.length - 1 ? <Link to={it.to}>{it.label}</Link> : it.label}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** 103. CookieConsentModal */
export function CookieConsentModal() {
  const [accepted, setAccepted] = useState(() => localStorage.getItem('vw_cookie') === '1');
  if (accepted) return null;
  const accept = () => {
    localStorage.setItem('vw_cookie', '1');
    setAccepted(true);
  };
  return (
    <div className="position-fixed bottom-0 start-0 m-3 p-3 vw-card shadow-lg" style={{ maxWidth: 360, zIndex: 1040 }}>
      <div className="d-flex align-items-start gap-2">
        <i className="bi bi-cookie fs-4 text-warning" />
        <div>
          <h6 className="fw-bold mb-1">Tùy chọn Cookie & Quyền riêng tư</h6>
          <p className="small text-muted mb-2">Chúng tôi sử dụng cookie để cá nhân hóa gợi ý tour và lưu giỏ hàng của bạn.</p>
          <div className="d-flex gap-2">
            <button className="btn btn-sm btn-primary" onClick={accept}>Đồng ý tất cả</button>
            <button className="btn btn-sm btn-outline-secondary" onClick={accept}>Chỉ thiết yếu</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 104. QuickAccessFloatingMenu */
export function QuickAccessFloatingMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="vw-quick-fab d-flex flex-column align-items-end gap-2">
      {open && (
        <div className="vw-card p-2 d-grid gap-1 shadow">
          <Link to="/support" className="btn btn-sm btn-outline-primary text-start">
            <i className="bi bi-chat-dots me-2" />Live Chat CSKH
          </Link>
          <Link to="/explore" className="btn btn-sm btn-outline-info text-start">
            <i className="bi bi-calculator me-2" />Đổi tiền & Thời tiết
          </Link>
          <Link to="/account" className="btn btn-sm btn-outline-success text-start">
            <i className="bi bi-qr-code me-2" />Ví Vé QR
          </Link>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="btn btn-primary rounded-circle shadow-lg d-flex align-items-center justify-content-center"
        style={{ width: 52, height: 52 }}
        title="Truy cập nhanh"
      >
        <i className={`bi ${open ? 'bi-x-lg' : 'bi-headset'} fs-5`} />
      </button>
    </div>
  );
}

/** 105. ErrorPageFallback */
export function ErrorPageFallback({ code = '404', title = 'Không tìm thấy trang du lịch này', message = 'Đường dẫn có thể đã thay đổi hoặc dịch vụ tạm ngừng phục vụ.' }) {
  return (
    <div className="container py-5 text-center">
      <div className="vw-card p-5 mx-auto" style={{ maxWidth: 540 }}>
        <div className="display-1 fw-bold text-primary">{code}</div>
        <h3 className="fw-bold mt-2">{title}</h3>
        <p className="text-muted">{message}</p>
        <div className="d-flex justify-content-center gap-2 mt-3">
          <Link to="/" className="btn btn-primary"><i className="bi bi-house me-1" />Về Trang Chủ</Link>
          <Link to="/products" className="btn btn-outline-primary">Xem Dịch Vụ</Link>
        </div>
      </div>
    </div>
  );
}
