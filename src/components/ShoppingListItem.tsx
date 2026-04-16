import { useState } from 'react';
import { Product, Category } from '../types';
import { Check, Trash2, Edit2, Save, X, Hash, DollarSign } from 'lucide-react';

interface ShoppingListItemProps {
  product: Product;
  onUpdate: (id: string, updates: Partial<Product>) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  isCompleted?: boolean;
}

const categoryLabels: Record<Category, string> = {
  market: 'Market',
  giyim: 'Giyim',
  elektronik: 'Elektronik',
};

const categoryColors: Record<Category, string> = {
  market: 'bg-success/20 text-success',
  giyim: 'bg-tertiary/20 text-tertiary',
  elektronik: 'bg-secondary/20 text-secondary',
};

export function ShoppingListItem({
  product,
  onUpdate,
  onDelete,
  onToggleComplete,
  isCompleted = false,
}: ShoppingListItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(product.name);
  const [editQuantity, setEditQuantity] = useState(product.quantity);
  const [editPrice, setEditPrice] = useState(product.price.toString());
  const [editCategory, setEditCategory] = useState(product.category);

  const handleSave = () => {
    onUpdate(product.id, {
      name: editName.trim() || product.name,
      quantity: editQuantity,
      price: parseFloat(editPrice) || 0,
      category: editCategory,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditName(product.name);
    setEditQuantity(product.quantity);
    setEditPrice(product.price.toString());
    setEditCategory(product.category);
    setIsEditing(false);
  };

  const totalPrice = product.price * product.quantity;

  if (isEditing) {
    return (
      <div className="bg-surface-container rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <Edit2 className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-on-surface">Ürün Düzenle</span>
        </div>

        <input
          type="text"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          className="w-full bg-surface-container-high border border-outline rounded-xl px-3 py-2 text-on-surface focus:outline-none focus:border-primary"
          placeholder="Ürün adı"
        />

        <div className="flex gap-2 flex-wrap">
          {(['market', 'giyim', 'elektronik'] as Category[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setEditCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                editCategory === cat
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-high text-on-surface-variant'
              }`}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-on-surface-variant">Miktar</label>
            <input
              type="number"
              min={1}
              value={editQuantity}
              onChange={(e) => setEditQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-surface-container-high border border-outline rounded-xl px-3 py-2 text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="text-xs text-on-surface-variant">Birim Fiyat (₺)</label>
            <input
              type="number"
              min={0}
              step="0.01"
              value={editPrice}
              onChange={(e) => setEditPrice(e.target.value)}
              className="w-full bg-surface-container-high border border-outline rounded-xl px-3 py-2 text-on-surface focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            onClick={handleCancel}
            className="flex-1 bg-surface-container-high hover:bg-surface-container-highest text-on-surface rounded-xl py-2 text-sm font-medium transition-colors cursor-pointer flex items-center justify-center gap-1"
          >
            <X className="w-4 h-4" />
            İptal
          </button>
          <button
            onClick={handleSave}
            className="flex-1 bg-primary hover:bg-primary-fixed-dim text-on-primary rounded-xl py-2 text-sm font-medium transition-colors cursor-pointer flex items-center justify-center gap-1"
          >
            <Save className="w-4 h-4" />
            Kaydet
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group bg-surface-container rounded-2xl p-4 flex items-center gap-3 transition-all ${
        isCompleted ? 'opacity-60' : ''
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggleComplete(product.id)}
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer flex-shrink-0 ${
          product.completed
            ? 'bg-success border-success'
            : 'border-outline hover:border-primary'
        }`}
        aria-label={product.completed ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı olarak işaretle'}
      >
        {product.completed && <Check className="w-4 h-4 text-on-success" />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className={`font-medium truncate ${
              product.completed ? 'line-through text-on-surface-variant' : 'text-on-surface'
            }`}
          >
            {product.name}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${categoryColors[product.category]}`}>
            {categoryLabels[product.category]}
          </span>
        </div>
        <div className="flex items-center gap-3 text-sm text-on-surface-variant mt-1">
          <span className="flex items-center gap-1">
            <Hash className="w-3 h-3" />
            {product.quantity} adet
          </span>
          {product.price > 0 && (
            <span className="flex items-center gap-1">
              <DollarSign className="w-3 h-3" />
              {product.price.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺
              {product.quantity > 1 && (
                <span className="text-xs">
                  (Toplam: {totalPrice.toLocaleString('tr-TR', { minimumFractionDigits: 2 })} ₺)
                </span>
              )}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => setIsEditing(true)}
          className="p-2 hover:bg-surface-container-high rounded-xl transition-colors cursor-pointer"
          aria-label="Düzenle"
        >
          <Edit2 className="w-4 h-4 text-on-surface-variant" />
        </button>
        <button
          onClick={() => onDelete(product.id)}
          className="p-2 hover:bg-error-container rounded-xl transition-colors cursor-pointer"
          aria-label="Sil"
        >
          <Trash2 className="w-4 h-4 text-error" />
        </button>
      </div>
    </div>
  );
}
