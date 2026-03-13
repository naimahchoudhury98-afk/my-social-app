import { db } from "@/utils/utilities";
import Link from "next/link";

export default async function PostsPage() {
  const posts = (await db.query(`
    SELECT posts.*, users.username, users.clerk_id AS user_clerk_id
    FROM posts
    JOIN users ON posts.clerk_id = users.clerk_id
    ORDER BY posts.created_at DESC
  `)).rows;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-500">
            Community Feed
          </p>
          <h1 className="text-4xl font-black tracking-tight text-slate-900">
            Feed 🗺️
          </h1>
          <p className="mt-2 text-slate-600">
            See what everybody’s feeling and sharing.
          </p>
        </div>

        <Link
          href="/posts/new"
          className="inline-flex rounded-full bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
        >
          Create New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-4x1 border border-white/50 bg-white/80 p-10 text-center shadow-xl shadow-indigo-100 backdrop-blur-xl">
          <p className="text-slate-500">No posts yet. Be the first one to post.</p>
        </div>
      ) : (
        <ul className="space-y-5">
          {posts.map((post) => (
            <li
              key={post.id}
              className="rounded-4x1 border border-white/50 bg-white/80 p-6 shadow-xl shadow-indigo-100 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <Link
                href={`/posts/${post.id}`}
                className="text-2xl font-bold tracking-tight text-slate-900 hover:text-indigo-600"
              >
                {post.title}
              </Link>

              <p className="mt-3 line-clamp-3 text-slate-600">
                {post.body}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-500">
                <span>by</span>
                <Link
                  href={`/users/${post.user_clerk_id}`}
                  className="font-semibold text-indigo-600 hover:underline"
                >
                  {post.username || "Anonymous"}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
