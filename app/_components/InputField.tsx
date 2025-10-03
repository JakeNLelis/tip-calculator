import Image from "next/image";

interface InputFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  icon: string;
  iconAlt: string;
  hasError?: boolean;
  errorMessage?: string;
  placeholder?: string;
}

export default function InputField({
  id,
  label,
  value,
  onChange,
  icon,
  iconAlt,
  hasError = false,
  errorMessage,
  placeholder,
}: InputFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <label htmlFor={id} className="text-sm font-bold text-gray-500">
          {label}
        </label>
        {hasError && errorMessage && (
          <span className="text-sm text-red-500 font-bold">{errorMessage}</span>
        )}
      </div>
      <div className="relative">
        <Image
          src={icon}
          alt={iconAlt}
          width={12}
          height={12}
          className="absolute left-3 top-1/2 transform -translate-y-1/2"
        />
        <input
          type="number"
          name={id}
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`bg-gray-50 text-right text-green-900 font-bold p-2 pl-10 rounded w-full ${
            hasError
              ? "focus:outline-red-500 outline-red-500 outline-2"
              : "focus:outline-primary"
          }`}
        />
      </div>
    </div>
  );
}
