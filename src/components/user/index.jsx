import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

/** 8. SocialLogin */
export function SocialLogin({ onSuccess }) {
  const { socialLogin } = useAuth();
  const handle = (provider) => {
    const res = socialLogin(provider);
    onSuccess?.(res.user);
  };
  return (
    <div className="d-grid gap-2">
      <button type="button" onClick={() => handle('Google')} className="btn btn-outline-danger btn-sm">
        <i className="bi bi-google me-2" />Đăng nhập bằng Google
      </button>
      <button type="button" onClick={() => handle('Facebook')} className="btn btn-outline-primary btn-sm">
        <i className="bi bi-facebook me-2" />Đăng nhập bằng Facebook
      </button>
      <button type="button" onClick={() => handle('Apple')} className="btn btn-outline-secondary btn-sm">
        <i className="bi bi-apple me-2" />Đăng nhập bằng Apple ID
      </button>
    </div>
  );
}

/** 3. UserLogin */
export function UserLogin({ onSuccess }) {
  const { login, users } = useAuth();
  const [identifier, setIdentifier] = useState('minhanh@vietwander.vn');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(identifier, password);
    if (!res.ok) setError(res.message);
    else {
      setError('');
      onSuccess?.(res.user);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="d-grid gap-3">
      {error && <div className="alert alert-danger py-2 small mb-0">{error}</div>}
      <div>
        <label className="form-label small fw-semibold">Email hoặc Tên đăng nhập</label>
        <input className="form-control" value={identifier} onChange={(e) => setIdentifier(e.target.value)} required />
      </div>
      <div>
        <label className="form-label small fw-semibold">Mật khẩu</label>
        <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>
      <div className="small text-muted">
        Tài khoản mẫu (mật khẩu <code>123456</code>):
        <div className="d-flex flex-wrap gap-1 mt-1">
          {users.slice(0, 3).map((u) => (
            <button key={u.id} type="button" className="btn btn-xs btn-sm btn-outline-info py-0" onClick={() => { setIdentifier(u.email); setPassword(u.password); }}>
              {u.role}: {u.email}
            </button>
          ))}
        </div>
      </div>
      <button type="submit" className="btn btn-primary fw-semibold">Đăng Nhập Hệ Thống</button>
    </form>
  );
}

/** 2. UserRegistration */
export function UserRegistration({ onSuccess }) {
  const { register } = useAuth();
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', password: '', role: 'traveler' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = register(form);
    if (res.ok) onSuccess?.(res.user);
  };

  return (
    <form onSubmit={handleSubmit} className="d-grid gap-2">
      <input className="form-control form-control-sm" placeholder="Họ và tên" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
      <input type="email" className="form-control form-control-sm" placeholder="Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className="form-control form-control-sm" placeholder="Số điện thoại" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      <input type="password" className="form-control form-control-sm" placeholder="Mật khẩu (>= 6 ký tự)" required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <select className="form-select form-select-sm" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
        <option value="traveler">Khách du lịch (Traveler)</option>
        <option value="partner">Đối tác nhà cung cấp (Partner)</option>
      </select>
      <button type="submit" className="btn btn-success btn-sm fw-semibold mt-1">Tạo Tài Khoản Mới (+500 điểm)</button>
    </form>
  );
}

/** 4. UserAuthentication */
export function UserAuthentication() {
  const { currentUser, logout } = useAuth();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-shield-lock text-primary me-2" />Trạng Thái Xác Thực (Auth Session)</h6>
      {currentUser ? (
        <div className="d-flex justify-content-between align-items-center">
          <span>Đã đăng nhập: <strong>{currentUser.email}</strong> ({currentUser.socialProvider})</span>
          <button className="btn btn-sm btn-outline-danger" onClick={logout}>Đăng xuất</button>
        </div>
      ) : (
        <span className="text-muted">Chưa đăng nhập phiên làm việc.</span>
      )}
    </div>
  );
}

