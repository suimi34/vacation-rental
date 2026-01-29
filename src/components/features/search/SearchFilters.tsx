'use client';

import styles from './SearchFilters.module.css';

export interface SearchFilterValues {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  priceMin: string;
  priceMax: string;
  roomType: string;
}

interface SearchFiltersProps {
  filters: SearchFilterValues;
  onFilterChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export default function SearchFilters({ filters, onFilterChange }: SearchFiltersProps) {
  return (
    <div className={styles.searchFilters}>
      <div className={styles.filtersContainer}>
        <div className={styles.filtersMain}>
          <div className={styles.filterGroup}>
            <label>目的地</label>
            <input
              type="text"
              name="location"
              value={filters.location}
              onChange={onFilterChange}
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
              onChange={onFilterChange}
              className={styles.formControl}
            />
          </div>
          <div className={styles.filterGroup}>
            <label>チェックアウト</label>
            <input
              type="date"
              name="checkOut"
              value={filters.checkOut}
              onChange={onFilterChange}
              className={styles.formControl}
            />
          </div>
          <div className={styles.filterGroup}>
            <label>ゲスト</label>
            <select
              name="guests"
              value={filters.guests}
              onChange={onFilterChange}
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
              onChange={onFilterChange}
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
              onChange={onFilterChange}
              placeholder="$"
              className={styles.formControl}
            />
          </div>
          <div className={styles.filterGroup}>
            <label>部屋タイプ</label>
            <select
              name="roomType"
              value={filters.roomType}
              onChange={onFilterChange}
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
  );
}
