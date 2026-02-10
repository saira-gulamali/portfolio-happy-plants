type FieldProps = {
  field: { label: string; type: string };
  value: string;
  onChange: (value: string) => void;
};

const Field = (props: FieldProps) => {
  const { field, value, onChange } = props;
  return (
    <div className="flex flex-col gap-2 w-full">
      <label htmlFor={field.label} className="pl-2">
        {field.label}
      </label>
      <input
        id={field.label}
        className="text-slate-700  border-2 border-slate-200 focus:outline-emerald-500 rounded-lg p-1.5 bg-slate-100"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type={field.type}
      />
    </div>
  );
};

export default Field;
