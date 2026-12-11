import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productsData from '../data/product.json';
import contentData from '../data/content.json';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { BreadcrumbTrail } from '../components/uiFramework';
import { MediaGalleryLightbox, VirtualTour360Viewer } from '../components/productDisplay';
import {
  ItineraryDayTimeline,
  InclusionExclusionList,
  RoomTypeComparisonTable,
  FlightSeatMapSelector,
  AvailabilityPriceCalendar,
  CancellationPolicyBadge,
  HostProviderProfileCard,
  SafetyHygieneCertificationBox,
  GuestCountRoomSelector,
} from '../components/bookingCheckout';
import {
  RatingBreakdownChart,
  VerifiedReviewCard,
  ReviewFilterSortBar,
  WriteReviewPhotoModal,
  TravelQAThread,
} from '../components/reviewsSupport';
import { GoogleMapsIntegration } from '../components/utilities';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { formatPrice } = useLanguage();

  const product = productsData.find((p) => p.id === id) || productsData[0];
  const [selectedDate, setSelectedDate] = useState('2026-12-26');
  const [guests, setGuests] = useState({ adults: 2, children: 0, rooms: 1 });
  const [selectedSeat, setSelectedSeat] = useState('2A');
  const [reviews, setReviews] = useState(contentData.reviews);
  const [minStar, setMinStar] = useState(0);

  const visibleReviews = reviews.filter((r) => minStar === 0 || r.rating >= minStar);

  const handleBookNow = () => {
    addToCart(product, { quantity: guests.adults, travelDate: selectedDate, guests });
    navigate('/cart');
  };

  return (
    <div className="container-xxl py-4 py-lg-5">
      <BreadcrumbTrail items={[{ label: 'Sản phẩm', to: '/products' }, { label: product.title }]} />

      <div className="row g-4">
        <div className="col-lg-8">
          <MediaGalleryLightbox images={product.gallery || [product.image]} title={product.title} />

          <div className="vw-card p-3 mb-3">
            <div className="d-flex flex-wrap gap-2 mb-2">
              <span className="badge vw-badge-gradient">{product.category}</span>
              <CancellationPolicyBadge policy={product.cancellationPolicy} />
            </div>
            <h2 className="fw-bold">{product.title}</h2>
            <p className="text-muted mb-2">
              <i className="bi bi-geo-alt-fill text-primary me-1" />{product.location} · ⭐ {product.rating} ({product.reviewCount} đánh giá)
            </p>
            <p>{product.description}</p>
            <div className="d-flex flex-wrap gap-1">
              {product.amenities.map((a) => (
                <span key={a} className="badge text-bg-light border"><i className="bi bi-check2 text-success me-1" />{a}</span>
              ))}
            </div>
          </div>

          <SafetyHygieneCertificationBox />
          <HostProviderProfileCard name={product.guideName} rating={product.rating} />
          <ItineraryDayTimeline itinerary={product.itinerary} />
          <InclusionExclusionList inclusions={product.inclusions} exclusions={product.exclusions} />

          {(product.type === 'hotel' || product.type === 'homestay') && <RoomTypeComparisonTable />}
          {product.type === 'flight' && <FlightSeatMapSelector selectedSeat={selectedSeat} onSelectSeat={setSelectedSeat} />}

          <VirtualTour360Viewer locationName={product.location} />
          <GoogleMapsIntegration lat={product.coordinates?.lat} lng={product.coordinates?.lng} place={product.location} />

          <div className="row g-3 mb-3">
            <div className="col-md-5"><RatingBreakdownChart /></div>
            <div className="col-md-7"><TravelQAThread /></div>
          </div>

          <WriteReviewPhotoModal onAddReview={(r) => setReviews([r, ...reviews])} />
          <ReviewFilterSortBar minStar={minStar} onChange={setMinStar} />
          {visibleReviews.map((r) => <VerifiedReviewCard key={r.id} review={r} />)}
        </div>

        <div className="col-lg-4">
          <div className="vw-card p-3 vw-sticky-sidebar">
            <div className="small text-muted">Giá chỉ từ</div>
            <div className="fs-3 fw-bold text-primary mb-2">{formatPrice(product.price)}</div>
            <AvailabilityPriceCalendar basePrice={product.price} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
            <GuestCountRoomSelector guests={guests} onChange={setGuests} />
            <div className="d-grid gap-2">
              <button className="btn btn-primary fw-bold" onClick={handleBookNow}>
                <i className="bi bi-bag-check me-2" />Đặt Ngay ({guests.adults} khách)
              </button>
              <button className="btn btn-outline-primary" onClick={() => addToCart(product, { quantity: guests.adults, travelDate: selectedDate, guests })}>
                <i className="bi bi-cart-plus me-2" />Thêm Vào Giỏ Hàng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
