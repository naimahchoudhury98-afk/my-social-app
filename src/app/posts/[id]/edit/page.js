import { auth } from "@clerk/nextjs/server";
import { db } from "@/utils/utilities";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export default async function EditPostPage({ params }) {
  const slug = await params;
  const { userId } = await auth();

  const post = (await db.query("SELECT * FROM posts WHERE id = $1", [slug.id])).rows[0];

  if (post.clerk_id !== userId) redirect(`/posts/${slug.id}`);

  async function handleEditPost(formData) {
    "use server";
    const title = formData.get("title");
    const body = formData.get("body");

    await db.query(
      "UPDATE posts SET title = $1, body = $2 WHERE id = $3",
      [title, body, slug.id]
    );

    revalidatePath(`/posts/${slug.id}`);
    redirect(`/posts/${slug.id}`);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-4x1 border border-white/50 bg-white/80 p-8 shadow-xl shadow-indigo-100 backdrop-blur-xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-500">
          Edit
        </p>

        <h1 className="mb-8 text-4xl font-black tracking-tight text-slate-900">
          Edit Post
        </h1>

        <form action={handleEditPost} className="space-y-6">
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-semibold text-slate-700">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              defaultValue={post.title}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label htmlFor="body" className="mb-2 block text-sm font-semibold text-slate-700">
              Body
            </label>
            <textarea
              id="body"
              name="body"
              required
              defaultValue={post.body}
              className="min-h-45 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