/** 5. UserAuthorization */
export function UserAuthorization() {
  const { currentUser } = useAuth();
  const role = currentUser?.role || 'guest';
  const perms = {
    admin: ['Toàn quyền hệ thống', 'Duyệt hoàn tiền', 'Báo cáo doanh thu', 'Phân quyền RBAC'],
    partner: ['Quản lý tồn kho Tour/Phòng', 'Cài đặt giá động', 'Quét QR Check-in'],
    traveler: ['Đặt dịch vụ', 'Ví Vé QR', 'Đánh giá & Hỏi đáp'],
    guest: ['Xem danh mục & tìm kiếm'],
  };
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-key text-warning me-2" />Phân Quyền Truy Cập: <span className="badge text-bg-primary">{role.toUpperCase()}</span></h6>
      <div className="d-flex flex-wrap gap-1">
        {(perms[role] || perms.guest).map((p) => <span key={p} className="badge text-bg-light border">{p}</span>)}
      </div>
    </div>
  );
}

/** 6. UserProfile */
export function UserProfile() {
  const { currentUser, updateProfile } = useAuth();
  const [city, setCity] = useState(currentUser?.city || 'TP. Hồ Chí Minh');
  if (!currentUser) return null;
  return (
    <div className="vw-card p-3 small">
      <div className="d-flex align-items-center gap-3 mb-2">
        <img src={currentUser.avatar} alt={currentUser.fullName} width="54" height="54" className="rounded-circle object-fit-cover" />
        <div>
          <div className="fw-bold">{currentUser.fullName}</div>
          <div className="text-muted">{currentUser.email} · {currentUser.phone}</div>
        </div>
      </div>
      <div className="input-group input-group-sm">
        <input className="form-control" value={city} onChange={(e) => setCity(e.target.value)} />
        <button className="btn btn-outline-primary" onClick={() => updateProfile({ city })}>Cập nhật thành phố</button>
      </div>
    </div>
  );
}

/** 7. PasswordManagement */
export function PasswordManagement() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-lock text-danger me-2" />Quản Lý Mật Khẩu</h6>
      <div className="row g-2">
        <div className="col-md-4"><input type="password" className="form-control form-control-sm" placeholder="Mật khẩu hiện tại" /></div>
        <div className="col-md-4"><input type="password" className="form-control form-control-sm" placeholder="Mật khẩu mới" /></div>
        <div className="col-md-4"><button className="btn btn-sm btn-warning w-100" onClick={() => setSaved(true)}>Đổi mật khẩu</button></div>
      </div>
      {saved && <small className="text-success d-block mt-1">Đã cập nhật mật khẩu an toàn!</small>}
    </div>
  );
}

/** 9. CustomerManagement */
export function CustomerManagement() {
  const { users } = useAuth();
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-person-lines-fill text-info me-2" />Quản Lý Khách Hàng ({users.length})</h6>
      <div className="table-responsive">
        <table className="table table-sm mb-0">
          <thead><tr><th>Họ tên</th><th>Hạng</th><th>Điểm</th><th>Thành phố</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}><td>{u.fullName}</td><td><span className="badge text-bg-info">{u.tier}</span></td><td>{u.points.toLocaleString()}</td><td>{u.city}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** 10. UserNotification */
export function UserNotification() {
  const { currentUser } = useAuth();
  const list = currentUser?.notifications || [];
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-bell-fill text-warning me-2" />Thông Báo Cá Nhân ({list.length})</h6>
      {list.length === 0 ? <span className="text-muted">Không có thông báo mới.</span> : (
        <ul className="list-unstyled mb-0 d-grid gap-1">
          {list.map((n) => (
            <li key={n.id} className="border-bottom pb-1 d-flex justify-content-between">
              <span>{n.title}</span><small className="text-muted">{n.time}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** 1. UserManagement */
export function UserManagement() {
  const { users, setUsers } = useAuth();
  const toggleStatus = (id) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status: u.status === 'active' ? 'locked' : 'active' } : u)));
  };
  return (
    <div className="vw-card p-3 small">
      <h6 className="fw-bold mb-2"><i className="bi bi-people-fill text-primary me-2" />Quản Trị Tài Khoản Người Dùng</h6>
      <div className="table-responsive">
        <table className="table table-sm align-middle mb-0">
          <thead><tr><th>ID</th><th>Email</th><th>Vai trò</th><th>Trạng thái</th><th></th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td><td>{u.email}</td><td><span className="badge text-bg-secondary">{u.role}</span></td>
                <td><span className={`badge ${u.status === 'active' ? 'text-bg-success' : 'text-bg-danger'}`}>{u.status}</span></td>
                <td><button className="btn btn-sm btn-outline-secondary py-0" onClick={() => toggleStatus(u.id)}>Khóa/Mở</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
