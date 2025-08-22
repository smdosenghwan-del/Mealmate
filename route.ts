
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  const items = await prisma.shoppingItem.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const { name, quantity } = await req.json();
  if (!name) return NextResponse.json({ error: 'name required' }, { status: 400 });
  const item = await prisma.shoppingItem.create({ data: { name, quantity: quantity ?? null } });
  return NextResponse.json(item);
}

export async function PATCH(req: Request) {
  const body = await req.json();
  if (!body.id) return NextResponse.json({ error: 'id required' }, { status: 400 });
  const item = await prisma.shoppingItem.update({ where: { id: Number(body.id) }, data: { ...body, id: undefined } as any });
  return NextResponse.json(item);
}

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 });
  await prisma.shoppingItem.delete({ where: { id: Number(id) } });
  return NextResponse.json({ ok: true });
}
