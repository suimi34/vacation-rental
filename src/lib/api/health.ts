export type HealthStatus = "ok" | "error";

export interface ServiceHealth {
  status: HealthStatus;
  latency?: number;
  message?: string;
}

export interface HealthCheckResponse {
  status: HealthStatus;
  timestamp: string;
  version: string;
  uptime: number;
  services: {
    database: ServiceHealth;
  };
}

export class HealthCheckError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public response?: HealthCheckResponse,
  ) {
    super(message);
    this.name = "HealthCheckError";
  }
}

export async function checkHealth(
  baseUrl?: string,
): Promise<HealthCheckResponse> {
  const url = baseUrl ? `${baseUrl}/api/health` : "/api/health";

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  const data: HealthCheckResponse = await response.json();

  if (!response.ok) {
    throw new HealthCheckError(
      `Health check failed with status ${response.status}`,
      response.status,
      data,
    );
  }

  return data;
}

export function isHealthy(health: HealthCheckResponse): boolean {
  return health.status === "ok";
}

export function isDatabaseHealthy(health: HealthCheckResponse): boolean {
  return health.services.database.status === "ok";
}
