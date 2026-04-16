import { Filter, ShoppingBag, Shirt, Zap } from 'lucide-react';
import { Category } from '../types';

interface CategoryFilterProps {
  currentFilter: Category | 'all';
  onFilterChange: (filter: Category | 'all') => void;
}

const filters: { value: Category | 'all'; label: string; icon: React.ReactNode }[] = [
  { value: 'all', label: 'Tümü', icon: <Filter className="w-4 h-4" /> },
  { value: 'market', label: 'Market', icon: <ShoppingBag className="w-4 h-4" /> },
  { value: 'giyim', label: 'Giyim', icon: <Shirt className="w-4 h-4" /> },
  { value: 'elektronik', label: 'Elektronik', icon: <Zap className="w-4 h-4" /> },
];

export function CategoryFilter({ currentFilter, onFilterChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 flex-wrap">
      {filters.map((filter) => (
        <button
          key={filter.value}
          onClick={() => onFilterChange(filter.value)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
            currentFilter === filter.value
              ? 'bg-primary text-on-primary'
              : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
          }`}
        >
          {filter.icon}
          {filter.label}
        </button>
      ))}
    </div>
  );
}
