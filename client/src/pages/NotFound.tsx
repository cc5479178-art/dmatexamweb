import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-site py-24 text-center">
      <p className="font-heading text-7xl font-extrabold text-coral">404</p>
      <h1 className="mt-4 font-heading text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="btn-primary mt-8">
        Back to home
      </Link>
    </div>
  );
}
