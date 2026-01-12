import { NextRequest, NextResponse } from 'next/server';
import { schema } from '../schema';

interface Props {
  params: { id: string };
}

export async function GET(request: NextRequest, { params }: Props) {
  const { id } = await params;

  if (Number(id) > 10) return NextResponse.json({ error: 'Product Not Found' }, { status: 404 });

  return NextResponse.json({ id: 1, name: 'Beer', price: 11 });
}

export async function PUT(request: NextRequest, { params }: Props) {
  const { id } = await params;
  const body = await request.json();

  const validation = schema.safeParse(body);

  if (!validation.success) return NextResponse.json({ error: validation.error }, { status: 400 });

  if (Number(id) > 10) return NextResponse.json({ errors: 'Product not found' }, { status: 400 });

  return NextResponse.json({ id: 1, name: body.name, price: body.price });
}

export async function DELETE(request: NextRequest, { params }: Props) {
  const { id } = await params;
  if (Number(id) > 10) return NextResponse.json({ error: 'User not found' }, { status: 404 });
  return NextResponse.json({});
}
