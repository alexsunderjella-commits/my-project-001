import React from 'react';
import * as userMod from './user';
import * as destMod from './destination';
import * as tourMod from './tour';
import * as accMod from './accommodation';
import * as transMod from './transportation';
import * as payMod from './payment';
import * as csMod from './customerService';
import * as cmMod from './contentMarketing';
import * as arMod from './adminReporting';
import * as utilMod from './utilities';
import * as uiMod from './uiFramework';
import * as sdMod from './searchDiscovery';
import * as fmMod from './filteringMap';
import * as pdMod from './productDisplay';
import * as bcMod from './bookingCheckout';
import * as aeMod from './accountExperience';
import * as rsMod from './reviewsSupport';
import * as poMod from './partnerOperations';
import * as aaMod from './adminAnalytics';

export const COMPONENT_GROUPS = [
  { id: 1, title: '1. User Management', module: userMod, names: ['UserManagement', 'UserRegistration', 'UserLogin', 'UserAuthentication', 'UserAuthorization', 'UserProfile', 'PasswordManagement', 'SocialLogin', 'CustomerManagement', 'UserNotification'] },
  { id: 2, title: '2. Destination Management', module: destMod, names: ['DestinationManagement', 'DestinationInformation', 'DestinationSearch', 'DestinationCategory', 'TouristAttraction', 'TravelGuide', 'DestinationGallery'] },
  { id: 3, title: '3. Tour Management', module: tourMod, names: ['TourManagement', 'TourInformation', 'TourSearch', 'TourCategory', 'TourSchedule', 'TourBooking', 'TourAvailability', 'TourPricing', 'TourGuideManagement', 'TourCancellation'] },
  { id: 4, title: '4. Accommodation Management', module: accMod, names: ['HotelManagement', 'HotelInformation', 'HotelSearch', 'RoomManagement', 'RoomAvailability', 'RoomBooking', 'RoomPricing', 'CheckInManagement', 'CheckOutManagement'] },
  { id: 5, title: '5. Transportation Management', module: transMod, names: ['TransportationManagement', 'FlightSearch', 'FlightBooking', 'BusBooking', 'TrainBooking', 'CarRental', 'VehicleManagement', 'TransportSchedule', 'TicketManagement', 'TransportTracking'] },
  { id: 6, title: '6. Payment Management', module: payMod, names: ['PaymentManagement', 'OnlinePayment', 'PaymentGateway', 'PaymentVerification', 'TransactionManagement', 'InvoiceManagement', 'RefundManagement', 'DiscountManagement', 'CouponManagement', 'PricingCalculation'] },
  { id: 7, title: '7. Customer Service Management', module: csMod, names: ['CustomerSupport', 'CustomerFeedback', 'ReviewManagement', 'RatingSystem', 'ComplaintManagement', 'FAQManagement', 'EmailNotification', 'SMSNotification', 'CustomerHistory'] },
  { id: 8, title: '8. Content and Marketing Management', module: cmMod, names: ['ContentManagement', 'TravelBlog', 'NewsManagement', 'ImageManagement', 'VideoManagement', 'AdvertisementManagement', 'BannerManagement', 'NewsletterManagement', 'SocialMediaIntegration', 'LanguageManagement'] },
  { id: 9, title: '9. Administration and Reporting', module: arMod, names: ['AdminManagement', 'DashboardManagement', 'SystemConfiguration', 'RoleManagement', 'PermissionManagement', 'BookingReport', 'RevenueReport', 'CustomerReport', 'ActivityLog', 'DatabaseManagement'] },
  { id: 10, title: '10. Utilities and Integration', module: utilMod, names: ['SearchEngine', 'RecommendationEngine', 'GoogleMapsIntegration', 'WeatherInformation', 'CurrencyConversion', 'TravelItineraryPlanner', 'FavoriteManagement', 'TravelInsurance', 'APIIntegration', 'SecurityManagement'] },
  { id: 11, title: '11. UI Framework and Navigation', module: uiMod, names: ['NavbarHeader', 'FooterSitemap', 'MobileBottomTabBar', 'BreadcrumbTrail', 'LanguageCurrencySwitcher', 'ThemeToggleSwitch', 'GlobalAnnouncementBanner', 'CookieConsentModal', 'QuickAccessFloatingMenu', 'ErrorPageFallback'] },
  { id: 12, title: '12. Search and Discovery', module: sdMod, names: ['HeroSearchBanner', 'MultiServiceSearchTabs', 'SmartAutocompleteSearchBar', 'RecentSearchHistoryChips', 'TrendingDestinationsGrid', 'SeasonalTravelCarousel', 'TravelInspirationStoryCard', 'NearbyAttractionsRadar', 'VoiceSearchTrigger', 'SavedSearchAlertButton'] },
  { id: 13, title: '13. Filtering and Map Components', module: fmMod, names: ['AdvancedFilterSidebar', 'PriceRangeSliderFilter', 'StarRatingCheckboxGroup', 'AmenityIconFilterChips', 'SortResultsDropdown', 'ActiveFilterTagsBar', 'InteractiveGeoMapView', 'MapPricePinMarker', 'MapClusterBubble', 'DistanceRadiusSelector'] },
  { id: 14, title: '14. Travel Product Display and Media', module: pdMod, names: ['TourPackageCard', 'HotelListingCard', 'HomestayVillaCard', 'FlightTicketCard', 'TrainBusTicketCard', 'CarRentalVehicleCard', 'ActivityExperienceCard', 'CruiseShipCabinCard', 'ComboDealBundleCard', 'FlashSaleCountdownCard', 'MediaGalleryLightbox', 'VirtualTour360Viewer'] },
  { id: 15, title: '15. Booking and Checkout', module: bcMod, names: ['ItineraryDayTimeline', 'InclusionExclusionList', 'RoomTypeComparisonTable', 'FlightSeatMapSelector', 'AvailabilityPriceCalendar', 'CancellationPolicyBadge', 'HostProviderProfileCard', 'SafetyHygieneCertificationBox', 'GuestCountRoomSelector', 'TravelCartDrawer', 'PassengerDetailsForm', 'PassportVisaInfoInput', 'AddOnInsuranceSelector', 'AirportTransferPicker', 'PromoVoucherInputBox', 'PriceBreakdownSummary', 'PaymentGatewaySelector', 'BookingConfirmationReceipt'] },
  { id: 16, title: '16. Account and Traveler Experience', module: aeMod, names: ['UserAuthModal', 'TwoFactorVerifyPrompt', 'TravelerProfileSettings', 'SavedTravelersList', 'MyBookingsDashboard', 'ETicketQRWallet', 'WishlistCollectionBoard', 'LoyaltyTierProgressBar', 'PointsRedemptionCatalog', 'ReferralInviteWidget'] },
  { id: 17, title: '17. Reviews and Customer Support', module: rsMod, names: ['RatingBreakdownChart', 'VerifiedReviewCard', 'ReviewFilterSortBar', 'WriteReviewPhotoModal', 'TravelQAThread', 'TravelerBlogArticleCard', 'LiveSupportChatWidget', 'EmergencySOSContactCard', 'DisputeRefundRequestForm', 'FAQAccordionPanel'] },
  { id: 18, title: '18. Partner and Supplier Operations', module: poMod, names: ['PartnerOnboardingWizard', 'InventoryQuotaManager', 'DynamicPricingRuleEditor', 'BlackoutDatesCalendar', 'TourGuideAssignmentBoard', 'CheckInQRScannerView', 'PartnerPayoutStatement', 'ServiceVerificationBadge', 'PartnerPerformanceScorecard', 'SupplierMessageInbox'] },
  { id: 19, title: '19. Admin Analytics and System Control', module: aaMod, names: ['AdminKPISummaryRow', 'RevenueAnalyticsChart', 'BookingOrderDataTable', 'RefundApprovalQueue', 'PromoCampaignBuilder', 'FraudDetectionAlertPanel', 'AuditActivityLogTable', 'RolePermissionMatrix', 'SystemNotificationCenter'] },
];

export const TOTAL_COMPONENTS_COUNT = COMPONENT_GROUPS.reduce((s, g) => s + g.names.length, 0);
