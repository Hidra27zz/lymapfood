import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        <div className={styles.column}>
          <h3 className={styles.logo}><span className="text-gradient">Lý Mập</span> Food</h3>
          <p className={styles.description}>
            Cửa hàng chuyên cung cấp các loại sữa hạt nguyên chất, đồ ăn vặt và set ăn healthy giao tận nơi tại Biên Hòa.
          </p>
          <div className={styles.socials}>
            <a href="https://www.facebook.com/lymapfood.dongkhoi" target="_blank" rel="noopener noreferrer" className={styles.socialIcon}>FB</a>
            <a href="#" className={styles.socialIcon}>IG</a>
            <a href="#" className={styles.socialIcon}>TK</a>
          </div>
        </div>

        <div className={styles.column}>
          <h4>Liên hệ</h4>
          <ul className={styles.list}>
            <li>📍 L5 - 27 Phú Gia 2, KP5, P. Trảng Dài, Biên Hòa</li>
            <li>📞 0988.38.8679 - 0915.588.679</li>
            <li>✉️ lienhe@lymapfood.vn</li>
          </ul>
        </div>

        <div className={styles.column}>
          <h4>Liên kết nhanh</h4>
          <ul className={styles.list}>
            <li><a href="#home">Trang chủ</a></li>
            <li><a href="#menu">Thực đơn</a></li>
            <li><a href="https://shopeefood.vn/dong-nai/ly-map-food-phu-gia-2" target="_blank" rel="noopener noreferrer">ShopeeFood</a></li>
            <li><a href="https://food.grab.com/vn/vi/restaurant/s%E1%BB%AFa-%C4%91%E1%BA%ADu-n%C3%A0nh-l%C3%BD-m%E1%BA%ADp-food-s%E1%BB%AFa-%C4%91%E1%BA%ADu-n%C3%A0nh-mix-v%E1%BB%8B-%C4%83n-v%E1%BA%B7t-delivery/5-C7CYKEUGRZLGEJ" target="_blank" rel="noopener noreferrer">GrabFood</a></li>
            <li><a href="https://www.foody.vn/dong-nai/ly-map-food-phu-gia-2/album-mon-an" target="_blank" rel="noopener noreferrer">Foody</a></li>
            <li><a href="https://www.facebook.com/lymapfood.dongkhoi" target="_blank" rel="noopener noreferrer">Fanpage FB</a></li>
          </ul>
        </div>
      </div>
      <div className={styles.copyright}>
        <p>© 2026 Lý Mập Food. All rights reserved.</p>
      </div>
      
      <div className={styles.floatingContact}>
        <button className={styles.zaloBtn}>Zalo</button>
        <button className={styles.messengerBtn}>Mess</button>
      </div>
    </footer>
  );
}
