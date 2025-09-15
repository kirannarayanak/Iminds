import { NextRequest, NextResponse } from 'next/server';
import { createMuxAsset } from '@/lib/mux';

export async function POST(request: NextRequest) {
  try {
    const { inputUrl, playbackPolicy, metadata } = await request.json();

    if (!inputUrl) {
      return NextResponse.json(
        { error: 'Input URL is required for Mux asset creation' },
        { status: 400 }
      );
    }

    const result = await createMuxAsset(inputUrl, playbackPolicy, metadata);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to create Mux asset' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      asset: result.asset,
    });
  } catch (error) {
    console.error('Error creating Mux asset:', error);
    return NextResponse.json(
      { error: 'Failed to create Mux asset' },
      { status: 500 }
    );
  }
}
