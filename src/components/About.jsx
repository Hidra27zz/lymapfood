import React from 'react';
import Image from 'next/image';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={`container ${styles.aboutContainer}`}>
        <div className={styles.imageCol}>
          <div className={styles.imageWrapper}>
            <Image 
              src="/images/suadaunanh.webp" 
              alt="Sữa đậu nành nguyên chất Lý Mập Food" 
              fill
              style={{objectFit: 'cover', borderRadius: '20px'}}
            />
            <div className={styles.experienceBadge}>
              <span className={styles.expNumber}>100%</span>
              <span className={styles.expText}>Tự nhiên</span>
            </div>
          </div>
        </div>
        
        <div className={styles.contentCol}>
          <h4 className={styles.subtitle}>VỀ LÝ MẬP FOOD</h4>
          <h2 className={styles.title}>
            Hương vị thuần khiết từ <span className="text-gradient">Nguyên Liệu Sạch</span>
          </h2>
          
          <div className={styles.description}>
            <p>
              Tọa lạc tại khu phố sầm uất Phú Gia 2, Trảng Dài, <strong>Lý Mập Food</strong> tự hào mang đến cho khách hàng những thức uống giải khát mát lành và đồ ăn vặt chất lượng nhất. 
            </p>
            <p>
              Đặc sản làm nên tên tuổi của chúng tôi là các dòng sữa hạt: <em>Sữa đậu nành nguyên chất không pha bột</em>, sữa bắp thơm lừng béo ngậy, kết hợp cùng các loại topping đa dạng như kem muối, sương sáo, matcha... Ngoài ra, các set đồ ăn healthy (cơm gạo lức, ức gà) luôn được chuẩn bị tươi mới mỗi ngày.
            </p>
          </div>
          
          <ul className={styles.features}>
            <li>
              <span className={styles.checkIcon}>✓</span>
              Nấu mới mỗi ngày, không chất bảo quản.
            </li>
            <li>
              <span className={styles.checkIcon}>✓</span>
              Công thức Mix vị độc quyền vô cùng bắt miệng.
            </li>
            <li>
              <span className={styles.checkIcon}>✓</span>
              Giao hàng hỏa tốc qua ShopeeFood và GrabFood.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
