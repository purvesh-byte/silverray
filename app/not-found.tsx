import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-950 px-6 text-white">
      <div className="max-w-lg text-center">
        <h1 className="text-7xl font-bold text-amber-400">404</h1>

        <h2 className="mt-6 text-3xl font-semibold">
          Page Not Found
        </h2>

        <p className="mt-4 text-stone-300">
          Sorry, the page you&#39;re looking for doesn&#39;t exist or has been moved.
        </p>

        <Link
          href="/"
          className="mt-8 inline-block rounded-xl bg-amber-500 px-6 py-3 font-medium text-black transition hover:bg-amber-400"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}