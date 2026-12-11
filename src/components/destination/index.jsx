import React, { useState } from 'react';
import destinationData from '../../data/destination.json';

/** 11. DestinationManagement */
export function DestinationManagement() {
  const [items, setItems] = useState(destinationData.destinations);
  const [name, setName] = useState('');
  const add = () => {
    if (!name.trim()) return;
    setItems([...items, { id: `DEST-${items.length + 10}`, name, country: 'Việt Nam', region: 'Mới', category: 'Khám phá', toursCount: 5, hotelsCount: 12, avgTemp: '25°C', image: items[0].image, attractions: [], description: 'Điểm đến mới thêm.' }]);
    setName('');
  };
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-geo-alt-fill text-primary me-2" />Quản Lý Điểm Đến ({items.length})</h6>
      <div className="input-group input-group-sm mb-2">
        <input className="form-control" placeholder="Thêm điểm đến mới (VD: Quy Nhơn)" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn btn-primary" onClick={add}>Thêm</button>
      </div>
      <div className="d-flex flex-wrap gap-1">
        {items.map((d) => <span key={d.id} className="badge text-bg-light border">{d.name} ({d.toursCount})</span>)}
      </div>
    </div>
  );
}

/** 12. DestinationInformation */
export function DestinationInformation({ destination = destinationData.destinations[0] }) {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold">{destination.name} — {destination.country}</h6>
      <p className="text-muted mb-2">{destination.description}</p>
      <div className="d-flex flex-wrap gap-2">
        <span className="badge text-bg-info">Mùa đẹp: {destination.bestSeason}</span>
        <span className="badge text-bg-warning">Thời tiết: {destination.avgTemp} · {destination.weather}</span>
      </div>
    </div>
  );
}

/** 13. DestinationSearch */
export function DestinationSearch({ onSelect }) {
  const [q, setQ] = useState('');
  const matched = destinationData.destinations.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2">Tìm Kiếm Điểm Đến</h6>
      <input className="form-control form-control-sm mb-2" placeholder="Nhập tên điểm đến..." value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="d-flex flex-wrap gap-1">
        {matched.map((d) => (
          <button key={d.id} className="btn btn-sm btn-outline-primary" onClick={() => onSelect?.(d)}>{d.name}</button>
        ))}
      </div>
    </div>
  );
}

/** 14. DestinationCategory */
export function DestinationCategory({ active, onChange }) {
  const cats = ['Tất cả', 'Di Sản & Biển Đảo', 'Nghỉ Dưỡng Đảo Ngọc', 'Núi Rừng & Săn Mây', 'Văn Hóa & Biển', 'Quốc Tế & Ẩm Thực'];
  return (
    <div className="d-flex flex-wrap gap-1 mb-2">
      {cats.map((c) => (
        <button key={c} className={`btn btn-sm ${active === c ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => onChange?.(c)}>{c}</button>
      ))}
    </div>
  );
}

/** 15. TouristAttraction */
export function TouristAttraction({ destination = destinationData.destinations[0] }) {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-camera-fill text-danger me-2" />Điểm Tham Quan Nổi Bật tại {destination.name}</h6>
      <ul className="mb-0">
        {destination.attractions.map((a) => <li key={a}>{a}</li>)}
      </ul>
    </div>
  );
}

/** 16. TravelGuide */
export function TravelGuide({ destination = destinationData.destinations[0] }) {
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-1"><i className="bi bi-journal-bookmark text-success me-2" />Cẩm Nang Du Lịch {destination.name}</h6>
      <p className="text-muted mb-0">{destination.guideTips}</p>
    </div>
  );
}

/** 17. DestinationGallery */
export function DestinationGallery() {
  return (
    <div className="row g-2">
      {destinationData.destinations.map((d) => (
        <div key={d.id} className="col-6 col-md-4">
          <div className="position-relative rounded overflow-hidden">
            <img src={d.image} alt={d.name} height="110" className="vw-img-cover" />
            <span className="badge bg-dark bg-opacity-75 position-absolute bottom-0 start-0 m-1">{d.name}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
