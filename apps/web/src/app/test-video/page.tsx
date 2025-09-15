'use client';

import { useState } from 'react';
import { VideoUpload } from '@/components/video/video-upload';
import { VideoPlayer } from '@/components/video/video-player';
import { Button } from '@iminds/ui';
import { CheckCircle, XCircle, ExternalLink, Trash2 } from 'lucide-react';

export default function TestVideoPage() {
  const [uploadedVideos, setUploadedVideos] = useState<any[]>([]);
  const [uploadStatus, setUploadStatus] = useState<string>('');
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const handleUploadSuccess = (asset: any) => {
    setUploadedVideos(prev => [...prev, asset]);
    setUploadStatus(`✅ Video uploaded successfully: ${asset.id}`);
  };

  const handleUploadError = (error: string) => {
    setUploadStatus(`❌ Upload failed: ${error}`);
  };

  const clearVideos = () => {
    setUploadedVideos([]);
    setUploadStatus('');
    setSelectedVideo(null);
  };

  const deleteVideo = async (assetId: string) => {
    try {
      const response = await fetch(`/api/video/asset/${assetId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setUploadedVideos(prev => prev.filter(video => video.id !== assetId));
        if (selectedVideo?.id === assetId) {
          setSelectedVideo(null);
        }
        setUploadStatus(`✅ Video deleted successfully`);
      } else {
        setUploadStatus(`❌ Failed to delete video`);
      }
    } catch (error) {
      setUploadStatus(`❌ Error deleting video`);
    }
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          Test Video Upload & Streaming
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="rounded-lg border bg-card p-6">
              <h2 className="text-xl font-semibold text-card-foreground mb-4">
                Upload Course Video
              </h2>
              <VideoUpload
                onUploadSuccess={handleUploadSuccess}
                onUploadError={handleUploadError}
              />
            </div>

            <div className="rounded-lg border bg-card p-6">
              <h2 className="text-xl font-semibold text-card-foreground mb-4">
                Upload Assignment Video
              </h2>
              <VideoUpload
                onUploadSuccess={handleUploadSuccess}
                onUploadError={handleUploadError}
              />
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {/* Upload Status */}
            {uploadStatus && (
              <div className="rounded-lg border bg-card p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-2">
                  Upload Status
                </h3>
                <p className="text-sm">{uploadStatus}</p>
              </div>
            )}

            {/* Uploaded Videos */}
            {uploadedVideos.length > 0 && (
              <div className="rounded-lg border bg-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-card-foreground">
                    Uploaded Videos ({uploadedVideos.length})
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearVideos}
                  >
                    Clear All
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {uploadedVideos.map((video) => (
                    <div
                      key={video.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="text-sm font-medium">Video {video.id.slice(0, 8)}</p>
                          <p className="text-xs text-gray-500">
                            Status: {video.status} • Duration: {video.duration ? `${Math.round(video.duration)}s` : 'Processing...'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedVideo(video)}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteVideo(video.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Video Player */}
            {selectedVideo && (
              <div className="rounded-lg border bg-card p-6">
                <h3 className="text-lg font-semibold text-card-foreground mb-4">
                  Video Player
                </h3>
                <VideoPlayer
                  playbackId={selectedVideo.playback_id}
                  title={`Video ${selectedVideo.id.slice(0, 8)}`}
                  className="w-full h-64"
                />
              </div>
            )}

            {/* Setup Instructions */}
            <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-6">
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                ⚠️ Setup Required
              </h3>
              <p className="text-sm text-yellow-700 mb-4">
                To test video uploads, you need to configure Mux:
              </p>
              <div className="bg-gray-100 p-4 rounded text-sm font-mono space-y-1">
                <p>1. Create Mux account at https://mux.com</p>
                <p>2. Get API keys from Dashboard</p>
                <p>3. Add environment variables:</p>
                <p className="ml-4">MUX_TOKEN_ID=your_token_id</p>
                <p className="ml-4">MUX_TOKEN_SECRET=your_token_secret</p>
                <p className="ml-4">MUX_SIGNING_KEY_ID=your_signing_key_id</p>
                <p className="ml-4">MUX_SIGNING_KEY_SECRET=your_signing_key_secret</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}




