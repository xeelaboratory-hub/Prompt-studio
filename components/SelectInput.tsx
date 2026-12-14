import React from 'react';
import { PromptComponent } from '../types';
import { ChevronDown, Info } from 'lucide-react';

interface SelectInputProps {
  label: string;
  options: PromptComponent[];
  value: PromptComponent | null;
  onChange: (value: PromptComponent | null) => void;
  placeholder?: string;
}

const SelectInput: React.FC<SelectInputProps> = ({
  label,
  options,
  value,
  onChange,
  placeholder = 'Select option...',
}) => {
  // Sort options by category then display_name for better UX
  const sortedOptions = React.useMemo(() => {
    return [...options].sort((a, b) => {
      if (a.category !== b.category) return a.category.localeCompare(b.category);
      return a.display_name.localeCompare(b.display_name);
    });
  }, [options]);

  return (
    <div className="flex flex-col space-y-1.5 w-full">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-700">{label}</label>
        {value?.description_example && (
          <div className="group relative flex items-center">
            <Info className="w-4 h-4 text-slate-400 hover:text-brand-500 cursor-help" />
            <div className="absolute right-0 bottom-6 w-64 p-2 bg-slate-800 text-white text-xs rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
              {value.description_example}
            </div>
          </div>
        )}
      </div>
      
      <div className="relative">
        <select
          className="w-full appearance-none bg-white border border-slate-300 text-slate-700 py-2.5 px-3 pr-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent shadow-sm transition-all duration-200"
          value={value ? value.id : ''}
          onChange={(e) => {
            const selectedId = e.target.value;
            const selected = options.find((opt) => opt.id === selectedId) || null;
            onChange(selected);
          }}
        >
          <option value="">{placeholder}</option>
          {sortedOptions.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.category !== 'General-Purpose' ? `[${opt.category}] ` : ''}
              {opt.display_name}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-slate-500">
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
      {value && (
         <p className="text-xs text-slate-500 truncate mt-1">
            <span className="font-medium text-slate-600">Context:</span> {value.description_example || "No description"}
         </p>
      )}
    </div>
  );
};

export default SelectInput;