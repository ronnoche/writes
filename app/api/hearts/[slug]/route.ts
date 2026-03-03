import { NextResponse } from 'next/server'
import { redis, heartsKey } from '@/lib/redis'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  if (!slug) return NextResponse.json({ count: 0 }, { status: 400 })

  if (!redis) {
    return NextResponse.json({ count: 0 })
  }

  try {
    const count = await redis.get<number>(heartsKey(slug))
    return NextResponse.json({ count: count ?? 0 })
  } catch {
    return NextResponse.json({ count: 0 })
  }
}

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  if (!slug) return NextResponse.json({ count: 0 }, { status: 400 })

  if (!redis) {
    return NextResponse.json({ count: 0 })
  }

  try {
    const count = await redis.incr(heartsKey(slug))
    return NextResponse.json({ count })
  } catch {
    return NextResponse.json({ count: 0 })
  }
}
