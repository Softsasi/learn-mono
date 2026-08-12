/** Centralized environment configuration.
 *
 * Read each variable once, convert its type, and provide a default — don't
 * scatter process.env reads across route handlers. Fail fast on missing
 * required values at startup, not deep in a request handler.
 *
 * @see https://nextrush.dev/docs/production/configuration
 */
export const config = {
  port: Number(process.env.PORT ?? 8080),
  host: process.env.HOST ?? '0.0.0.0',
  nodeEnv: process.env.NODE_ENV ?? 'development',
  databaseUrl: process.env.DATABASE_URL ?? 'postgresql://postgres:mysecretpassword@localhost:5433/blog_db',
  argon2SecretKey: process.env.ARGON2_SECRET_KEY ?? 'vuijorcwwvnyevzr',
  jwtSecretKey: process.env.JWT_SECRET_KEY ?? 'vuijorcwwvnyevzr',
};
