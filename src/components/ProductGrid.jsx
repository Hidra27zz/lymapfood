"use client";
import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { products, categories } from '@/data/menu';
import styles from './ProductGrid.module.css';

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState('Tất Cả');

  const categoryNames = ['Tất Cả', ...categories.map(c => c.name)];

  const filteredProducts = activeCategory === 'Tất Cả' 
    ? products 
    : products.filter(p => {
        const cat = categories.find(c => c.name === activeCategory);
        return cat && p.categoryId === cat.id;
      });

  return (
    <section className={styles.section} id="menu">
      <div className="container">
        <div className={styles.header}>
          <h2 className={styles.title}>Thực Đơn Nổi Bật</h2>
          <div className={styles.categories}>
            {categoryNames.map(cat => (
              <button 
                key={cat}
                className={`${styles.categoryBtn} ${activeCategory === cat ? styles.active : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
