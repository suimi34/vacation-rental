import Link from 'next/link';
import styles from './RoomCard.module.css';

export interface Room {
  id: number;
  title: string;
  price: number;
  roomType: string;
  image: string;
}

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <Link href={`/rooms/${room.id}`} className={styles.roomCard}>
      <div className={styles.roomCardImage}>
        <img src={room.image} alt={room.title} />
      </div>
      <div className={styles.roomCardInfo}>
        <span className={styles.roomCardType}>{room.roomType}</span>
        <h3 className={styles.roomCardTitle}>{room.title}</h3>
        <p className={styles.roomCardPrice}>
          <strong>${room.price}</strong> / 泊
        </p>
      </div>
    </Link>
  );
}
