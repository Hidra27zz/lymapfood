import React from 'react';
import Image from 'next/image';
import styles from './HeroBanner.module.css';

export default function HeroBanner() {
  return (
    <section className={styles.hero} id="home">
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.content}>
          <span className={styles.badge}>Mới & Hot 🔥</span>
          <h1 className={styles.title}>
            Sữa Hạt Dinh Dưỡng &<br />
            <span className="text-gradient">Đồ Ăn Vặt Healthy</span>
          </h1>
          <p className={styles.description}>
            Khám phá hương vị tuyệt hảo từ Sữa Đậu Nành mix vị, Sữa Bắp thơm lừng cùng Set đồ ăn healthy đầy đủ dinh dưỡng tại Trảng Dài, Biên Hòa.
          </p>
          <div className={styles.actions}>
            <a href="https://shopeefood.vn/dong-nai/ly-map-food-phu-gia-2" target="_blank" rel="noreferrer" className="btn-primary" style={{backgroundColor: '#ee4d2d'}}>ShopeeFood</a>
            <a href="https://food.grab.com/vn/vi/restaurant/s%E1%BB%AFa-%C4%91%E1%BA%ADu-n%C3%A0nh-l%C3%BD-m%E1%BA%ADp-food-s%E1%BB%AFa-%C4%91%E1%BA%ADu-n%C3%A0nh-mix-v%E1%BB%8B-%C4%83n-v%E1%BA%B7t-delivery/5-C7CYKEUGRZLGEJ" target="_blank" rel="noreferrer" className="btn-primary" style={{backgroundColor: '#00b14f'}}>GrabFood</a>
            <a href="#menu" className={styles.btnSecondary}>Xem Thực Đơn</a>
          </div>
          
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>10k+</span>
              <span className={styles.statLabel}>Khách Hàng</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>100%</span>
              <span className={styles.statLabel}>Sạch Tự Nhiên</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>5⭐</span>
              <span className={styles.statLabel}>Đánh Giá</span>
            </div>
          </div>
        </div>
        
        <div className={styles.imageWrapper}>
          <div className={styles.imageDecoration}></div>
          <Image 
            src="/images/setTrungRauCuHealthy.webp" 
            alt="Sữa đậu nành và đồ ăn vặt Lý Mập Food" 
            width={600} 
            height={600} 
            className={styles.heroImage}
            priority
          />
          
          {/* Floating cards for wow effect */}
          <div className={`${styles.floatingCard} ${styles.float1}`}>
            <span className={styles.floatIcon}>🥛</span>
            <div>
              <strong>Sữa Đậu Nành Mix</strong>
              <p>Mới vắt thơm ngon</p>
            </div>
          </div>
          
          <div className={`${styles.floatingCard} ${styles.float2}`}>
            <span className={styles.floatIcon}>🥗</span>
            <div>
              <strong>Set Healthy</strong>
              <p>Chỉ từ 45k</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
