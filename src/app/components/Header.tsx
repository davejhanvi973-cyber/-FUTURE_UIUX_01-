import { ShoppingCart, User, LogOut } from 'lucide-react';

interface HeaderProps {
  totalItems: number;
  onCartClick: () => void;
  user: { name: string; email: string } | null;
  onLogout: () => void;
}

export function Header({ totalItems, onCartClick, user, onLogout }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-orange-500">Cafe O'Clock</h1>
            <p className="text-gray-600">Pure Veg Delights • Freshly Prepared</p>
          </div>
          
          <div className="flex items-center gap-4">
            {/* User Info */}
            {user && (
              <div className="hidden sm:flex items-center gap-2 text-gray-700">
                <User size={20} />
                <span>Hi, {user.name}</span>
                <button
                  onClick={onLogout}
                  className="ml-2 text-gray-500 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            )}
            
            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative bg-orange-500 text-white p-3 rounded-full hover:bg-orange-600 transition-colors"
            >
              <ShoppingCart size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
