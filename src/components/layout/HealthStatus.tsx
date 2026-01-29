"use client";

import { useHealthCheck } from "@/hooks/useHealthCheck";
import styles from "./HealthStatus.module.css";

export default function HealthStatus() {
  const { health, isLoading, isHealthy, refetch } = useHealthCheck({
    pollingInterval: 60000, // 1分ごとにチェック
    autoFetch: true,
  });

  const getStatusLabel = () => {
    if (isLoading) return "確認中...";
    if (isHealthy) return "正常稼働中";
    return "一部に問題あり";
  };

  const getStatusClass = () => {
    if (isLoading) return styles.loading;
    if (isHealthy) return styles.healthy;
    return styles.unhealthy;
  };

  return (
    <div className={styles.container} onClick={refetch} title="クリックで再チェック">
      <span className={`${styles.indicator} ${getStatusClass()}`} />
      <span className={styles.label}>{getStatusLabel()}</span>
      {health && (
        <span className={styles.latency}>
          DB: {health.services.database.latency ?? "-"}ms
        </span>
      )}
    </div>
  );
}
