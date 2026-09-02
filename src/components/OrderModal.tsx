import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, Phone, QrCode, CreditCard, Truck, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, MenuItem } from '../data/menu';

export interface OrderItem {
  item: MenuItem;
  quantity: number;
}

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialItem?: MenuItem | null;
}

export const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose, initialItem }) => {
  const [cart, setCart] = useState<OrderItem[]>(() => {
    return initialItem ? [{ item: initialItem, quantity: 1 }] : [];
  });

  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    address: '',
    instructions: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'ONLINE' | 'COD'>('ONLINE');
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  // Sync initialItem when modal opens
  React.useEffect(() => {
    if (initialItem && isOpen) {
      setCart((prev) => {
        const existingIndex = prev.findIndex((i) => i.item.id === initialItem.id);
        if (existingIndex > -1) {
          return prev;
        }
        return [{ item: initialItem, quantity: 1 }, ...prev];
      });
    }
  }, [initialItem, isOpen]);

  if (!isOpen) return null;

  const updateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((ci) => {
          if (ci.item.id === itemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as OrderItem[]
    );
  };

  const removeItem = (itemId: string) => {
    setCart((prev) => prev.filter((ci) => ci.item.id !== itemId));
  };

  const subtotal = cart.reduce((acc, ci) => {
    const price = ci.item.price || 0;
    return acc + price * ci.quantity;
  }, 0);

  const deliveryCharge = 0; // Free / Included
  const grandTotal = subtotal + deliveryCharge;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerDetails.name || !customerDetails.phone || !customerDetails.address) return;

    const generatedId = `TOO-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setIsOrderPlaced(true);
  };

  const handleResetModal = () => {
    setIsOrderPlaced(false);
    setCart([]);
    setCustomerDetails({ name: '', phone: '', address: '', instructions: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-amber-900/20 overflow-hidden my-6">
        
        {/* Header */}
        <div className="bg-brand-dark text-white p-5 sm:p-6 flex items-center justify-between border-b border-brand-maroon/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand-maroon text-brand-gold flex items-center justify-center border border-brand-gold/40">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white">
                {isOrderPlaced ? 'Order Placed!' : 'Place Your Thali & Food Order'}
              </h2>
              <span className="text-xs text-amber-200/90 font-medium">
                Taste of Odisha • Gurgaon
              </span>
            </div>
          </div>

          <button
            onClick={handleResetModal}
            className="p-2 rounded-full text-stone-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close order modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 max-h-[80vh] overflow-y-auto space-y-6">
          
          {isOrderPlaced ? (
            /* Order Placed Success View */
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500 shadow-lg">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-2">
                <span className="inline-block bg-brand-cream text-brand-maroon text-xs font-bold px-3.5 py-1 rounded-full border border-amber-900/10">
                  Order ID: {orderId}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-dark">
                  Thank You, {customerDetails.name}!
                </h3>
                <p className="text-stone-600 text-sm max-w-md mx-auto leading-relaxed">
                  Your order has been recorded. Our restaurant staff will contact you at <strong>{customerDetails.phone}</strong> to confirm delivery timing.
                </p>
              </div>

              {/* Summary Box */}
              <div className="bg-brand-cream rounded-2xl p-5 border border-stone-200 text-left space-y-3 text-xs sm:text-sm">
                <h4 className="font-serif font-bold text-brand-dark border-b border-stone-300 pb-2 flex justify-between">
                  <span>Order Summary ({cart.length} item{cart.length > 1 ? 's' : ''})</span>
                  <span className="text-brand-maroon">Total: ₹{grandTotal}</span>
                </h4>

                <div className="space-y-2">
                  {cart.map((ci) => (
                    <div key={ci.item.id} className="flex items-center justify-between text-stone-700">
                      <span>{ci.item.name} × {ci.quantity}</span>
                      <span className="font-semibold">₹{(ci.item.price || 0) * ci.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-stone-200 space-y-1 text-stone-600">
                  <p><strong>Delivery Address:</strong> {customerDetails.address}</p>
                  <p><strong>Payment Method:</strong> {paymentMethod === 'ONLINE' ? 'Scan & Pay (UPI)' : 'Cash on Delivery (Pay on Delivery)'}</p>
                </div>
              </div>

              {paymentMethod === 'ONLINE' && (
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-xs text-amber-900 text-left space-y-2">
                  <p className="font-bold flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-brand-maroon" />
                    Complete Online Payment via UPI:
                  </p>
                  <p>UPI ID: <strong>{BUSINESS_INFO.upiId}</strong> ({BUSINESS_INFO.upiName})</p>
                  <p className="text-stone-600">Please share a screenshot of your payment when our delivery manager calls or messages on WhatsApp.</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-2 bg-brand-maroon hover:bg-brand-maroon-dark text-white font-bold text-sm px-6 py-3 rounded-xl shadow transition-transform hover:scale-105"
                >
                  <Phone className="w-4 h-4 text-brand-gold" />
                  <span>Call Restaurant ({BUSINESS_INFO.phoneFormatted})</span>
                </a>

                <a
                  href={`https://wa.me/91${BUSINESS_INFO.phone}?text=${encodeURIComponent(`Hi Taste of Odisha, I placed Order ${orderId} for ₹${grandTotal}. Please confirm.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-6 py-3 rounded-xl shadow transition-transform hover:scale-105"
                >
                  <span>Confirm on WhatsApp</span>
                </a>
              </div>
            </div>
          ) : (
            /* Order Form View */
            <form onSubmit={handlePlaceOrder} className="space-y-6">
              
              {/* Selected Items List */}
              <div className="space-y-3">
                <h3 className="font-serif text-lg font-bold text-brand-dark flex items-center justify-between">
                  <span>Selected Thalis & Items</span>
                  <span className="text-xs font-sans font-semibold text-stone-500">
                    {cart.length} item{cart.length === 1 ? '' : 's'}
                  </span>
                </h3>

                {cart.length === 0 ? (
                  <div className="p-6 text-center bg-brand-cream rounded-2xl border border-dashed border-stone-300 space-y-2">
                    <ShoppingBag className="w-8 h-8 text-stone-400 mx-auto" />
                    <p className="text-sm font-medium text-stone-600">Your order is empty</p>
                    <p className="text-xs text-stone-500">Select a Thali or dish from the menu to get started.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cart.map(({ item, quantity }) => (
                      <div
                        key={item.id}
                        className="bg-brand-cream p-4 rounded-2xl border border-amber-900/10 flex items-center justify-between gap-4"
                      >
                        <div className="flex-1 space-y-1">
                          <h4 className="font-serif font-bold text-brand-dark text-sm sm:text-base">
                            {item.name}
                          </h4>
                          {item.price !== null ? (
                            <span className="text-xs font-semibold text-brand-maroon block">
                              ₹{item.price} each
                            </span>
                          ) : (
                            <span className="text-xs text-amber-800 font-medium block">
                              {item.priceLabel || 'Board Price'}
                            </span>
                          )}
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                          <div className="flex items-center bg-white rounded-lg border border-stone-300 shadow-sm p-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-7 h-7 flex items-center justify-center text-stone-600 hover:text-brand-maroon hover:bg-stone-100 rounded"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-bold text-brand-dark">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-7 h-7 flex items-center justify-center text-stone-600 hover:text-brand-maroon hover:bg-stone-100 rounded"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="p-1.5 text-stone-400 hover:text-red-600 rounded"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Customer Delivery Details */}
              {cart.length > 0 && (
                <>
                  <div className="space-y-4 pt-2 border-t border-stone-200">
                    <h3 className="font-serif text-lg font-bold text-brand-dark flex items-center gap-2">
                      <Truck className="w-5 h-5 text-brand-maroon" />
                      <span>Delivery Information</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Suraj Kumar"
                          value={customerDetails.name}
                          onChange={(e) => setCustomerDetails({ ...customerDetails, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 9873111345"
                          value={customerDetails.phone}
                          onChange={(e) => setCustomerDetails({ ...customerDetails, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Delivery Address *
                      </label>
                      <textarea
                        rows={2}
                        required
                        placeholder="Complete House/Flat No., Building Name, Street & Sector in Gurgaon..."
                        value={customerDetails.address}
                        onChange={(e) => setCustomerDetails({ ...customerDetails, address: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">
                        Order Notes / Delivery Instructions (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Less spicy, call before arriving..."
                        value={customerDetails.instructions}
                        onChange={(e) => setCustomerDetails({ ...customerDetails, instructions: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-brand-cream border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-maroon"
                      />
                    </div>
                  </div>

                  {/* Payment Method Section */}
                  <div className="space-y-4 pt-2 border-t border-stone-200">
                    <h3 className="font-serif text-lg font-bold text-brand-dark flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-brand-maroon" />
                      <span>Select Payment Method</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('ONLINE')}
                        className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                          paymentMethod === 'ONLINE'
                            ? 'bg-brand-maroon/10 border-brand-maroon ring-2 ring-brand-maroon/30'
                            : 'bg-white border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <QrCode className="w-5 h-5 text-brand-maroon shrink-0" />
                          <div>
                            <span className="font-bold text-sm text-brand-dark block">Online Payment (UPI)</span>
                            <span className="text-[11px] text-stone-500">Scan & Pay via GPay, PhonePe, Paytm</span>
                          </div>
                        </div>
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'ONLINE'}
                          onChange={() => setPaymentMethod('ONLINE')}
                          className="accent-brand-maroon"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('COD')}
                        className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                          paymentMethod === 'COD'
                            ? 'bg-brand-maroon/10 border-brand-maroon ring-2 ring-brand-maroon/30'
                            : 'bg-white border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Truck className="w-5 h-5 text-brand-maroon shrink-0" />
                          <div>
                            <span className="font-bold text-sm text-brand-dark block">Pay on Delivery</span>
                            <span className="text-[11px] text-stone-500">Cash or UPI upon delivery</span>
                          </div>
                        </div>
                        <input
                          type="radio"
                          name="payment"
                          checked={paymentMethod === 'COD'}
                          onChange={() => setPaymentMethod('COD')}
                          className="accent-brand-maroon"
                        />
                      </button>
                    </div>

                    {/* Scan & Pay Section when ONLINE selected */}
                    {paymentMethod === 'ONLINE' && (
                      <div className="bg-brand-cream rounded-2xl p-5 border border-amber-900/20 text-center space-y-4 mt-3">
                        <div className="space-y-1">
                          <span className="text-xs uppercase font-bold text-brand-terracotta tracking-wider">
                            Scan & Pay
                          </span>
                          <h4 className="font-serif text-xl font-bold text-brand-dark">
                            Scan with Any UPI App
                          </h4>
                          <p className="text-xs text-stone-600">
                            {BUSINESS_INFO.upiName} • {BUSINESS_INFO.phoneFormatted}
                          </p>
                        </div>

                        {/* Large Scannable QR Code Image */}
                        <div className="w-56 sm:w-64 mx-auto rounded-2xl overflow-hidden border-2 border-stone-300 shadow-md bg-white p-2">
                          <img
                            src={BUSINESS_INFO.qrAsset}
                            alt="Payment QR Code - Arnapurna Caters"
                            className="w-full h-auto object-contain"
                          />
                        </div>

                        <div className="bg-white p-3 rounded-xl border border-stone-200 inline-block text-xs">
                          <span className="text-stone-500">UPI ID: </span>
                          <strong className="text-brand-maroon font-mono text-sm select-all">{BUSINESS_INFO.upiId}</strong>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Order Summary & Final Submit */}
                  <div className="bg-brand-dark text-white rounded-2xl p-5 space-y-4">
                    <h4 className="font-serif font-bold text-lg border-b border-white/20 pb-2">
                      Order Summary
                    </h4>

                    <div className="space-y-1.5 text-xs text-stone-300">
                      <div className="flex justify-between">
                        <span>Items Subtotal</span>
                        <span className="font-semibold text-white">₹{subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span className="text-emerald-400 font-semibold">Included / Free</span>
                      </div>
                      <div className="flex justify-between text-base font-bold text-brand-gold pt-2 border-t border-white/10">
                        <span>Total Payable Amount</span>
                        <span>₹{grandTotal}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={cart.length === 0}
                      className="w-full inline-flex items-center justify-center gap-2 bg-brand-gold hover:bg-brand-gold-light text-brand-dark font-bold text-base py-3.5 rounded-xl shadow-lg transition-transform hover:scale-[1.01]"
                    >
                      <span>PLACE ORDER (₹{grandTotal})</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </>
              )}

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
