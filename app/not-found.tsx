import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow mb-6">404</p>
      <h1 className="text-section-mobile md:text-section-desktop font-display font-medium text-ink">
        Looks like this page moved.
      </h1>
      <p className="mt-5 max-w-md text-ink-secondary">
        The page you&apos;re looking for doesn&apos;t exist or has been moved elsewhere.
      </p>
      <Link href="/" className="btn-primary mt-10">
        Back to Home
      </Link>
    </main>
  );
}
