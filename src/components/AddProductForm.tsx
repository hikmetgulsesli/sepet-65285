import { Plus, Package, Tag, DollarSign, Hash } from 'lucide-react';
import { useState } from 'react';
import { Category } from '../types';

interface AddProductFormProps {
  onAdd: (product: {
    name: string;
    quantity: number;
    price: number;
    category: Category;
  }) => void;
}

const categories: { value: Category; label: string; color: string }[] = [
  { value: 'market', label: 'Market', color: 'bg-success text-on-success' },
  { value: 'giyim', label: 'Giyim', color: 'bg-tertiary text-on-tertiary' },
  { value: 'elektronik', label: 'Elektronik', color: 'bg-secondary text-on-secondary' },
];

export function AddProductForm({ onAdd }: AddProductFormProps) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState<Category>('market');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({
      name: name.trim(),
      quantity,
      price: parseFloat(price) || 0,
      category,
    });

    // Reset form
    setName('');
    setQuantity(1);
    setPrice('');
    setCategory('market');
    setIsExpanded(false);
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="w-full bg-primary-container hover:bg-primary-fixed-dim text-on-primary-container rounded-2xl p-4 flex items-center gap-3 transition-colors cursor-pointer"
      >
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <Plus className="w-5 h-5 text-on-primary" />
        </div>
        <span className="font-medium">Yeni Ürün Ekle</span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface-container rounded-2xl p-4 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Package className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-on-surface">Yeni Ürün Ekle</h3>
      </div>

      {/* Product Name */}
      <div className="space-y-1">
        <label className="text-sm text-on-surface-variant flex items-center gap-1">
          <Package className="w-4 h-4" />
          Ürün Adı
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ürün adını girin..."
          className="w-full bg-surface-container-high border border-outline rounded-xl px-4 py-3 text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors"
          autoFocus
        />
      </div>

      {/* Category */}
      <div className="space-y-1">
        <label className="text-sm text-on-surface-variant flex items-center gap-1">
          <Tag className="w-4 h-4" />
          Kategori
        </label>
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setCategory(cat.value)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                category === cat.value
                  ? cat.color
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity and Price */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm text-on-surface-variant flex items-center gap-1">
            <Hash className="w-4 h-4" />
            Miktar
          </label>
          <input
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full bg-surface-container-high border border-outline rounded-xl px-4 py-3 text-on-surface focus:outline-none focus:border-primary transition-colors"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm text-on-surface-variant flex items-center gap-1">
            <DollarSign className="w-4 h-4" />
            Birim Fiyat (₺)
          </label>
          <input
            type="number"
            min={0}
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            className="w-full bg-surface-container-high border border-outline rounded-xl px-4 py-3 text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-2">
        <button
          type="button"
          onClick={() => setIsExpanded(false)}
          className="flex-1 bg-surface-container-high hover:bg-surface-container-highest text-on-surface rounded-xl py-3 font-medium transition-colors cursor-pointer"
        >
          İptal
        </button>
        <button
          type="submit"
          disabled={!name.trim()}
          className="flex-1 bg-primary hover:bg-primary-fixed-dim text-on-primary rounded-xl py-3 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          Ekle
        </button>
      </div>
    </form>
  );
}
