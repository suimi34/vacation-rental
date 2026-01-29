'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import styles from './page.module.css';

// Sample search results
const searchResults = [
  {
    id: 1,
    title: '渋谷の静かなアパートメント',
    price: 66,
    roomType: '個室',
    maxGuests: 2,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    rating: 4.8,
    reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
    host: { name: '田中太郎', isSuperhost: true },
  },
  {
    id: 2,
    title: '新宿の眺めの良いマンション',
    price: 85,
    roomType: 'まるまる貸切',
    maxGuests: 4,
    bedrooms: 2,
    beds: 2,
    bathrooms: 1,
    rating: 4.9,
    reviewCount: 28,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
    host: { name: '佐藤花子', isSuperhost: true },
  },
  {
    id: 3,
    title: '浅草の伝統的な和室',
    price: 45,
    roomType: '個室',
    maxGuests: 2,
    bedrooms: 1,
    beds: 2,
    bathrooms: 1,
    rating: 4.7,
    reviewCount: 56,
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400',
    host: { name: '鈴木一郎', isSuperhost: false },
  },
  {
    id: 4,
    title: '六本木のモダンスタジオ',
    price: 120,
    roomType: 'まるまる貸切',
    maxGuests: 2,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    rating: 4.95,
    reviewCount: 89,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
    host: { name: '高橋美咲', isSuperhost: true },
  },
  {
    id: 5,
    title: '下北沢のアーティストロフト',
    price: 55,
    roomType: 'シェアルーム',
    maxGuests: 1,
    bedrooms: 1,
    beds: 1,
    bathrooms: 1,
    rating: 4.6,
    reviewCount: 23,
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=400',
    host: { name: '山田健太', isSuperhost: false },
  },
  {
    id: 6,
    title: '代官山のデザイナーズ',
    price: 95,
    roomType: 'まるまる貸切',
    maxGuests: 3,
    bedrooms: 1,
    beds: 2,
    bathrooms: 1,
    rating: 4.85,
    reviewCount: 67,
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400',
    host: { name: '伊藤さくら', isSuperhost: true },
  },
];

export default function SearchPage() {
  const [filters, setFilters] = useState({
    location: '',
    checkIn: '',
    checkOut: '',
    guests: '1',
    priceMin: '',
    priceMax: '',
    roomType: '',
  });

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      <Header />
      <main className={styles.searchPage}>
        {/* Search Filters */}
        <div className={styles.searchFilters}>
          <div className={styles.filtersContainer}>
            <div className={styles.filtersMain}>
              <div className={styles.filterGroup}>
                <label>目的地</label>
                <input
                  type="text"
                  name="location"
                  value={filters.location}
                  onChange={handleFilterChange}
                  placeholder="どこへ行きますか？"
                  className={styles.formControl}
                />
              </div>
              <div className={styles.filterGroup}>
                <label>チェックイン</label>
                <input
                  type="date"
                  name="checkIn"
                  value={filters.checkIn}
                  onChange={handleFilterChange}
                  className={styles.formControl}
                />
              </div>
              <div className={styles.filterGroup}>
                <label>チェックアウト</label>
                <input
                  type="date"
                  name="checkOut"
                  value={filters.checkOut}
                  onChange={handleFilterChange}
                  className={styles.formControl}
                />
              </div>
              <div className={styles.filterGroup}>
                <label>ゲスト</label>
                <select
                  name="guests"
                  value={filters.guests}
                  onChange={handleFilterChange}
                  className={styles.formControl}
                >
                  {[...Array(16)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}人
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className={styles.filtersSecondary}>
              <div className={`${styles.filterGroup} ${styles.filterGroupSmall}`}>
                <label>最低価格</label>
                <input
                  type="number"
                  name="priceMin"
                  value={filters.priceMin}
                  onChange={handleFilterChange}
                  placeholder="$"
                  className={styles.formControl}
                />
              </div>
              <div className={`${styles.filterGroup} ${styles.filterGroupSmall}`}>
                <label>最高価格</label>
                <input
                  type="number"
                  name="priceMax"
                  value={filters.priceMax}
                  onChange={handleFilterChange}
                  placeholder="$"
                  className={styles.formControl}
                />
              </div>
              <div className={styles.filterGroup}>
                <label>部屋タイプ</label>
                <select
                  name="roomType"
                  value={filters.roomType}
                  onChange={handleFilterChange}
                  className={styles.formControl}
                >
                  <option value="">すべて</option>
                  <option value="entire">まるまる貸切</option>
                  <option value="private">個室</option>
                  <option value="shared">シェアルーム</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Search Results */}
        <div className={styles.searchResults}>
          <div className={styles.resultsHeader}>
            <h1>東京のお部屋</h1>
            <p>{searchResults.length}件の宿泊先</p>
          </div>

          <div className={styles.resultsGrid}>
            {searchResults.map((room) => (
              <Link href={`/rooms/${room.id}`} key={room.id} className={styles.searchCard}>
                <div className={styles.cardImage}>
                  <img src={room.image} alt={room.title} />
                  {room.host.isSuperhost && (
                    <span className={styles.superhostBadge}>スーパーホスト</span>
                  )}
                </div>
                <div className={styles.cardInfo}>
                  <div className={styles.cardHeader}>
                    <span className={styles.cardType}>{room.roomType}</span>
                    <span className={styles.cardRating}>
                      ★ {room.rating} ({room.reviewCount})
                    </span>
                  </div>
                  <h3 className={styles.cardTitle}>{room.title}</h3>
                  <p className={styles.cardSpecs}>
                    ゲスト{room.maxGuests}人 · 寝室{room.bedrooms} · ベッド{room.beds}
                  </p>
                  <p className={styles.cardPrice}>
                    <strong>${room.price}</strong> / 泊
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
