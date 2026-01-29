import RoomCard, { Room } from './RoomCard';
import styles from './RoomGrid.module.css';

interface RoomGridProps {
  rooms: Room[];
}

export default function RoomGrid({ rooms }: RoomGridProps) {
  return (
    <section className={styles.roomsSection}>
      <h2 className={styles.sectionTitle}>人気のお部屋</h2>
      <div className={styles.roomsGrid}>
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </section>
  );
}
