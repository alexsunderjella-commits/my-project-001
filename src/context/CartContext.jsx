import React, { createContext, useContext, useState } from 'react';
import productsSeed from '../data/product.json';
import bookingSeed from '../data/booking.json';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([
    {
      product: productsSeed[0],
      quantity: 2,
      travelDate: '2026-12-26',
      guests: { adults: 2, children: 0, rooms: 1 },
      insuranceId: 'INS-BASIC',
      transferId: 'TRF-NONE',
    },
  ]);
  const [bookings, setBookings] = useState(bookingSeed.bookings);
  const [appliedCoupon, setAppliedCoupon] = useState(bookingSeed.coupons[0]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const addToCart = (product, options = {}) => {
    setCartItems((prev) => {
      const idx = prev.findIndex((item) => item.product.id === product.id);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + (options.quantity || 1) };
        return copy;
      }
      return [
        ...prev,
        {
          product,
          quantity: options.quantity || 1,
          travelDate: options.travelDate || '2026-12-28',
          guests: options.guests || { adults: 2, children: 0, rooms: 1 },
          insuranceId: options.insuranceId || 'INS-BASIC',
          transferId: options.transferId || 'TRF-NONE',
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateCartQty = (productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item
        )
    );
  };

  const updateCartOption = (productId, patch) => {
    setCartItems((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, ...patch } : item))
    );
  };

  const clearCart = () => setCartItems([]);

  const applyCouponCode = (code) => {
    const found = bookingSeed.coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase() && c.active);
    if (!found) return { ok: false, message: 'Mã giảm giá không hợp lệ hoặc đã hết hạn.' };
    setAppliedCoupon(found);
    return { ok: true, coupon: found };
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const insuranceTotal = cartItems.reduce((sum, item) => {
    const ins = bookingSeed.insurances.find((i) => i.id === item.insuranceId);
    return sum + (ins ? ins.price : 0);
  }, 0);
  const transferTotal = cartItems.reduce((sum, item) => {
    const trf = bookingSeed.transfers.find((t) => t.id === item.transferId);
    return sum + (trf ? trf.price : 0);
  }, 0);

  let discount = 0;
  if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
    if (appliedCoupon.type === 'fixed') discount = appliedCoupon.value;
    else discount = Math.min((subtotal * appliedCoupon.value) / 100, appliedCoupon.maxDiscount || 500000);
  }

  const grandTotal = Math.max(0, subtotal + insuranceTotal + transferTotal - discount);

  const checkout = (paymentMethod, userId = 'USR-001') => {
    if (cartItems.length === 0) return null;
    const newBookings = cartItems.map((item, idx) => ({
      id: `BK-2026-${Math.floor(9000 + Math.random() * 999)}-${idx + 1}`,
      userId,
      productId: item.product.id,
      productTitle: item.product.title,
      travelDate: item.travelDate,
      guests: item.guests,
      totalAmount: item.product.price * item.quantity,
      discountAmount: idx === 0 ? discount : 0,
      couponCode: appliedCoupon?.code || '',
      paymentMethod,
      paymentStatus: 'paid',
      bookingStatus: 'confirmed',
      eTicketCode: `VW-${item.product.type.slice(0, 2).toUpperCase()}-${Math.floor(100000 + Math.random() * 899999)}`,
      checkedIn: false,
      createdAt: new Date().toISOString(),
    }));
    setBookings((prev) => [...newBookings, ...prev]);
    clearCart();
    return newBookings[0];
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        bookings,
        setBookings,
        appliedCoupon,
        setAppliedCoupon,
        drawerOpen,
        setDrawerOpen,
        addToCart,
        removeFromCart,
        updateCartQty,
        updateCartOption,
        clearCart,
        applyCouponCode,
        subtotal,
        insuranceTotal,
        transferTotal,
        discount,
        grandTotal,
        checkout,
        coupons: bookingSeed.coupons,
        insurances: bookingSeed.insurances,
        transfers: bookingSeed.transfers,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
