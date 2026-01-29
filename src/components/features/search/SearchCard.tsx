import Link from 'next/link';
import styles from './SearchCard.module.css';

export interface SearchResult {
  id: number;
  title: string;
  price: number;
  roomType: string;
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  rating: number;
  reviewCount: number;
  image: string;
  host: {
    name: string;
    isSuperhost: boolean;
  };
}

interface SearchCardProps {
  room: SearchResult;
}

export default function SearchCard({ room }: SearchCardProps) {
  return (
    <Link href={`/rooms/${room.id}`} className={styles.searchCard}>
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
  );
}
