import { ShoppingCart } from 'lucide-react';

export function EmptyState() {
  return (
    <div className="bg-surface-container rounded-2xl p-8 text-center">
      <div className="w-16 h-16 bg-surface-container-high rounded-full flex items-center justify-center mx-auto mb-4">
        <ShoppingCart className="w-8 h-8 text-on-surface-variant" />
      </div>
      <h3 className="text-lg font-semibold text-on-surface mb-2">
        Henüz ürün eklenmemiş
      </h3>
      <p className="text-on-surface-variant mb-4">
        Alışveriş listenize ürün eklemek için "Yeni Ürün Ekle" butonuna tıklayın.
      </p>
      <div className="flex items-center justify-center gap-2 text-sm text-on-surface-variant">
        <span className="px-3 py-1 bg-surface-container-high rounded-lg">Market</span>
        <span className="px-3 py-1 bg-surface-container-high rounded-lg">Giyim</span>
        <span className="px-3 py-1 bg-surface-container-high rounded-lg">Elektronik</span>
      </div>
    </div>
  );
}
