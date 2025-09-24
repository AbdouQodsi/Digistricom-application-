import InputField from "./fields/InputField";
import TextAreaField from "./fields/TextAreaField";
import SelectField from "./fields/SelectField";

type Props = {
  handleSubmit: (fd: FormData) => Promise<void>;
  loading: boolean;
  errors: Record<string, string>;
  SPECIALITES: readonly string[];
  STATUTS: readonly string[];
};

export default function TicketForm({ handleSubmit, loading, errors, SPECIALITES, STATUTS }: Props) {
  return (
    <div className="w-full md:justify-self-end">
      <div className="rounded-2xl border border-white/15 bg-white/95 p-5 shadow-sm backdrop-blur-sm">
        <form
          id="ticket-form"
          className="mt-4 grid gap-2"
          action={async (fd) => {
            await handleSubmit(fd);
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField id="nom" label="Nom" placeholder="Dupont" error={errors.nom} required />
            <InputField id="prenom" label="Prénom" placeholder="Marie" error={errors.prenom} required />
          </div>

          <InputField id="objet" label="Objet" placeholder="Ex : Problème de facturation" error={errors.objet} required />
          <TextAreaField id="description" label="Description" placeholder="Décrivez brièvement…" error={errors.description} required />

          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField id="specialite" label="Spécialité" options={SPECIALITES} error={errors.specialite} required />
            <InputField id="date" type="date" label="Date" error={errors.date} required />
          </div>

          <SelectField id="statut" label="Statut" options={STATUTS} defaultValue="Nouveau" error={errors.statut} />

          <button type="submit" disabled={loading}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-[#E93E1E] px-6 py-3 text-base font-semibold text-white shadow-[0_6px_20px_rgba(233,62,30,0.25)] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/30 disabled:opacity-50"
          >
            {loading ? "Envoi…" : "Créer le ticket"}
          </button>
        </form>
      </div>
    </div>
  );
}
