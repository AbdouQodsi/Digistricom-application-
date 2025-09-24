"use client";

const FILTER_SPECIALITES = ["Tous", "Commercial", "Technique", "Support", "Facturation", "Autre"] as const;
const FILTER_STATUTS = ["Tous", "Nouveau", "En cours", "Résolu"] as const;

export type Filters = {
  specialite: (typeof FILTER_SPECIALITES)[number];
  statut: (typeof FILTER_STATUTS)[number];
};

export default function FiltersPanel({
  value,
  onChange,
  onRefresh,
  className = "",
}: {
  value: Filters;
  onChange: (next: Filters) => void;
  onRefresh: () => void;
  className?: string;
}) {
  function reset() {
    onChange({ specialite: "Tous", statut: "Tous" });
  }

  return (
    <div
      className={
        "rounded-2xl bg-white/95 backdrop-blur-sm border border-white/15 p-5 shadow-md " +
        className
      }
    >
    
      <div className="mt-2 space-y-4 grid gap-4 sm:grid-cols-3">

        <div>
          <label className="block text-xs font-medium text-slate-600">Spécialité</label>
          <select
            value={value.specialite}
            onChange={(e) => onChange({ ...value, specialite: e.target.value as Filters["specialite"] })}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-800 shadow-sm focus:border-[#E93E1E] focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/20"

          >
            {FILTER_SPECIALITES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600">Statut</label>
          <select
            value={value.statut}
            onChange={(e) => onChange({ ...value, statut: e.target.value as Filters["statut"] })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-800 shadow-sm focus:border-[#E93E1E] focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/20"

          >
            {FILTER_STATUTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button onClick={reset}
            className="px-3.5 py-2 inline-flex items-center justify-center rounded-xl bg-[#E93E1E] text-base font-semibold text-white shadow-[0_6px_20px_rgba(233,62,30,0.25)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/30 disabled:opacity-50"
          >
            Réinitialiser
          </button>
        </div>
      </div>
    </div>
  );
}