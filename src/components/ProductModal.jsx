"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import styles from './ProductModal.module.css';

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [iceLevel, setIceLevel] = useState('100%');
  const [sugarLevel, setSugarLevel] = useState('Bình thường');
  const [quantity, setQuantity] = useState(1);

  const isDrink = product.category === 'Sữa Hạt' || product.category === 'Trà & Nước Ép';

  const handleAddToCart = () => {
    const options = isDrink ? { iceLevel, sugarLevel } : null;
    addToCart(product, options);
    // You can also loop for quantity or just add multiple, for now just pass options.
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>×</button>
        
        <div className={styles.header}>
          <div className={styles.imagePlaceholder} style={{position: 'relative'}}>
            {product.image.startsWith('/') ? (
              <Image src={product.image} alt={product.name} fill style={{objectFit: 'cover', borderRadius: '12px'}} />
            ) : (
              <span className={styles.emoji}>{product.image}</span>
            )}
          </div>
          <div className={styles.info}>
            <h3 className={styles.title}>{product.name}</h3>
            <p className={styles.price}>{product.price.toLocaleString('vi-VN')}đ</p>
          </div>
        </div>

        <div className={styles.body}>
          {isDrink && (
            <>
              <div className={styles.optionGroup}>
                <h4>Mức Đá</h4>
                <div className={styles.options}>
                  {['100%', '50%', 'Không đá'].map(level => (
                    <button 
                      key={level}
                      className={`${styles.optionBtn} ${iceLevel === level ? styles.active : ''}`}
                      onClick={() => setIceLevel(level)}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.optionGroup}>
                <h4>Mức Đường</h4>
                <div className={styles.options}>
                  {['Bình thường', 'Ít đường', 'Không đường'].map(level => (
                    <button 
                      key={level}
                      className={`${styles.optionBtn} ${sugarLevel === level ? styles.active : ''}`}
                      onClick={() => setSugarLevel(level)}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className={styles.optionGroup}>
            <h4>Số lượng</h4>
            <div className={styles.quantityControl}>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button className={`btn-primary ${styles.submitBtn}`} onClick={handleAddToCart}>
            Thêm vào giỏ - {(product.price * quantity).toLocaleString('vi-VN')}đ
          </button>
        </div>
      </div>
    </div>
  );
}
