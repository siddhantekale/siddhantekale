import { Link } from 'react-router-dom';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto text-neutral-800">
      <Seo title="Page not found" description="This page doesn't exist." path="/404" />
      <h2 className="text-3xl font-heading font-medium text-neutral-900 mb-4">Page not found</h2>
      <p className="text-lg mb-6">That page doesn't exist.</p>
      <Link to="/about" className="text-neutral-500 hover:text-neutral-900 font-medium transition-colors">
        ← Back home
      </Link>
    </div>
  );
}
