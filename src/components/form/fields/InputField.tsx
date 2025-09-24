type Props = {
  id: string;
  label: string;
  placeholder?: string;
  type?: string;
  error?: string;
  required?: boolean;
};

export default function InputField({ id, label, placeholder, type = "text", error, required }: Props) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-800">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-[#E93E1E] focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/20"
      />
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
