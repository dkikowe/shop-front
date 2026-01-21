import { Package, BarChart3, FolderTree, Store, Menu, X, Search, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';

interface SidebarProps {
  role: 'store' | 'brand' | 'admin';
  currentView: string;
  onNavigate: (view: string) => void;
}

export function Sidebar({ role, currentView, onNavigate }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const storeMenuItems = [
    { id: 'products', label: 'Товары', icon: Package },
    { id: 'inventory', label: 'Склад', icon: BarChart3 },
    { id: 'categories', label: 'Категории', icon: FolderTree },
    { id: 'search', label: 'Поиск', icon: Search },
    { id: 'settings', label: 'Настройки', icon: Settings },
  ];

  const brandMenuItems = [
    { id: 'catalog', label: 'Каталог товаров', icon: Package },
    { id: 'settings', label: 'Настройки', icon: Settings },
  ];

  const menuItems = role === 'store' ? storeMenuItems : brandMenuItems;

  // Close mobile menu when view changes
  useEffect(() => {
    setIsMobileOpen(false);
  }, [currentView]);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-card border border-border rounded-lg shadow-lg"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`bg-card border-r border-border h-screen sticky top-0 flex flex-col transition-all duration-300 z-40
          ${isCollapsed ? 'w-16' : 'w-64'}
          md:translate-x-0 md:relative
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
          fixed md:static
        `}
      >
        <div className="p-4 border-b border-border flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <Store className="w-6 h-6 text-primary" />
              <span className="font-semibold">Inventory Pro</span>
            </div>
          )}
          <button
            onClick={() => {
              setIsCollapsed(!isCollapsed);
              setIsMobileOpen(false);
            }}
            className="p-1.5 hover:bg-accent rounded-md transition-colors"
          >
            {isCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </button>
        </div>

        <nav className="flex-1 p-3">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-md transition-colors min-h-[44px] ${
                      isActive
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                    }`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {!isCollapsed && <span>{item.label}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-3 border-t border-border">
          <div className={`text-xs text-muted-foreground ${isCollapsed ? 'text-center' : ''}`}>
            {isCollapsed ? 'v1' : 'Версия 1.0.0'}
          </div>
        </div>
      </aside>
    </>
  );
}
