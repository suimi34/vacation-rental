"use client";

import { useState, useEffect, useCallback } from "react";
import {
  checkHealth,
  HealthCheckResponse,
  HealthCheckError,
} from "@/lib/api/health";

interface UseHealthCheckOptions {
  /** 自動ポーリング間隔（ミリ秒）。0で無効 */
  pollingInterval?: number;
  /** マウント時に自動実行するか */
  autoFetch?: boolean;
}

interface UseHealthCheckResult {
  /** ヘルスチェックのレスポンス */
  health: HealthCheckResponse | null;
  /** ロード中かどうか */
  isLoading: boolean;
  /** エラー情報 */
  error: HealthCheckError | Error | null;
  /** 全体が正常かどうか */
  isHealthy: boolean;
  /** 手動でヘルスチェックを実行 */
  refetch: () => Promise<void>;
}

export function useHealthCheck(
  options: UseHealthCheckOptions = {}
): UseHealthCheckResult {
  const { pollingInterval = 0, autoFetch = true } = options;

  const [health, setHealth] = useState<HealthCheckResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<HealthCheckError | Error | null>(null);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await checkHealth();
      setHealth(data);
    } catch (err) {
      if (err instanceof HealthCheckError) {
        setError(err);
        setHealth(err.response ?? null);
      } else if (err instanceof Error) {
        setError(err);
      } else {
        setError(new Error("Unknown error occurred"));
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (autoFetch) {
      refetch();
    }
  }, [autoFetch, refetch]);

  useEffect(() => {
    if (pollingInterval <= 0) return;

    const intervalId = setInterval(refetch, pollingInterval);

    return () => clearInterval(intervalId);
  }, [pollingInterval, refetch]);

  const isHealthy = health?.status === "ok";

  return {
    health,
    isLoading,
    error,
    isHealthy,
    refetch,
  };
}
