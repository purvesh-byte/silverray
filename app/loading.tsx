export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-950">
      <div className="text-center">
        <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-stone-700 border-t-amber-400"></div>

        <h2 className="mt-6 text-2xl font-semibold text-white">
          SilverRay Villa
        </h2>

        <p className="mt-2 text-stone-400">
          Preparing your luxury getaway...
        </p>
      </div>
    </main>
  );
}