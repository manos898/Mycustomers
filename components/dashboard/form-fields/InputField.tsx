type InputProps = {
  id: string;
  type: "text" | "password" | "email" | "url" | "number";
  placeholder?: string;
  registerProps?: React.InputHTMLAttributes<HTMLInputElement>;
  htmlFor: string;
  label: string;
};

const InputField = ({ id, type, placeholder, registerProps, htmlFor, label }: InputProps) => {
  const numberProps =
    type === "number"
      ? {
        min: 0,
        step: 0.5,
      }
      : {};

  return (
    <>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        {...registerProps}
        {...numberProps}
        className="mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
      />
    </>
  );
};

export default InputField;