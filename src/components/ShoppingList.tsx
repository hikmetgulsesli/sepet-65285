import { Product } from '../types';
import { ShoppingListItem } from './ShoppingListItem';

interface ShoppingListProps {
  products: Product[];
  onUpdate: (id: string, updates: Partial<Product>) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  isCompleted?: boolean;
}

export function ShoppingList({
  products,
  onUpdate,
  onDelete,
  onToggleComplete,
  isCompleted = false,
}: ShoppingListProps) {
  return (
    <div className="space-y-2">
      {products.map((product) => (
        <ShoppingListItem
          key={product.id}
          product={product}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
          isCompleted={isCompleted}
        />
      ))}
    </div>
  );
}
