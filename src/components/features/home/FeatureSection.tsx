import styles from './FeatureSection.module.css';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: '🏠',
    title: 'ユニークな宿泊先',
    description: '世界中の個性豊かな宿泊施設から選べます',
  },
  {
    icon: '💰',
    title: 'お得な価格',
    description: 'ホテルよりもリーズナブルな価格で滞在できます',
  },
  {
    icon: '🔒',
    title: '安心の保証',
    description: '24時間サポートと保証制度で安心の旅を',
  },
];

export default function FeatureSection() {
  return (
    <section className={styles.featuresSection}>
      <h2 className={styles.sectionTitle}>Vacation Rentalを選ぶ理由</h2>
      <div className={styles.featuresGrid}>
        {features.map((feature, index) => (
          <div key={index} className={styles.featureCard}>
            <div className={styles.featureCardIcon}>{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
