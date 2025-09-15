import Mux from '@mux/mux-node';

// Mux client configuration
const mux = new Mux({
  tokenId: process.env.MUX_TOKEN_ID!,
  tokenSecret: process.env.MUX_TOKEN_SECRET!,
});

// Create a new asset (video upload)
export async function createMuxAsset(
  inputUrl: string,
  playbackPolicy: 'public' | 'signed' = 'public',
  metadata?: Record<string, any>
) {
  try {
    const asset = await mux.video.assets.create({
      input: inputUrl,
      playback_policy: playbackPolicy,
      metadata: metadata || {},
    });

    return {
      success: true,
      asset: {
        id: asset.id,
        status: asset.status,
        playback_id: asset.playback_ids?.[0]?.id,
        duration: asset.duration,
        created_at: asset.created_at,
        mp4_support: asset.mp4_support,
        hls_support: asset.hls_support,
      },
    };
  } catch (error) {
    console.error('Error creating Mux asset:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create asset',
    };
  }
}

// Get asset details
export async function getMuxAsset(assetId: string) {
  try {
    const asset = await mux.video.assets.retrieve(assetId);
    return {
      success: true,
      asset: {
        id: asset.id,
        status: asset.status,
        playback_id: asset.playback_ids?.[0]?.id,
        duration: asset.duration,
        created_at: asset.created_at,
        mp4_support: asset.mp4_support,
        hls_support: asset.hls_support,
        aspect_ratio: asset.aspect_ratio,
        resolution: asset.resolution,
      },
    };
  } catch (error) {
    console.error('Error retrieving Mux asset:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to retrieve asset',
    };
  }
}

// Delete asset
export async function deleteMuxAsset(assetId: string) {
  try {
    await mux.video.assets.del(assetId);
    return {
      success: true,
      message: 'Asset deleted successfully',
    };
  } catch (error) {
    console.error('Error deleting Mux asset:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to delete asset',
    };
  }
}

// Create upload URL for direct uploads
export async function createMuxUploadUrl(
  fileName: string,
  metadata?: Record<string, any>
) {
  try {
    const upload = await mux.video.uploads.create({
      new_asset_settings: {
        playback_policy: 'public',
        metadata: metadata || {},
      },
      cors_origin: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
    });

    return {
      success: true,
      upload: {
        id: upload.id,
        url: upload.url,
        asset_id: upload.asset_id,
        status: upload.status,
        created_at: upload.created_at,
      },
    };
  } catch (error) {
    console.error('Error creating Mux upload URL:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to create upload URL',
    };
  }
}

// Get upload status
export async function getMuxUploadStatus(uploadId: string) {
  try {
    const upload = await mux.video.uploads.retrieve(uploadId);
    return {
      success: true,
      upload: {
        id: upload.id,
        status: upload.status,
        asset_id: upload.asset_id,
        created_at: upload.created_at,
        error: upload.error,
      },
    };
  } catch (error) {
    console.error('Error retrieving upload status:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to retrieve upload status',
    };
  }
}

// Generate signed playback URL
export function generateSignedPlaybackUrl(playbackId: string, expiresIn: number = 3600) {
  const token = mux.jwt.signPlaybackId(playbackId, {
    keyId: process.env.MUX_SIGNING_KEY_ID!,
    keySecret: process.env.MUX_SIGNING_KEY_SECRET!,
    expiration: Math.floor(Date.now() / 1000) + expiresIn,
  });

  return `https://stream.mux.com/${playbackId}.m3u8?token=${token}`;
}

// Get public playback URL
export function getPublicPlaybackUrl(playbackId: string) {
  return `https://stream.mux.com/${playbackId}.m3u8`;
}

// Video processing status
export const VIDEO_STATUS = {
  WAITING: 'waiting',
  PREPARING: 'preparing',
  READY: 'ready',
  ERROR: 'error',
} as const;

// Upload status
export const UPLOAD_STATUS = {
  WAITING: 'waiting',
  ASSET_CREATED: 'asset_created',
  ERROR: 'error',
} as const;
