"use client";

type Row = {
  id: string;
  nom: string;
  prenom: string;
  objet: string;
  description: string;
  specialite: string;
  date: string;
  statut: string;
  assignedTo?: {
    id: string;
    nom: string;
    email: string;
    specialite: string | null;
  } | null;
};

export default function TicketsTable({
  rows,
  loading,
}: {
  rows: Row[];
  loading: boolean;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-md mb-8">
      <table className="min-w-[980px] w-full text-sm">
        <thead className="bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
          <tr>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Client</th>
            <th className="px-4 py-3">Objet</th>
            <th className="px-4 py-3">Spécialité</th>
            <th className="px-4 py-3">Assigné à</th>
            <th className="px-4 py-3">Statut</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {loading ? (
            <tr>
              <td
                colSpan={6}
                className="px-4 py-6 text-center text-gray-500"
              >
                Chargement…
              </td>
            </tr>
          ) : rows.length === 0 ? (
            <tr>
              <td
                colSpan={6}
                className="px-4 py-6 text-center text-gray-500"
              >
                Aucun ticket.
              </td>
            </tr>
          ) : (
            rows.map((t) => (
              <tr
                key={t.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3 text-gray-700">
                  {new Date(t.date).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 font-medium text-gray-900">
                  {t.nom} {t.prenom}
                </td>
                <td className="px-4 py-3 text-gray-700">{t.objet}</td>
                <td className="px-4 py-3 text-gray-700">{t.specialite}</td>
                <td className="px-4 py-3">
                  {t.assignedTo ? (
                    <div>
                      <span className="font-medium text-gray-900">
                        {t.assignedTo.nom}
                      </span>{" "}
                      <span className="text-gray-500 text-sm">
                        ({t.assignedTo.email})
                      </span>
                    </div>
                  ) : (
                    <span className="italic text-gray-400">
                      Non assigné
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <BadgeStatut value={t.statut} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function BadgeStatut({ value }: { value: string }) {
  const v = value.toLowerCase();
  const cls = v.includes("résolu") || v.includes("resolu")
    ? "bg-green-100 text-green-700"
    : v.includes("cours")
    ? "bg-amber-100 text-amber-700"
    : "bg-sky-100 text-sky-700";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${cls}`}
    >
      {value}
    </span>
  );
}
