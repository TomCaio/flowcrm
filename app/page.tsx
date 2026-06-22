import { Sidebar } from "@/components/layout/sidebar";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <section className="flex-1 p-8">
        <h2 className="text-3xl font-bold text-slate-900">Dashboard</h2>
        <p className="mt-2 text-slate-500">
          Visão geral do seu CRM.
        </p>
      </section>
    </main>
  );
}