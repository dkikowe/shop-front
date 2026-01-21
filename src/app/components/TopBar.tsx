import { User, LogOut, Bell } from 'lucide-react';

interface TopBarProps {
  userEmail: string;
  role: 'store' | 'brand' | 'admin';
  onLogout: () => void;
}

export function TopBar({ userEmail, role, onLogout }: TopBarProps) {
  return (
    <>
      {/* Mobile TopBar - Hidden, using in-screen headers instead */}
      <header className="md:flex hidden bg-card border-b border-border px-6 py-3 items-center justify-between">
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-medium">
            {role === 'admin' ? 'Панель администратора' : role === 'store' ? 'Управление магазином' : 'Управление брендом'}
          </h1>
          <p className="text-sm text-muted-foreground">
            {role === 'admin' ? 'Модерация и управление системой' : role === 'store' ? 'Учет и контроль товарных запасов' : 'Управление каталогом товаров'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-accent rounded-md transition-colors relative">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
          </button>

          <div className="flex items-center gap-3 pl-3 border-l border-border">
            <div className="text-right">
              <div className="text-sm font-medium">{userEmail}</div>
              <div className="text-xs text-muted-foreground">
                {role === 'store' ? 'Аккаунт магазина' : 'Аккаунт бренда'}
              </div>
            </div>
            <div className="w-9 h-9 bg-muted rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-muted-foreground" />
            </div>
          </div>

          <button
            onClick={onLogout}
            className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-md transition-colors"
            title="Выход"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>
    </>
  );
}
