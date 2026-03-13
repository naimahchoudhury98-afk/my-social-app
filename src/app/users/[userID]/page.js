import { db } from "@/utils/utilities";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function UserProfilePage({ params }) {
  const slug = await params;

  const user = (await db.query(
    "SELECT * FROM users WHERE clerk_id = $1", [slug.userID]
  )).rows[0];

  if (!user) notFound();

  const posts = (await db.query(
    "SELECT * FROM posts WHERE clerk_id = $1 ORDER BY created_at DESC", [slug.userID]
  )).rows;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="rounded-4x1 border border-white/50 bg-white/80 p-8 shadow-xl shadow-indigo-100 backdrop-blur-xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-500">
          User Profile
        </p>

        <h1 className="text-4xl font-black tracking-tight text-slate-900">
          {user.username || "Anonymous"}&apos;s Profile
        </h1>

        <p className="mt-4 max-w-2xl text-slate-600">
          {user.bio || "No bio yet"}
        </p>
      </section>

      <section className="rounded-4x1 border border-white/50 bg-white/80 p-8 shadow-xl shadow-indigo-100 backdrop-blur-xl">
        <h2 className="mb-6 text-2xl font-bold text-slate-900">Posts</h2>

        {posts.length === 0 ? (
          <div className="rounded-3xl bg-slate-50 px-6 py-10 text-center text-slate-500">
            No posts yet.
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
