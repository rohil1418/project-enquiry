import EnquiryForm from "@/components/EnquiryForm";

export default function Home() {
  return (
    <main className="min-h-screen py-10">
      <h1 className="text-center text-2xl font-bold">Start your project</h1>
      <EnquiryForm />
    </main>
  );
}