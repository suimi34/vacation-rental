import styles from './Footer.module.css';
import HealthStatus from './HealthStatus';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.selectors}>
          <div className={styles.selector}>
            日本語 <span>▼</span>
          </div>
          <div className={styles.selector}>
            USD <span>▼</span>
          </div>
        </div>
        <div className={styles.sections}>
          <div className={styles.section}>
            <h3>Vacation Rental</h3>
            <ul>
              <li>Vacation Rentalとは</li>
              <li>採用情報</li>
              <li>プレス</li>
              <li>ポリシー</li>
              <li>ヘルプ</li>
              <li>ダイバーシティ&ビロンギング</li>
            </ul>
          </div>
          <div className={styles.section}>
            <h3>スタッフのおすすめ</h3>
            <ul>
              <li>信頼&安全</li>
              <li>旅行クーポン</li>
              <li>GET!</li>
              <li>Vacation Rental Citizen</li>
              <li>出張</li>
              <li>ガイドブック</li>
            </ul>
          </div>
          <div className={styles.section}>
            <h3>ホスティング</h3>
            <ul>
              <li>ホストになる理由</li>
              <li>おもてなしの心</li>
              <li>ホストの責任</li>
            </ul>
          </div>
        </div>
      </div>
      <hr className={styles.divider} />
      <div className={styles.bottom}>
        <div className={styles.copyright}>
          <span>© Vacation Rental, Inc.</span>
          <HealthStatus />
        </div>
        <ul className={styles.links}>
          <li>利用規約とプライバシー</li>
          <li>サイトマップ</li>
          <div className={styles.social}>
            <span>f</span>
            <span>t</span>
            <span>ig</span>
          </div>
        </ul>
      </div>
    </footer>
  );
}
