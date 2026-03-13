import { ClerkProvider, SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import * as Tooltip from "@radix-ui/react-tooltip";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "MoodMap",
  description: "Share your mood with the world",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="min-h-screen">
          <Tooltip.Provider>
            <div className="min-h-screen">
              <header className="sticky top-0 z-50 border-b border-white/30 bg-white/65 backdrop-blur-xl">
                <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
                  <Link
                    href="/"
                    className="text-2xl font-black tracking-tight text-slate-900 hover:scale-[1.01] hover:text-indigo-600"
                  >
                    MoodMap 🗺️
                  </Link>

                  <div className="flex items-center gap-2 sm:gap-3">
                    <SignedIn>
                      <Tooltip.Root>
                        <Tooltip.Trigger asChild>
                          <Link
                            href="/posts/new"
                            className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
                          >
                            + New Post
                          </Link>
                        </Tooltip.Trigger>

                        <Tooltip.Portal>
                          <Tooltip.Content
                            sideOffset={8}
                            className="rounded-xl bg-slate-900 px-3 py-2 text-sm text-white shadow-xl"
                          >
                            Share your mood with the world!
                            <Tooltip.Arrow className="fill-slate-900" />
                          </Tooltip.Content>
                        </Tooltip.Portal>
                      </Tooltip.Root>

                      <Link
                        href="/posts"
                        className="hidden rounded-full px-4 py-2 text-sm font-medium text-slate-700 hover:bg-white hover:shadow sm:inline-block"
                      >
                        Feed
                      </Link>

                      <Link
                        href="/profile"
                        className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 hover:bg-white hover:shadow"
                      >
                        My Profile
                      </Link>

                      <div className="rounded-full bg-white/80 p-1 shadow">
                        <UserButton />
                      </div>
                    </SignedIn>

                    <SignedOut>
                      <div className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700">
                        <SignInButton />
                      </div>
                    </SignedOut>
                  </div>
                </nav>
              </header>

              <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
                {children}
              </main>
            </div>
          </Tooltip.Provider>
        </body>
      </html>
    </ClerkProvider>
  );
}
