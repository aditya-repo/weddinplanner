import Link from "next/link";

// app/not-found.tsx
export default function NotFound() {
    return (
      <div className="text-center py-20 py-50">
        <h1 className="text-4xl font-bold mb-8">404 - Page Not Found</h1>
        <p>The page you’re looking for doesn’t exist.</p>
        <Link href="/" className="text-blue-600 underline"><div className="py-3">Return to homepage</div></Link>
      </div>
    );
  }
  