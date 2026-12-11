import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

function BaseTravelCard({ product, typeBadge }) {
  const { formatPrice, t } = useLanguage();
  const { addToCart } = useCart();
  const { currentUser, toggleWishlist } = useAuth();
  const isFav = currentUser?.wishlist?.includes(product.id);

  return (
    <div className="vw-card vw-card-hover h-100 d-flex flex-column overflow-hidden">
      <div className="vw-img-zoom-wrap">
        <img src={product.image} alt={product.title} height="250" className="vw-img-cover" />
        <span className="badge vw-badge-gradient position-absolute top-0 start-0 m-3 px-3 py-2 fs-6">
          {typeBadge || product.category}
        </span>
        {product.discountPercent > 0 && (
          <span className="badge bg-danger position-absolute bottom-0 start-0 m-3 px-3 py-2 fs-6 shadow">
            Giảm {product.discountPercent}%
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3 shadow"
          style={{ width: 42, height: 42 }}
          title="Yêu thích"
        >
          <i className={`bi ${isFav ? 'bi-heart-fill text-danger' : 'bi-heart'} fs-5`} />
        </button>
      </div>
      <div className="p-4 d-flex flex-column flex-grow-1">
        <div className="text-muted fw-medium mb-2">
          <i className="bi bi-geo-alt-fill text-primary me-1" />{product.location}
        </div>
        <Link to={`/products/${product.id}`} className="text-decoration-none text-reset">
          <h5 className="fw-bold mb-2" style={{ lineHeight: 1.4 }}>{product.title}</h5>
        </Link>
        <div className="text-muted mb-3">
          <span className="badge text-bg-warning text-dark me-2">⭐ {product.rating}</span>
          <span>({product.reviewCount} đánh giá) · {product.duration}</span>
        </div>
        <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-end gap-2">
          <div>
            {product.originalPrice > product.price && (
              <div className="text-muted text-decoration-line-through small">
                {formatPrice(product.originalPrice)}
              </div>
            )}
            <div className="fw-bold text-primary fs-4">{formatPrice(product.price)}</div>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary px-3" onClick={() => addToCart(product)} title={t('addToCart')}>
              <i className="bi bi-cart-plus fs-5" />
            </button>
            <Link to={`/products/${product.id}`} className="btn btn-primary fw-semibold px-3">
              {t('bookNow')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 126. TourPackageCard */
export function TourPackageCard({ product }) {
  return <BaseTravelCard product={product} typeBadge="Tour Trọn Gói" />;
}
/** 127. HotelListingCard */
export function HotelListingCard({ product }) {
  return <BaseTravelCard product={product} typeBadge="Khách Sạn & Resort" />;
}
/** 128. HomestayVillaCard */
export function HomestayVillaCard({ product }) {
  return <BaseTravelCard product={product} typeBadge="Homestay & Villa" />;
}
/** 129. FlightTicketCard */
export function FlightTicketCard({ product }) {
  return <BaseTravelCard product={product} typeBadge="Vé Máy Bay" />;
}
/** 130. TrainBusTicketCard */
export function TrainBusTicketCard({ product }) {
  return <BaseTravelCard product={product} typeBadge="Tàu & Xe Du Lịch" />;
}
/** 131. CarRentalVehicleCard */
export function CarRentalVehicleCard({ product }) {
  return <BaseTravelCard product={product} typeBadge="Thuê Xe" />;
}
/** 132. ActivityExperienceCard */
export function ActivityExperienceCard({ product }) {
  return <BaseTravelCard product={product} typeBadge="Vé Tham Quan" />;
}
/** 133. CruiseShipCabinCard */
export function CruiseShipCabinCard({ product }) {
  return <BaseTravelCard product={product} typeBadge="Du Thuyền 5*" />;
}
/** 134. ComboDealBundleCard */
export function ComboDealBundleCard({ product }) {
  return <BaseTravelCard product={product} typeBadge="Combo Siêu Tiết Kiệm" />;
}

/** Smart dispatcher helper for Product cards */
export function ProductTypeCard({ product }) {
  switch (product.type) {
    case 'hotel': return <HotelListingCard product={product} />;
    case 'homestay': return <HomestayVillaCard product={product} />;
    case 'flight': return <FlightTicketCard product={product} />;
    case 'train_bus': return <TrainBusTicketCard product={product} />;
    case 'car': return <CarRentalVehicleCard product={product} />;
    case 'activity': return <ActivityExperienceCard product={product} />;
    case 'cruise': return <CruiseShipCabinCard product={product} />;
    case 'combo': return <ComboDealBundleCard product={product} />;
    default: return <TourPackageCard product={product} />;
  }
}

/** 135. FlashSaleCountdownCard */
export function FlashSaleCountdownCard({ product }) {
  const [secondsLeft, setSecondsLeft] = useState(5420);
  const { formatPrice } = useLanguage();
  const { addToCart } = useCart();

  useEffect(() => {
    const id = setInterval(() => setSecondsLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="vw-card vw-card-hover overflow-hidden border-danger border-2 h-100 d-flex flex-column">
      <div className="vw-flash-gradient px-3 py-2 d-flex justify-content-between align-items-center fw-bold">
        <span className="d-flex align-items-center gap-2">
          <span className="vw-live-dot" />
          FLASH SALE -{product.discountPercent}%
        </span>
        <div className="d-flex align-items-center gap-1 small">
          <span className="vw-countdown-box">{hrs}</span>:
          <span className="vw-countdown-box">{mins}</span>:
          <span className="vw-countdown-box">{secs}</span>
        </div>
      </div>
      <div className="vw-img-zoom-wrap">
        <img src={product.image} alt={product.title} height="200" className="vw-img-cover" />
      </div>
      <div className="p-4 flex-grow-1 d-flex flex-column">
        <Link to={`/products/${product.id}`} className="fw-bold fs-5 text-decoration-none text-reset d-block mb-2">
          {product.title}
        </Link>
        <div className="d-flex align-items-baseline gap-2 mb-2">
          <span className="text-danger fw-bold fs-4">{formatPrice(product.price)}</span>
          <span className="text-muted text-decoration-line-through small">{formatPrice(product.originalPrice)}</span>
        </div>
        <div className="progress mb-2" style={{ height: 8 }}>
          <div className="progress-bar bg-danger progress-bar-striped progress-bar-animated" style={{ width: '78%' }} />
        </div>
        <div className="mt-auto d-flex justify-content-between align-items-center pt-2">
          <span className="text-danger fw-semibold small"><i className="bi bi-fire me-1" />Chỉ còn {product.availableSlots} suất</span>
          <button className="btn btn-danger fw-bold px-3" onClick={() => addToCart(product)}>Chốt Ưu Đãi</button>
        </div>
      </div>
    </div>
  );
}

/** 136. MediaGalleryLightbox */
export function MediaGalleryLightbox({ images = [], title = 'Thư viện ảnh' }) {
  const [active, setActive] = useState(0);
  if (!images.length) return null;
  return (
    <div className="vw-card p-3 mb-4">
      <div className="vw-img-zoom-wrap rounded-3">
        <img src={images[active]} alt={title} className="vw-img-cover rounded-3" style={{ height: 420 }} />
      </div>
      {images.length > 1 && (
        <div className="d-flex gap-2 mt-3 overflow-auto">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`${title} ${i + 1}`}
              width="112"
              height="74"
              role="button"
              onClick={() => setActive(i)}
              className={`rounded-3 object-fit-cover border border-2 ${active === i ? 'border-primary' : 'border-transparent opacity-75'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/** 137. VirtualTour360Viewer */
export function VirtualTour360Viewer({ locationName = 'Vịnh Hạ Long' }) {
  const [angle, setAngle] = useState(0);
  return (
    <div className="vw-card p-4 mb-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold mb-0"><i className="bi bi-badge-vr text-primary me-2" />Tham Quan Thực Tế Ảo 360° — {locationName}</h5>
        <span className="badge text-bg-info fs-6">Góc nhìn: {angle}°</span>
      </div>
      <div className="bg-dark text-white rounded-4 p-5 text-center position-relative">
        <i className="bi bi-globe-asia-australia display-3 text-info" style={{ transform: `rotate(${angle}deg)`, display: 'inline-block', transition: 'transform 0.3s' }} />
        <p className="mt-3 mb-3 opacity-75">Kéo thanh trượt để xoay toàn cảnh 360° điểm đến</p>
        <input type="range" className="form-range w-75 mx-auto" min="0" max="360" value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
      </div>
    </div>
  );
}
