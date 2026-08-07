"use client";
import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import styles from './CartSidebar.module.css';

export default function CartSidebar() {
  const { cartItems, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleCheckout = (e) => {
    e.preventDefault();
    // Giả lập đặt hàng thành công
    setOrderSuccess(true);
    setTimeout(() => {
      setOrderSuccess(false);
      setIsCheckingOut(false);
      setIsCartOpen(false);
      // Thực tế sẽ clear cart ở đây
    }, 3000);
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div className={styles.overlay} onClick={() => setIsCartOpen(false)} />
      <div className={`${styles.sidebar} ${isCartOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h2>{isCheckingOut ? 'Thanh toán' : 'Giỏ hàng của bạn'}</h2>
          <button className={styles.closeBtn} onClick={() => setIsCartOpen(false)}>×</button>
        </div>

        <div className={styles.content}>
          {orderSuccess ? (
            <div className={styles.successMessage}>
              <div className={styles.successIcon}>✅</div>
              <h3>Đặt hàng thành công!</h3>
              <p>Quán Lý Mập Food đã nhận được đơn hàng và đang chuẩn bị món.</p>
            </div>
          ) : isCheckingOut ? (
            <form className={styles.checkoutForm} onSubmit={handleCheckout}>
              <div className={styles.formGroup}>
                <label>Họ tên</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className={styles.formGroup}>
                <label>Số điện thoại</label>
                <input required type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div className={styles.formGroup}>
                <label>Địa chỉ giao hàng (Biên Hòa)</label>
                <textarea required rows="3" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})}></textarea>
              </div>
              <div className={styles.summaryBox}>
                <div className={styles.summaryRow}>
                  <span>Tạm tính:</span>
                  <span>{getCartTotal().toLocaleString('vi-VN')}đ</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Phí giao hàng:</span>
                  <span>15.000đ</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Tổng cộng:</span>
                  <span>{(getCartTotal() + 15000).toLocaleString('vi-VN')}đ</span>
                </div>
              </div>
              <button type="submit" className={`btn-primary ${styles.submitBtn}`}>Xác nhận đặt hàng</button>
              <button type="button" className={styles.backBtn} onClick={() => setIsCheckingOut(false)}>Quay lại giỏ hàng</button>
            </form>
          ) : (
            <>
              {cartItems.length === 0 ? (
                <div className={styles.emptyCart}>
                  <span>🛒</span>
                  <p>Giỏ hàng đang trống</p>
                </div>
              ) : (
                <div className={styles.cartItems}>
                  {cartItems.map(item => (
                    <div key={item.cartId} className={styles.cartItem}>
                      <div className={styles.itemImage}>{item.image}</div>
                      <div className={styles.itemInfo}>
                        <h4>{item.name}</h4>
                        {item.options && (
                          <p className={styles.itemOptions}>
                            Đá: {item.options.iceLevel} | Đường: {item.options.sugarLevel}
                          </p>
                        )}
                        <span className={styles.itemPrice}>{item.price.toLocaleString('vi-VN')}đ</span>
                      </div>
                      <div className={styles.itemActions}>
                        <div className={styles.quantityControl}>
                          <button onClick={() => updateQuantity(item.cartId, -1)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.cartId, 1)}>+</button>
                        </div>
                        <button className={styles.removeBtn} onClick={() => removeFromCart(item.cartId)}>🗑️</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {!isCheckingOut && !orderSuccess && cartItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totalInfo}>
              <span>Tổng cộng:</span>
              <span className={styles.totalPrice}>{getCartTotal().toLocaleString('vi-VN')}đ</span>
            </div>
            <button className={`btn-primary ${styles.checkoutBtn}`} onClick={() => setIsCheckingOut(true)}>
              Tiến hành thanh toán
            </button>
          </div>
        )}
      </div>
    </>
  );
}
