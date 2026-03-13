"use client";

export default function Error({ error, reset }) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-xl rounded-4x1 border border-white/50 bg-white/75 p-10 text-center shadow-2xl shadow-rose-100 backdrop-blur-xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
          Oops
        </p>

        <h1 className="text-4xl font-black tracking-tight text-slate-900">
          Something went wrong 😬
        </h1>

        <p className="mt-4 wrap-break-words text-slate-600">
          {error.message || "An unexpected error happened."}
        </p>

        <button
          onClick={() => reset()}
          className="mt-8 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white shadow-lg hover:bg-slate-800"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
