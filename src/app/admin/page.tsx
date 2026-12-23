import { connectDB } from "@/lib/db";
import Enquiry from "@/models/Enquiry";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await connectDB();
  const items = await Enquiry.find().sort({ createdAt: -1 }).limit(50).lean();

  return (
    <main className="mx-auto max-w-3xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">Latest enquiries ({items.length})</h1>
      {items.length === 0 && <p>No enquiries yet.</p>}
      {items.map((e) => (
        <article key={String(e._id)} className="rounded-lg border border-gray-400 p-4">
          <h2 className="font-semibold">{e.name} ({e.email})</h2>
          <p className="text-sm">
            {e.service} | {e.projectType} | {e.budget} | {e.timeline}
          </p>
          <p className="mt-2 break-words">{e.description}</p>
          <p className="mt-2 text-sm">
            {e.company || "No company"} | {new Date(e.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
          </p>
        </article>
      ))}
    </main>
  );
}