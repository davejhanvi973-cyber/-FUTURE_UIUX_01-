import { ShoppingCart, X, Trash } from 'lucide-react';
import { MenuItemType } from './MenuItem';

export interface CartItem {
  item: MenuItemType;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onRemoveItem: (itemId: number) => void;
  onUpdateQuantity: (itemId: number, quantity: number) => void;
  onCheckout: () => void;
  orderType: 'dine-in' | 'takeaway' | null;
}

export function Cart({ items, isOpen, onClose, onRemoveItem, onUpdateQuantity, onCheckout, orderType }: CartProps) {
  const total = items.reduce((sum, { item, quantity }) => sum + item.price * quantity, 0);
  const itemCount = items.reduce((sum, { quantity }) => sum + quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-6 border-b flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart size={24} />
            <h2>Your Cart</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <ShoppingCart size={64} />
              <p className="mt-4">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ item, quantity }) => (
                <div key={item.id} className="flex gap-4 bg-gray-50 p-4 rounded-lg">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="mb-1">{item.name}</h4>
                    <p className="text-gray-600 mb-2">₹{item.price.toFixed(2)} each</p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, quantity - 1)}
                        className="bg-white border border-gray-300 p-1 rounded hover:bg-gray-100 transition-colors"
                      >
                        <X size={16} />
                      </button>
                      <span className="w-8 text-center">{quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, quantity + 1)}
                        className="bg-orange-500 text-white p-1 rounded hover:bg-orange-600 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash size={18} />
                    </button>
                    <span className="text-green-600">
                      ₹{(item.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Subtotal ({itemCount} items)</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">GST (5%)</span>
              <span>₹{(total * 0.05).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center pt-4 border-t">
              <span>Total</span>
              <span className="text-green-600">₹{(total * 1.05).toFixed(2)}</span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}