import { EnvConfig } from "./env.validation";

export default function configuration() {
  const env = process.env as unknown as EnvConfig;

  return {
    port: Number(env.PORT),
    database: {
      url: env.DATABASE_URL,
    },
    redis: {
      url: env.REDIS_URL,
    },
    supabase: {
      url: env.SUPABASE_URL,
      serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY,
    },
    jwt: {
      accessSecret: env.JWT_ACCESS_SECRET,
      refreshSecret: env.JWT_REFRESH_SECRET,
      accessExpiresIn: env.JWT_ACCESS_EXPIRES_IN,
      refreshExpiresIn: env.JWT_REFRESH_EXPIRES_IN,
    },
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      callbackUrl: env.GOOGLE_CALLBACK_URL,
    },
    gemini: {
      apiKey: env.GEMINI_API_KEY,
    },
    osrm: {
      baseUrl: env.OSRM_BASE_URL,
    },
    traffic: {
      dataSource: env.TRAFFIC_DATA_SOURCE,
    },
  };
}
