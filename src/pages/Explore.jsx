import React, { useState } from 'react';
import { BreadcrumbTrail } from '../components/uiFramework';
import {
  SearchEngine,
  RecommendationEngine,
  GoogleMapsIntegration,
  WeatherInformation,
  CurrencyConversion,
  TravelItineraryPlanner,
  FavoriteManagement,
  TravelInsurance,
  APIIntegration,
  SecurityManagement,
} from '../components/utilities';
import {
  DestinationInformation,
  DestinationSearch,
  TouristAttraction,
  TravelGuide,
  DestinationGallery,
} from '../components/destination';
import { FlightSearch, TransportTracking, VehicleManagement } from '../components/transportation';
import { COMPONENT_GROUPS, TOTAL_COMPONENTS_COUNT } from '../components/ComponentRegistry';
import destinationData from '../data/destination.json';

export default function Explore() {
  const [selectedDest, setSelectedDest] = useState(destinationData.destinations[0]);
  const [tab, setTab] = useState('utilities');
  const [activeGroupId, setActiveGroupId] = useState(1);
  const [searchComp, setSearchComp] = useState('');

  const filteredGroups = COMPONENT_GROUPS.map((g) => ({
    ...g,
    filteredNames: g.names.filter((n) => n.toLowerCase().includes(searchComp.toLowerCase())),
  })).filter((g) => (searchComp ? g.filteredNames.length > 0 : g.id === activeGroupId));

  return (
    <div className="container-xxl py-4 py-lg-5">
      <BreadcrumbTrail items={[{ label: 'Khám phá, Tiện ích & 194 Modules' }]} />

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2 mb-3">
        <div>
          <h3 className="fw-bold mb-0">Khám Phá Điểm Đến & Hệ Sinh Thái Tiện Ích</h3>
          <small className="text-muted">Tích hợp đầy đủ {TOTAL_COMPONENTS_COUNT} React Components theo 19 phân hệ nghiệp vụ</small>
        </div>
        <div className="btn-group">
          <button className={`btn btn-sm ${tab === 'utilities' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setTab('utilities')}>
            Tiện ích & Điểm đến
          </button>
          <button className={`btn btn-sm ${tab === 'registry' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setTab('registry')}>
            Thư viện {TOTAL_COMPONENTS_COUNT} Components
          </button>
        </div>
      </div>

      {tab === 'utilities' ? (
        <div className="row g-3">
          <div className="col-lg-6 d-grid gap-3 align-content-start">
            <DestinationSearch onSelect={setSelectedDest} />
            <DestinationInformation destination={selectedDest} />
            <TouristAttraction destination={selectedDest} />
            <TravelGuide destination={selectedDest} />
            <DestinationGallery />
            <FlightSearch />
            <TransportTracking />
            <VehicleManagement />
          </div>
          <div className="col-lg-6 d-grid gap-3 align-content-start">
            <TravelItineraryPlanner />
            <SearchEngine />
            <RecommendationEngine />
            <WeatherInformation />
            <CurrencyConversion />
            <GoogleMapsIntegration place={selectedDest.name} />
            <FavoriteManagement />
            <TravelInsurance />
            <APIIntegration />
            <SecurityManagement />
          </div>
        </div>
      ) : (
        <div className="row g-3">
          <div className="col-lg-4">
            <div className="vw-card p-3">
              <input
                className="form-control form-control-sm mb-3"
                placeholder="Tìm tên component trong 194 module..."
                value={searchComp}
                onChange={(e) => setSearchComp(e.target.value)}
              />
              <div className="list-group list-group-flush small" style={{ maxHeight: 540, overflowY: 'auto' }}>
                {COMPONENT_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => { setActiveGroupId(g.id); setSearchComp(''); }}
                    className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${activeGroupId === g.id && !searchComp ? 'active' : ''}`}
                  >
                    <span>{g.title}</span>
                    <span className="badge text-bg-secondary">{g.names.length}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            {filteredGroups.map((group) => (
              <div key={group.id} className="mb-4">
                <h5 className="fw-bold text-primary mb-3">{group.title} ({group.filteredNames.length} components)</h5>
                <div className="d-grid gap-3">
                  {group.filteredNames.map((compName) => {
                    const Comp = group.module[compName];
                    return (
                      <div key={compName} className="border rounded-3 p-2 bg-body-tertiary">
                        <div className="d-flex justify-content-between align-items-center mb-2 px-1">
                          <code className="fw-bold">&lt;{compName} /&gt;</code>
                          <span className="badge text-bg-success">Mounted</span>
                        </div>
                        {Comp ? <Comp /> : <span className="text-danger small">Missing export</span>}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
