import { Package, BarChart3, FolderTree, LogOut, Search, Settings } from 'lucide-react';

interface MobileNavProps {
  role: 'store' | 'brand' | 'admin';
  currentView: string;
  onNavigate: (view: string) => void;
  userEmail: string;
  onLogout: () => void;
}

export function MobileNav({ role, currentView, onNavigate, userEmail, onLogout }: MobileNavProps) {
  const storeMenuItems = [
    { id: 'products', label: 'Товары', icon: Package },
    { id: 'inventory', label: 'Склад', icon: BarChart3 },
    { id: 'categories', label: 'Категории', icon: FolderTree },
    { id: 'search', label: 'Поиск', icon: Search },
    { id: 'settings', label: 'Настройки', icon: Settings },
  ];

  const brandMenuItems = [
    { id: 'catalog', label: 'Каталог', icon: Package },
    { id: 'settings', label: 'Настройки', icon: Settings },
  ];

  const menuItems = role === 'store' ? storeMenuItems : brandMenuItems;
  const totalItems = menuItems.length + 1;
  const gridColsClass =
    totalItems === 3
      ? 'grid-cols-3'
      : totalItems === 5
      ? 'grid-cols-5'
      : totalItems === 6
      ? 'grid-cols-6'
      : 'grid-cols-4';

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 z-50 shadow-2xl">
      <div className={`grid ${gridColsClass} gap-1 px-2 py-2 safe-area-inset-bottom`}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center gap-1.5 px-2 py-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 active:bg-gray-100'
              }`}
            >
              <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-xs leading-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
        
        {/* Profile/Logout Button */}
        <button
          onClick={onLogout}
          className="flex flex-col items-center gap-1.5 px-2 py-3 rounded-xl text-gray-600 active:bg-gray-100 transition-all"
        >
          <LogOut className="w-6 h-6" strokeWidth={2} />
          <span className="text-xs font-medium leading-tight">Выход</span>
        </button>
      </div>
    </nav>
  );
}