import Link from "next/link";

export default function PostNotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-xl rounded-4x1 border border-white/50 bg-white/75 p-10 text-center shadow-2xl shadow-indigo-100 backdrop-blur-xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-indigo-500">
          Missing Post
        </p>
        <h1 className="text-4xl font-black tracking-tight text-slate-900">
          Post not found
        </h1>
        <p className="mt-4 text-slate-600">
          That post isn’t here anymore, or the link is broken.
        </p>

        <Link
          href="/posts"
          className="mt-8 inline-block rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
        >
          Back to Feed
        </Link>
      </div>
    </div>
  );
}
