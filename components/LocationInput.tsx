import { Circle, Square } from 'lucide-react';

interface LocationInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  icon: 'circle' | 'square';
}

export default function LocationInput({
  value,
  onChange,
  placeholder,
  label,
  icon,
}: LocationInputProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0">
        {icon === 'circle' ? (
          <Circle className="w-4 h-4 fill-black" />
        ) : (
          <Square className="w-4 h-4 fill-black" />
        )}
      </div>
      <div className="flex-1">
        <label className="text-xs text-gray-500 mb-1 block">{label}</label>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-gray-100 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-black placeholder-gray-400"
        />
      </div>
    </div>
  );
}
