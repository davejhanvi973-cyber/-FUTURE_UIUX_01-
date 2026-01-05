import { X, User, Phone, Clock } from 'lucide-react';
import { useState } from 'react';
import { CartItem } from './Cart';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  orderType: 'dine-in' | 'takeaway';
  onConfirmOrder: (orderDetails: OrderDetails) => void;
}

export interface OrderDetails {
  name: string;
  phone: string;
  tableNumber?: string;
  specialInstructions: string;
}

export function CheckoutModal({ isOpen, onClose, items, orderType, onConfirmOrder }: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, { item, quantity }) => sum + item.price * quantity, 0);
  const gst = subtotal * 0.05;
  const total = subtotal + gst;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmOrder({
      name,
      phone,
      tableNumber: orderType === 'dine-in' ? tableNumber : undefined,
      specialInstructions
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full my-8">
        {/* Header */}
        <div className="p-6 border-b flex items-center justify-between">
          <div>
            <h2>Complete Your Order</h2>
            <p className="text-gray-600 capitalize">{orderType.replace('-', ' ')}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="mb-3">Order Summary</h3>
            <div className="space-y-2">
              {items.map(({ item, quantity }) => (
                <div key={item.id} className="flex justify-between text-gray-700">
                  <span>{item.name} × {quantity}</span>
                  <span>₹{(item.price * quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (5%)</span>
                  <span>₹{gst.toFixed(2)}</span>
                </div>
                <div className="flex justify-between mt-2 pt-2 border-t">
                  <span>Total</span>
                  <span className="text-green-600">₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Details */}
          <div className="space-y-4">
            <div>
              <label className="block mb-2 text-gray-700">
                <User size={16} className="inline mr-2" />
                Your Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter your name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-700">
                <Phone size={16} className="inline mr-2" />
                Phone Number *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                placeholder="Enter your phone number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            {orderType === 'dine-in' && (
              <div>
                <label className="block mb-2 text-gray-700">
                  Table Number *
                </label>
                <input
                  type="text"
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  required
                  placeholder="Enter your table number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            )}

            <div>
              <label className="block mb-2 text-gray-700">
                Special Instructions (Optional)
              </label>
              <textarea
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder="Any allergies or special requests?"
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          {orderType === 'takeaway' && (
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 flex items-start gap-3">
              <Clock size={20} className="text-orange-500 mt-0.5" />
              <div>
                <p className="text-orange-800">Estimated preparation time: 15-20 minutes</p>
                <p className="text-orange-600 mt-1">We'll notify you when your order is ready for pickup</p>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-4 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Confirm Order - ₹{total.toFixed(2)}
          </button>
        </form>
      </div>
    </div>
  );
}
