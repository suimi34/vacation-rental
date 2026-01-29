'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import styles from './page.module.css';

// Sample room data
const roomData = {
  id: 1,
  title: '渋谷の静かなアパートメント',
  description: '渋谷駅から徒歩5分の便利なロケーション。静かな住宅街にあり、観光にもビジネスにも最適です。高速WiFi完備、キッチン利用可能。',
  price: 66,
  roomType: '個室',
  maxGuests: 2,
  bedrooms: 1,
  beds: 1,
  bathrooms: 1,
  images: [
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
  ],
  amenities: ['WiFi', 'キッチン', 'エアコン', '洗濯機', 'テレビ', 'ドライヤー'],
  host: {
    name: '田中太郎',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
    isSuperhost: true,
    reviews: 42,
  },
  reviews: [
    {
      id: 1,
      author: '山田花子',
      date: '2024年1月',
      rating: 5,
      comment: 'とても清潔で快適でした。ホストの方も親切で、また利用したいです。',
    },
    {
      id: 2,
      author: '鈴木一郎',
      date: '2023年12月',
      rating: 4,
      comment: '立地が良く、観光に便利でした。少し狭いですが、値段を考えると満足です。',
    },
  ],
  location: '東京都渋谷区',
};

export default function RoomDetail({ params: _params }: { params: { id: string } }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);

  const room = roomData; // In real app, fetch based on params.id

  return (
    <>
      <Header />
      <main className={styles.roomDetail}>
        {/* Image Gallery */}
        <div className={styles.gallery}>
          <div className={styles.galleryMain}>
            <img src={room.images[0]} alt={room.title} />
          </div>
          <div className={styles.gallerySide}>
            {room.images.slice(1, 3).map((img, idx) => (
              <img key={idx} src={img} alt={`${room.title} ${idx + 2}`} />
            ))}
          </div>
        </div>

        <div className={styles.content}>
          {/* Main Info */}
          <div className={styles.main}>
            <div className={styles.header}>
              <div>
                <h1>{room.title}</h1>
                <p className={styles.location}>{room.location}</p>
                <p className={styles.specs}>
                  {room.roomType} · ゲスト{room.maxGuests}人 ·
                  寝室{room.bedrooms} · ベッド{room.beds} ·
                  バスルーム{room.bathrooms}
                </p>
              </div>
            </div>

            {/* Host Info */}
            <div className={styles.host}>
              <img src={room.host.image} alt={room.host.name} className={styles.hostImage} />
              <div className={styles.hostInfo}>
                <p>ホスト: <strong>{room.host.name}</strong></p>
                {room.host.isSuperhost && (
                  <span className={styles.superhostBadge}>スーパーホスト</span>
                )}
              </div>
            </div>

            <hr className={styles.divider} />

            {/* Description */}
            <div className={styles.description}>
              <h2>お部屋について</h2>
              <p>{room.description}</p>
            </div>

            <hr className={styles.divider} />

            {/* Amenities */}
            <div className={styles.amenities}>
              <h2>アメニティ</h2>
              <ul className={styles.amenitiesList}>
                {room.amenities.map((amenity, idx) => (
                  <li key={idx} className={styles.amenityItem}>
                    <span className={styles.amenityIcon}>✓</span>
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>

            <hr className={styles.divider} />

            {/* Reviews */}
            <div className={styles.reviews}>
              <h2>レビュー ({room.reviews.length}件)</h2>
              <div className={styles.reviewsList}>
                {room.reviews.map((review) => (
                  <div key={review.id} className={styles.reviewItem}>
                    <div className={styles.reviewHeader}>
                      <strong>{review.author}</strong>
                      <span className={styles.reviewDate}>{review.date}</span>
                    </div>
                    <div className={styles.reviewRating}>
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </div>
                    <p>{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Card */}
          <div className={styles.sidebar}>
            <div className={styles.bookingCard}>
              <div className={styles.bookingPrice}>
                <strong>${room.price}</strong> / 泊
              </div>
              <form className={styles.bookingForm}>
                <div className={styles.bookingDates}>
                  <div className={styles.formGroup}>
                    <label>チェックイン</label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className={styles.formControl}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>チェックアウト</label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className={styles.formControl}
                    />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label>ゲスト</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className={styles.formControl}
                  >
                    {[...Array(room.maxGuests)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        ゲスト{i + 1}人
                      </option>
                    ))}
                  </select>
                </div>
                <button type="submit" className={styles.bookingBtn}>
                  予約する
                </button>
              </form>
              <div className={styles.bookingNote}>
                予約確定前にお支払いは発生しません。
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
