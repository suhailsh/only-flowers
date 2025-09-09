// src/app/api/flowers/route.ts
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const flowers = await prisma.flower.findMany();
    return NextResponse.json(flowers);
  } catch (error) {
    return NextResponse.json({ error: 'Error fetching flowers' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const flower = await prisma.flower.create({
      data: body,
    });
    return NextResponse.json(flower, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Error creating flower' }, { status: 500 });
  }
}