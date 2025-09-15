import { NextRequest, NextResponse } from 'next/server';
import { getMuxAsset, deleteMuxAsset } from '@/lib/mux';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        { error: 'Asset ID is required' },
        { status: 400 }
      );
    }

    const result = await getMuxAsset(id);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to retrieve asset' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      asset: result.asset,
    });
  } catch (error) {
    console.error('Error retrieving asset:', error);
    return NextResponse.json(
      { error: 'Failed to retrieve asset' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        { error: 'Asset ID is required' },
        { status: 400 }
      );
    }

    const result = await deleteMuxAsset(id);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to delete asset' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    console.error('Error deleting asset:', error);
    return NextResponse.json(
      { error: 'Failed to delete asset' },
      { status: 500 }
    );
  }
}




