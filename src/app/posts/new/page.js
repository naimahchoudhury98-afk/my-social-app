import { auth } from "@clerk/nextjs/server";
import { db } from "@/utils/utilities";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export default async function NewPostPage() {
  const { userId } = await auth();

  const existingUser = (await db.query(
    "SELECT * FROM users WHERE clerk_id = $1", [userId]
  )).rows[0];

  if (!existingUser) {
    await db.query("INSERT INTO users (clerk_id) VALUES ($1)", [userId]);
  }

  async function handleCreatePost(formData) {
    "use server";
    const title = formData.get("title");
    const body = formData.get("body");

    await db.query(
      "INSERT INTO posts (title, body, clerk_id) VALUES ($1, $2, $3)",
      [title, body, userId]
    );

    revalidatePath("/posts");
    redirect("/posts");
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-4x1 border border-white/50 bg-white/80 p-8 shadow-xl shadow-indigo-100 backdrop-blur-xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-500">
          New
        </p>

        <h1 className="mb-8 text-4xl font-black tracking-tight text-slate-900">
          Create New Post
        </h1>

        <form action={handleCreatePost} className="space-y-6">
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-semibold text-slate-700">
              Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              required
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              placeholder="What’s on your mind?"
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
              className="min-h-45 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              placeholder="Write your post here..."
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
}
