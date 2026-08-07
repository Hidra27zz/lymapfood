"use client";
import React from 'react';
import Image from 'next/image';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const currentPrice = product.salePrice || product.originalPrice;
  const isDiscounted = !!product.salePrice;

  return (
    <div className={styles.card}>
      {product.isBestSeller && <span className={styles.badge}>Best Seller 🔥</span>}
      <div className={styles.imagePlaceholder}>
        {product.image ? (
          <Image src={product.image} alt={product.name} fill style={{objectFit: 'cover', borderRadius: '12px'}} />
        ) : (
          <span className={styles.emoji}>🍴</span>
        )}
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>
        <div className={styles.footer}>
          <div className={styles.priceContainer}>
            <span className={styles.price}>
              {currentPrice.toLocaleString('vi-VN')}đ
            </span>
            {isDiscounted && (
              <span className={styles.originalPrice}>
                {product.originalPrice.toLocaleString('vi-VN')}đ
              </span>
            )}
          </div>
          <div style={{display: 'flex', gap: '8px', flexDirection: 'column'}}>
            <a 
              href="https://shopeefood.vn/dong-nai/ly-map-food-phu-gia-2" 
              target="_blank" 
              rel="noreferrer"
              className="btn-accent"
              style={{textDecoration: 'none', backgroundColor: '#ee4d2d', padding: '6px 12px', fontSize: '12px', textAlign: 'center'}}
            >
              ShopeeFood
            </a>
            <a 
              href="https://food.grab.com/vn/vi/restaurant/s%E1%BB%AFa-%C4%91%E1%BA%ADu-n%C3%A0nh-l%C3%BD-m%E1%BA%ADp-food-s%E1%BB%AFa-%C4%91%E1%BA%ADu-n%C3%A0nh-mix-v%E1%BB%8B-%C4%83n-v%E1%BA%B7t-delivery/5-C7CYKEUGRZLGEJ" 
              target="_blank" 
              rel="noreferrer"
              className="btn-accent"
              style={{textDecoration: 'none', backgroundColor: '#00b14f', padding: '6px 12px', fontSize: '12px', textAlign: 'center'}}
            >
              GrabFood
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
