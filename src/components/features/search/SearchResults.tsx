import SearchCard, { SearchResult } from './SearchCard';
import styles from './SearchResults.module.css';

interface SearchResultsProps {
  results: SearchResult[];
  title?: string;
}

export default function SearchResults({ results, title = '東京のお部屋' }: SearchResultsProps) {
  return (
    <div className={styles.searchResults}>
      <div className={styles.resultsHeader}>
        <h1>{title}</h1>
        <p>{results.length}件の宿泊先</p>
      </div>

      <div className={styles.resultsGrid}>
        {results.map((room) => (
          <SearchCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
}
