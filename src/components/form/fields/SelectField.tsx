type Props = {
  id: string;
  label: string;
  options: readonly string[];
  error?: string;
  defaultValue?: string;
  required?: boolean;
};

export default function SelectField({ id, label, options, error, defaultValue = "", required }: Props) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-800">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <select
        id={id}
        name={id}
        defaultValue={defaultValue}
        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-800 shadow-sm focus:border-[#E93E1E] focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/20"
      >
        {defaultValue === "" && <option value="" disabled>Choisir…</option>}
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
