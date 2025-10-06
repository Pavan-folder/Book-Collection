import { registerAs } from '@nestjs/config';

export default registerAs('redis', () => {
  const port = process.env.REDIS_PORT ? parseInt(process.env.REDIS_PORT, 10) : 6379;
  return {
    host: process.env.REDIS_HOST || 'localhost',
    port,
    password: process.env.REDIS_PASSWORD || undefined,
    db: 0,
    ttl: 0,
    enabled: false, // Disabled Redis to avoid connection refused errors
  };
});
