import { Redis } from '@upstash/redis'

const url = process.env.UPSTASH_REDIS_REST_URL
const token = process.env.UPSTASH_REDIS_REST_TOKEN

export const redis = url && token ? new Redis({ url, token }) : null

const HEARTS_PREFIX = 'hearts:'

export function heartsKey(slug: string): string {
  return `${HEARTS_PREFIX}${slug}`
}
