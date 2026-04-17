import { useState, useEffect, useCallback } from 'react';
import { Product, Category } from './types';
import { ShoppingList } from './components/ShoppingList';
import { AddProductForm } from './components/AddProductForm';
import { EmptyState } from './components/EmptyState';
import { Toast } from './components/Toast';
import { ThemeToggle } from './components/ThemeToggle';
import { CategoryFilter } from './components/CategoryFilter';
import { Moon, ShoppingCart } from 'lucide-react';

const STORAGE_KEY = 'sepet-65285-data';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setProducts(parsed.products || []);
        setTheme(parsed.theme || 'dark');
      }
    } catch (error) {
      console.error('localStorage okuma hatası:', error);
      showToast('Veri yüklenirken hata oluştu', 'error');
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage on changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ products, theme }));
      } catch (error) {
        console.error('localStorage yazma hatası:', error);
      }
    }
  }, [products, theme, isLoaded]);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showToast = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const addProduct = useCallback((product: Omit<Product, 'id' | 'createdAt' | 'completed'>) => {
    const newProduct: Product = {
      ...product,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      completed: false,
    };
    setProducts(prev => [newProduct, ...prev]);
    showToast('Ürün eklendi', 'success');
  }, [showToast]);

  const updateProduct = useCallback((id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    showToast('Ürün silindi', 'success');
  }, [showToast]);

  const toggleComplete = useCallback((id: string) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, completed: !p.completed } : p
    ));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }, []);

  const filteredProducts = products.filter(p => 
    filter === 'all' ? true : p.category === filter
  );

  const activeProducts = filteredProducts.filter(p => !p.completed);
  const completedProducts = filteredProducts.filter(p => p.completed);

  const totalAmount = activeProducts.reduce((sum, p) => sum + (p.price * p.quantity), 0);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-primary">Yükleniyor...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-surface-container-high/80 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-container rounded-xl">
                <ShoppingCart className="w-6 h-6 text-on-primary-container" />
              </div>
              <div>
                <h1 className="text-xl font-bold font-headline text-on-surface">
                  Sepet-65285
                </h1>
                <p className="text-sm text-on-surface-variant">
                  Alışveriş Listesi
                </p>
              </div>
            </div>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6 space-y-6">
        {/* Add Product Form */}
        <AddProductForm onAdd={addProduct} />

        {/* Filter */}
        <CategoryFilter currentFilter={filter} onFilterChange={setFilter} />

        {/* Total Amount */}
        {activeProducts.length > 0 && (
          <div className="bg-primary-container rounded-2xl p-4 flex items-center justify-between">
            <span className="text-on-primary-container font-medium">
              Toplam Tutar (Tamamlanmamış)
            </span>
            <span className="text-2xl font-bold text-on-primary-container">
              {totalAmount.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
            </span>
          </div>
        )}

        {/* Empty State */}
        {products.length === 0 && <EmptyState />}

        {/* Active Products */}
        {activeProducts.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3 text-on-surface font-headline">
              Alışveriş Listesi ({activeProducts.length})
            </h2>
            <ShoppingList
              products={activeProducts}
              onUpdate={updateProduct}
              onDelete={deleteProduct}
              onToggleComplete={toggleComplete}
            />
          </section>
        )}

        {/* Completed Products */}
        {completedProducts.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3 text-on-surface-variant font-headline">
              Tamamlanmış ({completedProducts.length})
            </h2>
            <ShoppingList
              products={completedProducts}
              onUpdate={updateProduct}
              onDelete={deleteProduct}
              onToggleComplete={toggleComplete}
              isCompleted
            />
          </section>
        )}

        {/* No results for filter */}
        {products.length > 0 && filteredProducts.length === 0 && (
          <div className="text-center py-12 text-on-surface-variant">
            <Moon className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Bu kategoride ürün bulunamadı</p>
          </div>
        )}
      </main>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;
