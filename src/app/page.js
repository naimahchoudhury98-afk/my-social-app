import Link from "next/link";
import { auth } from "@clerk/nextjs/server";

export default async function Home() {
  const { userId } = await auth();

  return (
    <main className="flex min-h-[78vh] items-center justify-center">
      <section className="w-full max-w-4xl rounded-4x1 border border-white/50 bg-white/70 px-6 py-12 text-center shadow-2xl shadow-indigo-100 backdrop-blur-xl sm:px-10">
        <p className="mb-4 inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1 text-sm font-medium text-indigo-700">
          A soft social space for thoughts, moods and moments
        </p>

        <h1 className="mx-auto max-w-3xl text-4xl font-black tracking-tight text-slate-900 sm:text-6xl">
          Welcome to MoodMap 🗺️
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Share your mood with the world, post what you’re feeling, and explore
          other people’s corners of the map.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {userId ? (
            <>
              <Link
                href="/profile"
                className="rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
              >
                Go to My Profile
              </Link>

              <Link
                href="/posts"
                className="rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-800 shadow-sm hover:-translate-y-0.5 hover:shadow-md"
              >
                Explore Feed
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="rounded-full bg-slate-900 px-6 py-3 font-semibold text-white shadow-lg hover:bg-slate-800"
              >
                Sign in to get started
              </Link>

              <Link
                href="/sign-up"
                className="rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-800 shadow-sm hover:-translate-y-0.5 hover:shadow-md"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
