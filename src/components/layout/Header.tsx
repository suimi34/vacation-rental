'use client';

import Link from 'next/link';
import { useState } from 'react';
import styles from './Header.module.css';

interface HeaderProps {
  isLoggedIn?: boolean;
  userName?: string;
}

export default function Header({ isLoggedIn = false, userName = '' }: HeaderProps) {
  const [showModal, setShowModal] = useState<'login' | 'register' | null>(null);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>
          <Link href="/">
            <svg viewBox="0 0 24 24" width="30" height="30" fill="#4F46E5">
              <path d="M12 3L2 12h3v9h6v-6h2v6h6v-9h3L12 3z"/>
            </svg>
          </Link>
        </div>

        {isLoggedIn ? (
          <>
            <ul className={styles.nav}>
              <li>ホストする時間がない方はこちら</li>
              <li>ホスト</li>
              <li>旅行</li>
              <li>メッセージ</li>
              <li>ヘルプ</li>
            </ul>
            <div className={styles.user}>
              <div className={styles.userDropdown}>
                <span>{userName} ▼</span>
                <ul className={styles.dropdownMenu}>
                  <li><Link href="/users/1">マイページ</Link></li>
                  <li>サインアウト</li>
                </ul>
              </div>
            </div>
          </>
        ) : (
          <>
            <ul className={styles.nav}>
              <li>ホストになる</li>
              <li>ホストする時間がない方はこちら</li>
              <li>ヘルプ</li>
            </ul>
            <ul className={styles.user}>
              <li onClick={() => setShowModal('register')}>アカウント作成</li>
              <li onClick={() => setShowModal('login')}>ログイン</li>
            </ul>
          </>
        )}
      </header>

      {/* Register Modal */}
      {showModal === 'register' && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>まずは登録から。１分ほどで済みます。</h3>
            <form>
              <div className={styles.formGroup}>
                <label htmlFor="name">名前</label>
                <input type="text" id="name" name="name" className={styles.formControl} required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">メールアドレス</label>
                <input type="email" id="email" name="email" className={styles.formControl} required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="password">パスワード</label>
                <input type="password" id="password" name="password" className={styles.formControl} minLength={6} required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="password_confirmation">パスワード確認</label>
                <input type="password" id="password_confirmation" name="password_confirmation" className={styles.formControl} minLength={6} required />
              </div>
              <div className={styles.formGroup}>
                <button type="submit" className={`${styles.btn} ${styles.btnPink}`}>サインアップ</button>
              </div>
            </form>
            <div className={styles.modalClose} onClick={() => setShowModal(null)}>閉じる</div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showModal === 'login' && (
        <div className={styles.modalOverlay} onClick={() => setShowModal(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>メールアドレスと</h3>
            <h3 className={styles.modalTitle}>パスワードを入力してください。</h3>
            <form>
              <div className={styles.formGroup}>
                <label htmlFor="login_email">メールアドレス</label>
                <input type="email" id="login_email" name="email" className={styles.formControl} required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="login_password">パスワード</label>
                <input type="password" id="login_password" name="password" className={styles.formControl} required />
              </div>
              <div className={styles.formGroup}>
                <button type="submit" className={`${styles.btn} ${styles.btnPink}`}>サインイン</button>
              </div>
            </form>
            <div className={styles.modalClose} onClick={() => setShowModal(null)}>閉じる</div>
          </div>
        </div>
      )}
    </>
  );
}
