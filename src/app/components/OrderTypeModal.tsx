import { Store, ShoppingBag, X } from 'lucide-react';

interface OrderTypeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectOrderType: (type: 'dine-in' | 'takeaway') => void;
}

export function OrderTypeModal({ isOpen, onClose, onSelectOrderType }: OrderTypeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X size={20} />
        </button>

        <h2 className="mb-2">Select Order Type</h2>
        <p className="text-gray-600 mb-6">How would you like to receive your order?</p>

        <div className="space-y-3">
          <button
            onClick={() => onSelectOrderType('dine-in')}
            className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-orange-500 hover:bg-orange-50 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-lg group-hover:bg-orange-500 transition-colors">
                <Store size={32} className="text-orange-500 group-hover:text-white" />
              </div>
              <div className="text-left">
                <h3 className="mb-1">Dine-In</h3>
                <p className="text-gray-600">Enjoy your meal at our cafe</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => onSelectOrderType('takeaway')}
            className="w-full p-6 border-2 border-gray-200 rounded-xl hover:border-orange-500 hover:bg-orange-50 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 rounded-lg group-hover:bg-orange-500 transition-colors">
                <ShoppingBag size={32} className="text-orange-500 group-hover:text-white" />
              </div>
              <div className="text-left">
                <h3 className="mb-1">Takeaway</h3>
                <p className="text-gray-600">Pick up your order to go</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
