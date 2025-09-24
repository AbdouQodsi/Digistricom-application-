"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import TicketForm from "@/components/form/TicketForm";

const SPECIALITES = ["Commercial", "Technique", "Support", "Facturation", "Autre"] as const;
const STATUTS = ["Nouveau", "En cours", "Résolu"] as const;

export default function NewTicketModalButton() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(fd: FormData) {
    setErrors({});
    const payload = {
      nom: (fd.get("nom") as string)?.trim() || "",
      prenom: (fd.get("prenom") as string)?.trim() || "",
      objet: (fd.get("objet") as string)?.trim() || "",
      description: (fd.get("description") as string)?.trim() || "",
      specialite: (fd.get("specialite") as string) || "",
      date: (fd.get("date") as string) || "",
      statut: (fd.get("statut") as string) || "Nouveau",
    };

    const req = ["nom","prenom","objet","description","specialite","date","statut"] as const;
    const errs: Record<string,string> = {};
    req.forEach(k => { if (!payload[k]) errs[k] = "Champ requis."; });
    if (Object.keys(errs).length) { setErrors(errs); return; }

    try {
      setLoading(true);
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j?.error || "Erreur d’enregistrement");
      }
      setOpen(false);
      (document.getElementById("ticket-form") as HTMLFormElement | null)?.reset();
      window.dispatchEvent(new CustomEvent("tickets:updated"));
    } catch (e: any) {
      alert(e?.message || "Erreur inconnue");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center rounded-full bg-[#E93E1E] px-5 py-2.5 text-white font-semibold shadow-[0_8px_24px_rgba(233,62,30,0.35)] hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/30"
      >
        Nouveau ticket
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title="Créer un ticket">
        <TicketForm
          handleSubmit={handleSubmit}
          loading={loading}
          errors={errors}
          SPECIALITES={SPECIALITES}
          STATUTS={STATUTS}
        />
      </Modal>
    </>
  );
}
