import { NextRequest, NextResponse } from 'next/server';
import { uploadToS3, generateFileKey, validateFileType, validateFileSize, FILE_TYPES, FILE_SIZE_LIMITS } from '@/lib/s3';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const folder = formData.get('folder') as string || 'uploads';
    const userId = formData.get('userId') as string;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [...FILE_TYPES.IMAGES, ...FILE_TYPES.DOCUMENTS, ...FILE_TYPES.VIDEOS, ...FILE_TYPES.AUDIO];
    if (!validateFileType(file.name, allowedTypes)) {
      return NextResponse.json(
        { error: 'Invalid file type. Allowed types: ' + allowedTypes.join(', ') },
        { status: 400 }
      );
    }

    // Validate file size
    const maxSize = FILE_SIZE_LIMITS.VIDEO; // 100MB default
    if (!validateFileSize(file.size, maxSize)) {
      return NextResponse.json(
        { error: `File too large. Maximum size: ${maxSize / (1024 * 1024)}MB` },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Generate unique file key
    const key = generateFileKey(folder, file.name, userId);

    // Upload to S3
    const result = await uploadToS3(
      buffer,
      key,
      file.type,
      {
        originalName: file.name,
        uploadedBy: userId || 'anonymous',
        uploadedAt: new Date().toISOString(),
      }
    );

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      file: {
        key: result.key,
        name: file.name,
        size: file.size,
        type: file.type,
        url: result.location,
        etag: result.etag,
      },
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Upload failed' },
      { status: 500 }
    );
  }
}
