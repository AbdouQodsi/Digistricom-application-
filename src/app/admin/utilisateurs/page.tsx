"use client";

import { useState } from "react";

const SPECIALITES = [
  "Commercial",
  "Technique",
  "Support",
  "Facturation",
  "Autre",
] as const;

type Specialite = (typeof SPECIALITES)[number];

export default function CreateUserPage() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [specialite, setSpecialite] = useState<Specialite | "">("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);

    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom, email, password, specialite }),
    });

    const j = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg(j?.error || "❌ Erreur lors de la création.");
      return;
    }

    setNom("");
    setEmail("");
    setPassword("");
    setSpecialite("");
    setMsg("Utilisateur (Commercial) créé !");
  }

  return (
    <div className="mx-auto max-w-3xl p-6 pt-30">
      <div className="rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">
          Créer un utilisateur
        </h1>

        {msg && (
          <div className="mb-4 flex items-center gap-3 rounded-xl border-l-4 p-4 shadow-md transition-all border-green-500 bg-green-50 text-green-700">
            {msg}
          </div>
        )}

        <form onSubmit={onSubmit} className="grid gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nom
            </label>
            <input
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-[#E93E1E] focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/20"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-[#E93E1E] focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/20"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-[#E93E1E] focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/20"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Spécialité
            </label>
            <select
              value={specialite}
              onChange={(e) => setSpecialite(e.target.value as Specialite)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-800 shadow-sm focus:border-[#E93E1E] focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/20"
              required
            >
              <option value="" disabled>
                Choisir une spécialité
              </option>
              {SPECIALITES.map((sp) => (
                <option key={sp} value={sp}>
                  {sp}
                </option>
              ))}
            </select>
          </div>


          <button
            type="submit"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#E93E1E] px-6 py-3 text-base font-semibold text-white shadow-[0_6px_20px_rgba(233,62,30,0.25)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/30 disabled:opacity-50"
          >
            Créer l’utilisateur
          </button>
        </form>
      </div>
    </div>
  );
}
