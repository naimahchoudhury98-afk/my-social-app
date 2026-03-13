import { db } from "@/utils/utilities";
import { notFound, redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import Link from "next/link";

export default async function PostPage({ params }) {
  const slug = await params;
  const { userId } = await auth();

  const post = (await db.query(
    "SELECT posts.*, users.username FROM posts JOIN users ON posts.clerk_id = users.clerk_id WHERE posts.id = $1",
    [slug.id]
  )).rows[0];

  if (!post) notFound();

  const likeCount = (await db.query(
    "SELECT COUNT(*) FROM likes WHERE post_id = $1",
    [slug.id]
  )).rows[0].count;

  const userLike = (await db.query(
    "SELECT * FROM likes WHERE post_id = $1 AND clerk_id = $2",
    [slug.id, userId]
  )).rows[0];

  async function handleDeletePost() {
    "use server";
    await db.query("DELETE FROM posts WHERE id = $1", [slug.id]);
    revalidatePath("/posts");
    redirect("/posts");
  }

  async function handleToggleLike() {
    "use server";

    const existingLike = (await db.query(
      "SELECT * FROM likes WHERE post_id = $1 AND clerk_id = $2",
      [slug.id, userId]
    )).rows[0];

    if (existingLike) {
      await db.query(
        "DELETE FROM likes WHERE post_id = $1 AND clerk_id = $2",
        [slug.id, userId]
      );
    } else {
      await db.query(
        "INSERT INTO likes (post_id, clerk_id) VALUES ($1, $2)",
        [slug.id, userId]
      );
    }

    revalidatePath(`/posts/${slug.id}`);
  }

  const isOwner = post.clerk_id === userId;

  return (
    <div className="mx-auto max-w-3xl">
      <article className="rounded-4x1 border border-white/50 bg-white/80 p-8 shadow-xl shadow-indigo-100 backdrop-blur-xl">
        <div className="mb-5 flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>Posted by</span>
          <span className="font-semibold text-indigo-600">
            {post.username || "Anonymous"}
          </span>
        </div>

        <h1 className="text-4xl font-black tracking-tight text-slate-900">
          {post.title}
        </h1>

        <p className="mt-6 whitespace-pre-wrap leading-8 text-slate-700">
          {post.body}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <form action={handleToggleLike}>
            <button
              type="submit"
              className="rounded-full border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-800 shadow-sm hover:-translate-y-0.5 hover:shadow"
            >
              {userLike ? "💜 Unlike" : "🤍 Like"} ({likeCount})
            </button>
          </form>

          <Link
            href="/posts"
            className="rounded-full border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-800 shadow-sm hover:-translate-y-0.5 hover:shadow"
          >
            Back to Feed
          </Link>

          {isOwner && (
            <>
              <Link
                href={`/posts/${slug.id}/edit`}
                className="rounded-full bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
              >
                Edit
              </Link>

              <form action={handleDeletePost}>
                <button
                  type="submit"
                  className="rounded-full bg-rose-600 px-5 py-3 font-semibold text-white shadow-lg shadow-rose-200 hover:bg-rose-700"
                >
                  Delete
                </button>
              </form>
            </>
          )}
        </div>
      </article>
    </div>
  );
}
