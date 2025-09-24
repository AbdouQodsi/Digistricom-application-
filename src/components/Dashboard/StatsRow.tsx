"use client";

export default function StatsRow({
  nouveau,
  enCours,
  resolu,
}: { nouveau: number; enCours: number; resolu: number }) {
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-3">
      <Stat label="Nouveaux" value={nouveau} tone="sky" />
      <Stat label="En cours" value={enCours} tone="amber" />
      <Stat label="Résolus" value={resolu} tone="green" />
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
}: { label: string; value: number; tone: "sky" | "amber" | "green" }) {
  const toneCls =
    tone === "green"
      ? "bg-green-100 text-green-700"
      : tone === "amber"
      ? "bg-amber-100 text-amber-700"
      : "bg-sky-100 text-sky-700";

  return (
    <div className="rounded-2xl bg-white/95 backdrop-blur-sm border border-white/15 p-4 shadow-md">
      <div className="text-xs uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <div className="text-2xl font-bold text-slate-900">{value}</div>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${toneCls}`}>{label}</span>
      </div>
    </div>
  );
}