import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useUser } from '../hooks/useDb';

export function RequireLogin({ children }: { children: ReactNode }) {
  const user = useUser();
  const location = useLocation();
  if (user) return <>{children}</>;
  return (
    <div className="card mt-6 p-8 text-center">
      <p className="mb-3 text-muted">এই পেজ দেখতে লগইন করুন।</p>
      <Link className="btn-primary" to="/login" state={{ from: location.pathname }}>Login</Link>
    </div>
  );
}
