import React from 'react';
import Image from 'next/image';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContent}`}>
        <div className={styles.logo}>
          <Image src="/images/logo.jpg" alt="Lý Mập Food" width={40} height={40} style={{borderRadius: '50%'}} />
          <span className="text-gradient">Lý Mập</span> Food
        </div>
        
        <nav className={styles.nav}>
          <a href="#home" className={styles.navLink}>Trang chủ</a>
          <a href="#about" className={styles.navLink}>Giới thiệu</a>
          <a href="#menu" className={styles.navLink}>Thực đơn</a>
        </nav>

        <div className={styles.actions}>
          <a href="https://shopeefood.vn/dong-nai/ly-map-food-phu-gia-2" target="_blank" rel="noreferrer" className="btn-primary" style={{backgroundColor: '#ee4d2d'}}>
            ShopeeFood
          </a>
          <a href="https://food.grab.com/vn/vi/restaurant/s%E1%BB%AFa-%C4%91%E1%BA%ADu-n%C3%A0nh-l%C3%BD-m%E1%BA%ADp-food-s%E1%BB%AFa-%C4%91%E1%BA%ADu-n%C3%A0nh-mix-v%E1%BB%8B-%C4%83n-v%E1%BA%B7t-delivery/5-C7CYKEUGRZLGEJ" target="_blank" rel="noreferrer" className="btn-primary" style={{backgroundColor: '#00b14f'}}>
            GrabFood
          </a>
        </div>
      </div>
    </header>
  );
}
