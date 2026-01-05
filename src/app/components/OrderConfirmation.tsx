import { CheckCircle, Store, ShoppingBag } from 'lucide-react';

interface OrderConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  orderType: 'dine-in' | 'takeaway';
  orderNumber: string;
  totalAmount: number;
}

export function OrderConfirmation({ isOpen, onClose, orderType, orderNumber, totalAmount }: OrderConfirmationProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={48} className="text-green-500" />
        </div>

        <h2 className="mb-2">Order Confirmed!</h2>
        <p className="text-gray-600 mb-6">Thank you for your order</p>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            {orderType === 'dine-in' ? (
              <Store size={24} className="text-orange-500" />
            ) : (
              <ShoppingBag size={24} className="text-orange-500" />
            )}
            <span className="text-gray-600 capitalize">{orderType.replace('-', ' ')}</span>
          </div>

          <div className="text-gray-700 mb-4">
            <p className="mb-1">Order Number</p>
            <p className="text-orange-500">{orderNumber}</p>
          </div>

          <div className="text-gray-700">
            <p className="mb-1">Total Amount</p>
            <p className="text-green-600">₹{totalAmount.toFixed(2)}</p>
          </div>
        </div>

        {orderType === 'dine-in' ? (
          <p className="text-gray-600 mb-6">
            Your order will be delivered to your table shortly. Please keep your order number handy.
          </p>
        ) : (
          <p className="text-gray-600 mb-6">
            Your order will be ready for pickup in 15-20 minutes. We'll notify you when it's ready!
          </p>
        )}

        <button
          onClick={onClose}
          className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors"
        >
          Continue Browsing
        </button>
      </div>
    </div>
  );
}
