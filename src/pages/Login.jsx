import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BreadcrumbTrail } from '../components/uiFramework';
import { UserLogin, UserRegistration, SocialLogin, UserAuthentication, UserAuthorization } from '../components/user';

export default function Login() {
  const [mode, setMode] = useState('login');
  const navigate = useNavigate();

  const onSuccess = () => navigate('/account');

  return (
    <div className="container-xxl py-4 py-lg-5">
      <BreadcrumbTrail items={[{ label: 'Đăng nhập & Đăng ký' }]} />
      <div className="row justify-content-center g-4 mt-2">
        <div className="col-md-7 col-lg-6">
          <div className="vw-card p-4 p-md-5">
            <div className="text-center mb-4">
              <span className="badge vw-badge-gradient rounded-pill px-4 py-2 mb-2 fs-6">VietWander ID</span>
              <h2 className="fw-bold">{mode === 'login' ? 'Chào Mừng Trở Lại' : 'Đăng Ký Thành Viên Mới'}</h2>
              <p className="text-muted">Tích điểm đổi quà, quản lý E-Ticket QR & nhận ưu đãi riêng cho người Việt</p>
            </div>

            <div className="btn-group w-100 mb-3">
              <button className={`btn btn-sm ${mode === 'login' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setMode('login')}>
                Đăng nhập
              </button>
              <button className={`btn btn-sm ${mode === 'register' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setMode('register')}>
                Đăng ký
              </button>
            </div>

            {mode === 'login' ? <UserLogin onSuccess={onSuccess} /> : <UserRegistration onSuccess={onSuccess} />}

            <hr className="my-3" />
            <div className="text-center small text-muted mb-2">Hoặc tiếp tục nhanh với</div>
            <SocialLogin onSuccess={onSuccess} />
          </div>
        </div>

        <div className="col-md-6 col-lg-4 d-grid gap-3 align-content-start">
          <UserAuthentication />
          <UserAuthorization />
        </div>
      </div>
    </div>
  );
}
