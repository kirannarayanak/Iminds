import { NextRequest, NextResponse } from 'next/server';
import { createMuxUploadUrl } from '@/lib/mux';

export async function POST(request: NextRequest) {
  try {
    const { fileName, metadata } = await request.json();

    if (!fileName) {
      return NextResponse.json(
        { error: 'File name is required for upload URL creation' },
        { status: 400 }
      );
    }

    const result = await createMuxUploadUrl(fileName, metadata);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || 'Failed to create upload URL' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      upload: result.upload,
    });
  } catch (error) {
    console.error('Error creating upload URL:', error);
    return NextResponse.json(
      { error: 'Failed to create upload URL' },
      { status: 500 }
    );
  }
}
