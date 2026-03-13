import { auth } from "@clerk/nextjs/server";
import { db } from "@/utils/utilities";
import Link from "next/link";

export default async function ProfilePage() {
  const { userId } = await auth();

  let user = (await db.query("SELECT * FROM users WHERE clerk_id = $1", [userId])).rows[0];

  if (!user) {
    user = (await db.query(
      "INSERT INTO users (clerk_id) VALUES ($1) RETURNING *",
      [userId]
    )).rows[0];
  }

  const posts = (await db.query(
    "SELECT * FROM posts WHERE clerk_id = $1 ORDER BY created_at DESC",
    [userId]
  )).rows;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-4x1 border border-white/50 bg-white/80 p-8 shadow-xl shadow-indigo-100 backdrop-blur-xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-500">
              My Profile
            </p>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">
              {user.username || "Anonymous"}
            </h1>
            <p className="mt-4 max-w-2xl text-slate-600">
              {user.bio || "No bio yet"}
            </p>
          </div>

          <Link
            href="/profile/edit"
            className="rounded-full bg-indigo-600 px-5 py-3 text-center font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
          >
            Edit Profile
          </Link>
        </div>
      </section>

      <section className="rounded-4x1 border border-white/50 bg-white/80 p-8 shadow-xl shadow-indigo-100 backdrop-blur-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">My Posts</h2>
          <Link
            href="/posts/new"
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm hover:shadow"
          >
            + New Post
          </Link>
        </div>

        {posts.length === 0 ? (
          <div className="rounded-3xl bg-slate-50 px-6 py-10 text-center text-slate-500">
            You haven’t posted anything yet.
          </div>
        ) : (
          <ul className="space-y-4">
            {posts.map((post) => (
              <li
                key={post.id}
                className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <Link
                  href={`/posts/${post.id}`}
                  className="text-xl font-semibold text-slate-900 hover:text-indigo-600"
                >
                  {post.title}
                </Link>

                <p className="mt-2 line-clamp-2 text-slate-600">
                  {post.body}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
