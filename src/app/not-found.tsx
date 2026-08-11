import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900 text-white p-6">
      <div className="text-center">
        <div className="text-8xl font-display font-bold text-accent-400 mb-2">404</div>
        <h1 className="font-display text-3xl font-bold mb-3">Page not found</h1>
        <p className="text-brand-300 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
