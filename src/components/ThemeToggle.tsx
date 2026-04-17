import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="p-2 bg-surface-container-high hover:bg-surface-container-highest rounded-xl transition-colors cursor-pointer"
      aria-label={theme === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç'}
      title={theme === 'dark' ? 'Açık tema' : 'Koyu tema'}
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-on-surface" />
      ) : (
        <Moon className="w-5 h-5 text-on-surface" />
      )}
    </button>
  );
}
