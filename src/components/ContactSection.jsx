import React from 'react';
import styles from './ContactSection.module.css';

export default function ContactSection() {
  return (
    <section className={styles.contact} id="contact">
      <div className={`container ${styles.contactContainer}`}>
        
        <div className={styles.card}>
          <div className={styles.icon}>📍</div>
          <h3 className={styles.cardTitle}>Địa Chỉ Cửa Hàng</h3>
          <p className={styles.cardText}>L5 - 27 Phú Gia 2, KP5, P. Trảng Dài, Biên Hòa, Đồng Nai</p>
        </div>
        
        <div className={styles.card}>
          <div className={styles.icon}>📞</div>
          <h3 className={styles.cardTitle}>Đường Dây Nóng</h3>
          <p className={styles.cardText}>
            <a href="tel:0988388679">0988.38.8679</a><br />
            <a href="tel:0915588679">0915.588.679</a>
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.icon}>🌐</div>
          <h3 className={styles.cardTitle}>Mạng Xã Hội</h3>
          <div className={styles.socialLinks}>
            <a href="https://www.facebook.com/lymapfood.dongkhoi" target="_blank" rel="noreferrer" className={styles.socialBtn}>Facebook</a>
            <a href="https://shopeefood.vn/dong-nai/ly-map-food-phu-gia-2" target="_blank" rel="noreferrer" className={styles.socialBtn} style={{backgroundColor: '#ee4d2d'}}>ShopeeFood</a>
            <a href="https://food.grab.com/vn/vi/restaurant/s%E1%BB%AFa-%C4%91%E1%BA%ADu-n%C3%A0nh-l%C3%BD-m%E1%BA%ADp-food-s%E1%BB%AFa-%C4%91%E1%BA%ADu-n%C3%A0nh-mix-v%E1%BB%8B-%C4%83n-v%E1%BA%B7t-delivery/5-C7CYKEUGRZLGEJ" target="_blank" rel="noreferrer" className={styles.socialBtn} style={{backgroundColor: '#00b14f'}}>GrabFood</a>
            <a href="https://www.foody.vn/dong-nai/ly-map-food-phu-gia-2/album-mon-an" target="_blank" rel="noreferrer" className={styles.socialBtn} style={{backgroundColor: '#d3232a'}}>Foody</a>
          </div>
        </div>

      </div>
    </section>
  );
}
