'use client';

import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import styles from './page.module.css';

// Sample user data
const userData = {
  id: 1,
  name: '田中太郎',
  email: 'tanaka@example.com',
  image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
  joinedDate: '2020年3月',
  isSuperhost: true,
  isVerified: true,
  description: '東京在住のホストです。旅行が大好きで、世界中からのゲストをお迎えすることを楽しみにしています。',
  languages: ['日本語', '英語'],
  responseRate: 98,
  responseTime: '1時間以内',
  listings: [
    {
      id: 1,
      title: '渋谷の静かなアパートメント',
      price: 66,
      roomType: '個室',
      rating: 4.8,
      reviewCount: 42,
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
    },
    {
      id: 7,
      title: '目黒川沿いのモダンルーム',
      price: 75,
      roomType: 'まるまる貸切',
      rating: 4.9,
      reviewCount: 18,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
    },
  ],
  reviews: [
    {
      id: 1,
      author: '山田花子',
      authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50',
      date: '2024年1月',
      comment: '田中さんはとても親切なホストでした。チェックイン前から丁寧に連絡をくれて、滞在中も何かあればすぐに対応してくれました。',
    },
    {
      id: 2,
      author: '鈴木一郎',
      authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50',
      date: '2023年12月',
      comment: 'スーパーホストの名に恥じない素晴らしいおもてなしでした。また東京に来るときは必ずお願いしたいです。',
    },
  ],
};

export default function UserProfile({ params: _params }: { params: { id: string } }) {
  const user = userData; // In real app, fetch based on params.id

  return (
    <>
      <Header isLoggedIn={true} userName={user.name} />
      <main className={styles.userProfile}>
        <div className={styles.container}>
          {/* Profile Sidebar */}
          <aside className={styles.sidebar}>
            <div className={styles.profileCard}>
              <div className={styles.profileImage}>
                <img src={user.image} alt={user.name} />
              </div>
              <h1 className={styles.profileName}>{user.name}</h1>
              <p className={styles.profileJoined}>{user.joinedDate}からメンバー</p>

              <div className={styles.badges}>
                {user.isSuperhost && (
                  <span className={`${styles.badge} ${styles.badgeSuperhost}`}>スーパーホスト</span>
                )}
                {user.isVerified && (
                  <span className={`${styles.badge} ${styles.badgeVerified}`}>本人確認済み</span>
                )}
              </div>

              <div className={styles.stats}>
                <div className={styles.stat}>
                  <strong>{user.listings.length}</strong>
                  <span>掲載物件</span>
                </div>
                <div className={styles.stat}>
                  <strong>{user.reviews.length}</strong>
                  <span>レビュー</span>
                </div>
              </div>

              <hr />

              <div className={styles.details}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>言語</span>
                  <span className={styles.detailValue}>{user.languages.join('、')}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>返答率</span>
                  <span className={styles.detailValue}>{user.responseRate}%</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>返答時間</span>
                  <span className={styles.detailValue}>{user.responseTime}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className={styles.main}>
            {/* About Section */}
            <section className={styles.section}>
              <h2>{user.name}さんについて</h2>
              <p>{user.description}</p>
            </section>

            {/* Listings Section */}
            <section className={styles.section}>
              <h2>{user.name}さんの掲載物件</h2>
              <div className={styles.listingsGrid}>
                {user.listings.map((listing) => (
                  <Link href={`/rooms/${listing.id}`} key={listing.id} className={styles.listingCard}>
                    <div className={styles.listingImage}>
                      <img src={listing.image} alt={listing.title} />
                    </div>
                    <div className={styles.listingInfo}>
                      <span className={styles.listingType}>{listing.roomType}</span>
                      <h3 className={styles.listingTitle}>{listing.title}</h3>
                      <div className={styles.listingFooter}>
                        <span className={styles.listingRating}>
                          ★ {listing.rating} ({listing.reviewCount})
                        </span>
                        <span className={styles.listingPrice}>
                          <strong>${listing.price}</strong> / 泊
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Reviews Section */}
            <section className={styles.section}>
              <h2>{user.name}さんのレビュー</h2>
              <div className={styles.reviewsList}>
                {user.reviews.map((review) => (
                  <div key={review.id} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <img src={review.authorImage} alt={review.author} className={styles.reviewAvatar} />
                      <div>
                        <strong>{review.author}</strong>
                        <span className={styles.reviewDate}>{review.date}</span>
                      </div>
                    </div>
                    <p className={styles.reviewComment}>{review.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
