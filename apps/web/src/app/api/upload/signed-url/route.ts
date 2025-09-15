import { NextRequest, NextResponse } from 'next/server';
import { getSignedUrlForFile } from '@/lib/s3';

export async function POST(request: NextRequest) {
  try {
    const { key, expiresIn = 3600 } = await request.json();

    if (!key) {
      return NextResponse.json(
        { error: 'File key is required' },
        { status: 400 }
      );
    }

    const result = await getSignedUrlForFile(key, expiresIn);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      url: result.url,
      expiresIn,
    });
  } catch (error) {
    console.error('Signed URL error:', error);
    return NextResponse.json(
      { error: 'Failed to generate signed URL' },
      { status: 500 }
    );
  }
}
