import { createFileRoute, Link } from "@tanstack/react-router";
import { BarChart3, LockKeyhole, Utensils, Image as ImageIcon, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
  head: () => ({
    meta: [
      { title: "Admin — The Big Smoke Newari Cuisine" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

function AdminPage() {
  return (
    <main className="min-h-screen bg-charcoal px-5 py-12 text-paper sm:px-8">
      <div className="mx-auto max-w-5xl">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-mist hover:text-paper">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to website
        </Link>
        <div className="mt-12 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.28em] text-brand uppercase">The Big Smoke · Private area</p>
          <h1 className="mt-4 font-display text-5xl font-bold sm:text-6xl">Admin dashboard</h1>
          <p className="mt-5 text-lg leading-relaxed text-mist">
            A place to manage your menu, prices, photos and website activity.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {[
            { icon: Utensils, title: "Manage menu & prices", detail: "Add dishes, descriptions, photos and prices." },
            { icon: BarChart3, title: "Website analytics", detail: "Review visitors, page views and traffic sources." },
            { icon: ImageIcon, title: "Manage gallery", detail: "Update restaurant and food photography." },
            { icon: LockKeyhole, title: "Secure administrator access", detail: "Private sign-in for authorised restaurant administrators." },
          ].map(({ icon: Icon, title, detail }) => (
            <div key={title} className="rounded-2xl border border-paper/15 bg-paper/5 p-6">
              <Icon className="size-6 text-brand" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-mist">{detail}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-brand/50 bg-brand/10 p-6">
          <div className="flex items-center gap-3">
            <LockKeyhole className="size-5 text-brand" aria-hidden="true" />
            <h2 className="font-semibold">Secure login setup required</h2>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-mist">
            This is the admin area preview, not an active login. We’ll enable real sign-in and protected menu editing after connecting and configuring the database and administrator account. No password form is shown until that protection is ready.
          </p>
        </div>
      </div>
    </main>
  );
}
