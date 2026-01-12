import { NextRequest, NextResponse } from 'next/server';
import { schema } from './schema';

export function GET(request: NextRequest) {
  return NextResponse.json([
    { id: 1, name: 'Milk', price: 4.99 },
    { id: 2, name: 'Burger', price: 6.49 },
    { id: 3, name: 'Cooke', price: 2.99 },
  ]);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const validation = schema.safeParse(body)

  if (!validation.success) return NextResponse.json({error: validation.error}, {status: 400})
  return NextResponse.json({ id: 4, name: body.name, price: body.price }, { status: 201 });
}
