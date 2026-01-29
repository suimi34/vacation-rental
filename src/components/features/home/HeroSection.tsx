'use client';

import Link from 'next/link';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroOverlay}>
        <div className={styles.heroContent}>
          <h1>どこへでも、自由に旅しよう。</h1>
          <form className={styles.heroSearch}>
            <div className={styles.heroSearchInputs}>
              <input type="text" placeholder="目的地" />
              <input type="date" placeholder="チェックイン" />
              <input type="date" placeholder="チェックアウト" />
              <input type="number" placeholder="ゲスト" min="1" />
            </div>
            <Link href="/search" className={styles.searchBtn}>
              検索
            </Link>
          </form>
        </div>
      </div>
    </section>
  );
}
