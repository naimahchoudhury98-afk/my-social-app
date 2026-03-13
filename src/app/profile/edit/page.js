import { auth } from "@clerk/nextjs/server";
import { db } from "@/utils/utilities";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export default async function EditProfilePage() {
  const { userId } = await auth();

  let user = (await db.query("SELECT * FROM users WHERE clerk_id = $1", [userId])).rows[0];

  if (!user) {
    user = (await db.query(
      "INSERT INTO users (clerk_id) VALUES ($1) RETURNING *",
      [userId]
    )).rows[0];
  }

  async function handleEditProfile(formData) {
    "use server";

    const username = formData.get("username");
    const bio = formData.get("bio");

    await db.query(
      "UPDATE users SET username = $1, bio = $2 WHERE clerk_id = $3",
      [username, bio, userId]
    );

    revalidatePath("/profile");
    redirect("/profile");
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-4x1 border border-white/50 bg-white/80 p-8 shadow-xl shadow-indigo-100 backdrop-blur-xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-indigo-500">
          Settings
        </p>

        <h1 className="mb-8 text-4xl font-black tracking-tight text-slate-900">
          Edit Profile
        </h1>

        <form action={handleEditProfile} className="space-y-6">
          <div>
            <label htmlFor="username" className="mb-2 block text-sm font-semibold text-slate-700">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              defaultValue={user.username || ""}
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm outline-none ring-0 transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label htmlFor="bio" className="mb-2 block text-sm font-semibold text-slate-700">
              Bio
            </label>
            <textarea
              id="bio"
              name="bio"
              defaultValue={user.bio || ""}
              className="min-h-40 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm outline-none ring-0 transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
