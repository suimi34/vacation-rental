import { NextResponse } from "next/server";

type HealthStatus = "ok" | "error";

interface ServiceHealth {
  status: HealthStatus;
  latency?: number;
  message?: string;
}

interface HealthCheckResponse {
  status: HealthStatus;
  timestamp: string;
  version: string;
  uptime: number;
  services: {
    database: ServiceHealth;
  };
}

async function checkDatabase(): Promise<ServiceHealth> {
  const start = Date.now();

  try {
    // TODO: 実際のデータベース接続チェックを実装
    // 例: Prismaの場合
    // await prisma.$queryRaw`SELECT 1`;
    //
    // 例: pg (node-postgres)の場合
    // await pool.query('SELECT 1');

    const latency = Date.now() - start;

    return {
      status: "ok",
      latency,
      message: "Database connection not configured",
    };
  } catch (error) {
    return {
      status: "error",
      latency: Date.now() - start,
      message:
        error instanceof Error ? error.message : "Unknown database error",
    };
  }
}

export async function GET(): Promise<NextResponse<HealthCheckResponse>> {
  const startTime = process.uptime();

  const databaseHealth = await checkDatabase();

  const overallStatus: HealthStatus =
    databaseHealth.status === "ok" ? "ok" : "error";

  const response: HealthCheckResponse = {
    status: overallStatus,
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || "0.1.0",
    uptime: Math.floor(startTime),
    services: {
      database: databaseHealth,
    },
  };

  const statusCode = overallStatus === "ok" ? 200 : 503;

  return NextResponse.json(response, { status: statusCode });
}
