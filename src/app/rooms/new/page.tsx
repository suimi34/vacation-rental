'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import styles from './page.module.css';

export default function NewRoom() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    roomType: '',
    maxGuests: '1',
    bedrooms: '1',
    beds: '1',
    bathrooms: '1',
    address: '',
    city: '',
    amenities: [] as string[],
  });

  const amenitiesList = [
    'WiFi',
    'キッチン',
    'エアコン',
    '洗濯機',
    'テレビ',
    'ドライヤー',
    '駐車場',
    'プール',
    'ジム',
    'ペット可',
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAmenityChange = (amenity: string) => {
    setFormData((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <>
      <Header isLoggedIn={true} userName="ホスト" />
      <main className={styles.newRoom}>
        <div className={styles.container}>
          <h1>お部屋を掲載する</h1>
          <p className={styles.subtitle}>
            あなたのお部屋をVacation Rentalに掲載して、世界中のゲストをお迎えしましょう。
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Basic Info */}
            <section className={styles.formSection}>
              <h2>基本情報</h2>
              <div className={styles.formGroup}>
                <label htmlFor="title">タイトル</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={styles.formControl}
                  placeholder="例: 渋谷の静かなアパートメント"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="description">説明</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className={styles.formControl}
                  rows={5}
                  placeholder="お部屋の特徴や周辺環境を詳しく説明してください"
                  required
                />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="price">1泊あたりの料金 ($)</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    className={styles.formControl}
                    min="1"
                    required
                  />
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="roomType">部屋タイプ</label>
                  <select
                    id="roomType"
                    name="roomType"
                    value={formData.roomType}
                    onChange={handleChange}
                    className={styles.formControl}
                    required
                  >
                    <option value="">選択してください</option>
                    <option value="entire">まるまる貸切</option>
                    <option value="private">個室</option>
                    <option value="shared">シェアルーム</option>
                  </select>
                </div>
              </div>
            </section>

            {/* Room Details */}
            <section className={styles.formSection}>
              <h2>部屋の詳細</h2>
              <div className={`${styles.formRow} ${styles.formRow4}`}>
                <div className={styles.formGroup}>
                  <label htmlFor="maxGuests">最大ゲスト数</label>
                  <select
                    id="maxGuests"
                    name="maxGuests"
                    value={formData.maxGuests}
                    onChange={handleChange}
                    className={styles.formControl}
                  >
                    {[...Array(16)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}人
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="bedrooms">寝室数</label>
                  <select
                    id="bedrooms"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    className={styles.formControl}
                  >
                    {[...Array(10)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}室
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="beds">ベッド数</label>
                  <select
                    id="beds"
                    name="beds"
                    value={formData.beds}
                    onChange={handleChange}
                    className={styles.formControl}
                  >
                    {[...Array(10)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}台
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="bathrooms">バスルーム数</label>
                  <select
                    id="bathrooms"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    className={styles.formControl}
                  >
                    {[...Array(10)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1}室
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Location */}
            <section className={styles.formSection}>
              <h2>所在地</h2>
              <div className={styles.formGroup}>
                <label htmlFor="address">住所</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={styles.formControl}
                  placeholder="例: 渋谷区神南1-1-1"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="city">市区町村</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className={styles.formControl}
                  placeholder="例: 東京都渋谷区"
                  required
                />
              </div>
            </section>

            {/* Amenities */}
            <section className={styles.formSection}>
              <h2>アメニティ</h2>
              <div className={styles.amenitiesCheckboxes}>
                {amenitiesList.map((amenity) => (
                  <label key={amenity} className={styles.checkboxLabel}>
                    <input
                      type="checkbox"
                      checked={formData.amenities.includes(amenity)}
                      onChange={() => handleAmenityChange(amenity)}
                    />
                    <span>{amenity}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Photos */}
            <section className={styles.formSection}>
              <h2>写真</h2>
              <div className={styles.photoUpload}>
                <div className={styles.dropzone}>
                  <p>写真をドラッグ&ドロップ</p>
                  <p>または</p>
                  <label className={styles.btnOutline}>
                    ファイルを選択
                    <input type="file" multiple accept="image/*" hidden />
                  </label>
                </div>
              </div>
            </section>

            {/* Submit */}
            <div className={styles.formActions}>
              <button type="submit" className={styles.submitBtn}>
                掲載する
              </button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
