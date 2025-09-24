import Image from "next/image";
import { useState } from "react";
import heroImg from "@/images/portrait.jpg";
import TicketForm from "./form/TicketForm";

const SPECIALITES = ["Commercial", "Technique", "Support", "Facturation", "Autre"] as const;
const STATUTS = ["Nouveau", "En cours", "Résolu"] as const;

export default function SectionHero() {
  type TicketStatut = (typeof STATUTS)[number];
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);


  async function handleSubmit(formData: FormData) {
    setErrors({});
    setMessage(null);

    const payload = {
      nom: (formData.get("nom") as string)?.trim(),
      prenom: (formData.get("prenom") as string)?.trim(),
      objet: (formData.get("objet") as string)?.trim(),
      description: (formData.get("description") as string)?.trim(),
      specialite: (formData.get("specialite") as string) || "",
      date: (formData.get("date") as string) || "", // "YYYY-MM-DD"
      statut: (formData.get("statut") as string) || "Nouveau",
    };

    const req = ["nom","prenom","objet","description","specialite","date","statut"];
    const errs: Record<string,string> = {};
    for (const k of req) if (!payload[k as keyof typeof payload]) errs[k] = "Champ requis.";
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
      // success
      (document.getElementById("ticket-form") as HTMLFormElement | null)?.reset();
            setMessage({ type: "success", text: "Votre ticket a été soumis avec succès !" });

    } catch (e:any) {
      setMessage({ type: "error", text: e?.message || "Une erreur est survenue" });
    } finally {
      setLoading(false);
    }
  }


  return (
    <section className="w-full px-3 md:px-3 py-3 md:py-4">
      <div className="relative w-full overflow-hidden rounded-3xl h-[100vh]" >
        <Image src={heroImg} alt="Centre d'appel" fill priority className="object-cover" sizes="100vw" />
        {/* Overlay background */}
        <div className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(150deg, rgba(0,0,0,0.70) 60%, rgba(233,62,30,0.65) 100%)",
          }}
        />

        {/* Contenu*/}
        <div className="absolute inset-0">
          <div className="mx-auto h-full max-w-6xl px-4 pt-10 pb-6 md:pt-16">
            <div className="grid h-full gap-10 md:grid-cols-2 md:items-center pt-18 md:p-8">
              {/* left*/}
              <div>
                <span className="inline-block rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                  INDUSTRICOM Connect
                </span>
                <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
                  Un centre d’appel au service de nos partenaires
                </h1>
                <p className="mt-3 text-white/85 md:text-lg">
                  Pour renforcer sa proximité avec ses clients et partenaires, INDUSTRICOM Group a
                  lancé <strong className="font-semibold">INDUSTRICOM Connect</strong>, son centre d’appel interne.
                </p>
                  {message && (
                  <div className={`mb-4 flex items-center gap-3 rounded-xl border-l-4 p-4 shadow-md transition-all ${
                        message.type === "success"
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-red-500 bg-red-50 text-red-700"
                      }`}
                  >
                    {message.text}
                  </div>
                )}
               
              </div>

              {/* Right */}
                  <TicketForm
                    handleSubmit={handleSubmit}
                    loading={loading}
                    errors={errors}
                    SPECIALITES={SPECIALITES}
                    STATUTS={STATUTS}
                  />
                
            </div>
          </div>
        </div>
      </div>      
    </section>
  );
}
