"use client";

import FiltersPanel from "@/components/Dashboard/FiltersPanel";
import StatsRow from "@/components/Dashboard/StatsRow";
import TicketsTable from "@/components/Dashboard/TicketsTable";
import useTickets from "@/hooks/useTickets";
export default function DashboardPage() {
  const { rows, loading, filters, setFilters, load, counts } = useTickets();

  return (
    <div className="bg-gray-50 min-h-screen pt-28 ">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-3 md:grid-cols-[280px,1fr]">
          <StatsRow
            nouveau={counts.nouveau}
            enCours={counts.enCours}
            resolu={counts.resolu}
          />
          <FiltersPanel
            value={filters}
            onChange={setFilters}
            onRefresh={load}
          />
          <TicketsTable rows={rows} loading={loading} />
        </div>
      </div>
    </div>
  );
}
