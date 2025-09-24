"use client";

import { useEffect, useMemo, useState } from "react";
import type { Filters } from "@/components/Dashboard/FiltersPanel";

type Row = {
  id: string;
  nom: string;
  prenom: string;
  objet: string;
  description: string;
  specialite: string;
  date: string;
  statut: string;
  assignedTo?: { id: string; nom: string; email: string; specialite: string | null } | null;
};

export default function useTickets() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Filters>({ specialite: "Tous", statut: "Tous" });

  const query = useMemo(() => {
    const p = new URLSearchParams();
    if (filters.specialite !== "Tous") p.set("specialite", filters.specialite);
    if (filters.statut !== "Tous") p.set("statut", filters.statut);
    const s = p.toString();
    return s ? `?${s}` : "";
  }, [filters]);

  async function load() {
    setLoading(true);
    const r = await fetch(`/api/tickets${query}`, { cache: "no-store" });
    const j = await r.json();
    setRows(j);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [query]);

  useEffect(() => {
    const onTick = () => load();
    window.addEventListener("tickets:updated", onTick);
    return () => window.removeEventListener("tickets:updated", onTick);
  }, []);

  const counts = {
    nouveau: rows.filter(r => r.statut.toLowerCase().includes("nouveau")).length,
    enCours: rows.filter(r => r.statut.toLowerCase().includes("cours")).length,
    resolu:  rows.filter(r => r.statut.toLowerCase().includes("résolu") || r.statut.toLowerCase().includes("resolu")).length,
  };

  return { rows, loading, filters, setFilters, load, counts };
}
