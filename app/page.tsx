import ModuleList from "@/components/ModuleList";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold">Learn how AI really works</h1>
        <p className="text-lg text-slate-600">
          Four short, hands-on modules. Less reading, more doing. Your progress is saved on this
          device only.
        </p>
      </section>
      <ModuleList />
    </div>
  );
}
