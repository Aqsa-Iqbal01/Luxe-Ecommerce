'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useRouter } from 'next/navigation';

type CheckoutStep = 'cart' | 'shipping' | 'payment' | 'confirmation';

interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

interface PaymentInfo {
  cardName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  paymentMethod: 'card' | 'paypal' | 'bank' | 'cod';
}

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [step, setStep] = useState<CheckoutStep>('cart');
  const [orderId, setOrderId] = useState('');

  const [shipping, setShipping] = useState<ShippingInfo>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Pakistan',
  });

  const [payment, setPayment] = useState<PaymentInfo>({
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    paymentMethod: 'card',
  });

  const shippingCost = total > 5000 ? 0 : 300;
  const tax = Math.round(total * 0.17);
  const finalTotal = total + shippingCost + tax;

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setShipping((prev) => ({ ...prev, [name]: value }));
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPayment((prev) => ({ ...prev, [name]: value }));
  };

  const validateShipping = () => {
    return (
      shipping.firstName &&
      shipping.lastName &&
      shipping.email &&
      shipping.phone &&
      shipping.address &&
      shipping.city &&
      shipping.postalCode
    );
  };

  const validatePayment = () => {
    if (payment.paymentMethod === 'cod') return true;
    return (
      payment.cardName &&
      payment.cardNumber.length === 16 &&
      payment.expiryDate &&
      payment.cvv.length === 3
    );
  };

  const handlePlaceOrder = () => {
    if (!validatePayment()) {
      alert('Please fill in all payment details correctly');
      return;
    }

    const newOrderId = `ORD-${Date.now()}`;
    setOrderId(newOrderId);
    setStep('confirmation');
    clearCart();
  };

  if (items.length === 0 && step === 'cart') {
    return (
      <div className="flex flex-col min-h-screen bg-white">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-6 py-16 w-full">
          <div className="text-center">
            <p className="text-4xl mb-4">🛒</p>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h1>
            <p className="text-gray-600 mb-8">Add items to proceed with checkout</p>
            <button
              onClick={() => router.push('/')}
              className="px-8 py-3 bg-gray-900 text-white rounded font-semibold hover:bg-gray-800 transition"
            >
              Continue Shopping
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (step === 'confirmation') {
    return (
      <div className="flex flex-col min-h-screen bg-white">
        <Header />
        <main className="flex-1 max-w-2xl mx-auto px-6 py-16 w-full">
          <div className="text-center mb-12">
            <div className="text-6xl mb-4">✓</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
            <p className="text-gray-600">Thank you for your purchase</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-8 mb-8 border border-gray-200">
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-1">Order Number</p>
              <p className="text-2xl font-bold text-gray-900">{orderId}</p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6 pb-6 border-b border-gray-200">
              <div>
                <p className="text-sm text-gray-600 mb-1">Delivery To</p>
                <p className="font-semibold text-gray-900">
                  {shipping.firstName} {shipping.lastName}
                </p>
                <p className="text-sm text-gray-600">{shipping.address}</p>
                <p className="text-sm text-gray-600">
                  {shipping.city}, {shipping.postalCode}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Contact</p>
                <p className="font-semibold text-gray-900">{shipping.email}</p>
                <p className="text-sm text-gray-600">{shipping.phone}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-4">Order Summary</p>
              <div className="space-y-2 mb-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.product.name} x {item.quantity}
                    </span>
                    <span className="font-semibold text-gray-900">
                      Rs. {item.product.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">Rs. {total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900">
                    {shippingCost === 0 ? 'FREE' : `Rs. ${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax (17%)</span>
                  <span className="text-gray-900">Rs. {tax}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2">
                  <span>Total</span>
                  <span className="text-gray-900">Rs. {finalTotal}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-gray-600 text-center">
              A confirmation email has been sent to {shipping.email}
            </p>
            <button
              onClick={() => router.push('/')}
              className="w-full px-8 py-3 bg-gray-900 text-white rounded font-semibold hover:bg-gray-800 transition"
            >
              Continue Shopping
            </button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {step === 'cart' && (
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Order Review</h2>
                  <div className="space-y-4 mb-6">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex gap-4 pb-4 border-b border-gray-200">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
                          <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                          <p className="font-semibold text-gray-900 mt-1">
                            Rs. {item.product.price * item.quantity}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setStep('shipping')}
                    className="w-full px-6 py-3 bg-gray-900 text-white rounded font-semibold hover:bg-gray-800 transition"
                  >
                    Continue to Shipping
                  </button>
                </div>
              )}

              {step === 'shipping' && (
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Shipping Address</h2>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={shipping.firstName}
                      onChange={handleShippingChange}
                      className="col-span-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={shipping.lastName}
                      onChange={handleShippingChange}
                      className="col-span-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={shipping.email}
                    onChange={handleShippingChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900 mb-4"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={shipping.phone}
                    onChange={handleShippingChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900 mb-4"
                  />
                  <input
                    type="text"
                    name="address"
                    placeholder="Street Address"
                    value={shipping.address}
                    onChange={handleShippingChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900 mb-4"
                  />
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={shipping.city}
                      onChange={handleShippingChange}
                      className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                    <input
                      type="text"
                      name="postalCode"
                      placeholder="Postal Code"
                      value={shipping.postalCode}
                      onChange={handleShippingChange}
                      className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <select
                    name="country"
                    value={shipping.country}
                    onChange={handleShippingChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900 mb-6"
                  >
                    <option value="Pakistan">Pakistan</option>
                    <option value="India">India</option>
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="UAE">UAE</option>
                  </select>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setStep('cart')}
                      className="flex-1 px-6 py-3 bg-gray-200 text-gray-900 rounded font-semibold hover:bg-gray-300 transition"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => validateShipping() && setStep('payment')}
                      className="flex-1 px-6 py-3 bg-gray-900 text-white rounded font-semibold hover:bg-gray-800 transition disabled:opacity-50"
                      disabled={!validateShipping()}
                    >
                      Continue to Payment
                    </button>
                  </div>
                </div>
              )}

              {step === 'payment' && (
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Method</h2>
                  <div className="space-y-4 mb-6">
                    {['card', 'paypal', 'bank', 'cod'].map((method) => (
                      <label key={method} className="flex items-center p-4 border border-gray-300 rounded cursor-pointer hover:bg-white transition">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={payment.paymentMethod === method}
                          onChange={handlePaymentChange}
                          className="w-4 h-4"
                        />
                        <span className="ml-3 font-semibold text-gray-900 capitalize">
                          {method === 'cod' ? 'Cash on Delivery' : method === 'paypal' ? 'PayPal' : method === 'bank' ? 'Bank Transfer' : 'Credit/Debit Card'}
                        </span>
                      </label>
                    ))}
                  </div>

                  {payment.paymentMethod === 'card' && (
                    <div className="space-y-4 mb-6">
                      <input
                        type="text"
                        name="cardName"
                        placeholder="Cardholder Name"
                        value={payment.cardName}
                        onChange={handlePaymentChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                      />
                      <input
                        type="text"
                        name="cardNumber"
                        placeholder="Card Number (16 digits)"
                        value={payment.cardNumber}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '').slice(0, 16);
                          setPayment((prev) => ({ ...prev, cardNumber: value }));
                        }}
                        className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                      />
                      <div className="grid grid-cols-2 gap-4">
                        <input
                          type="text"
                          name="expiryDate"
                          placeholder="MM/YY"
                          value={payment.expiryDate}
                          onChange={handlePaymentChange}
                          className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                        />
                        <input
                          type="text"
                          name="cvv"
                          placeholder="CVV"
                          value={payment.cvv}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '').slice(0, 3);
                            setPayment((prev) => ({ ...prev, cvv: value }));
                          }}
                          className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-900"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button
                      onClick={() => setStep('shipping')}
                      className="flex-1 px-6 py-3 bg-gray-200 text-gray-900 rounded font-semibold hover:bg-gray-300 transition"
                    >
                      Back
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      className="flex-1 px-6 py-3 bg-gray-900 text-white rounded font-semibold hover:bg-gray-800 transition"
                    >
                      Place Order
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200 sticky top-20">
              <h3 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h3>
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-900">Rs. {total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold text-gray-900">
                    {shippingCost === 0 ? 'FREE' : `Rs. ${shippingCost}`}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax (17%)</span>
                  <span className="font-semibold text-gray-900">Rs. {tax}</span>
                </div>
              </div>
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-gray-900">Rs. {finalTotal}</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
