'use client';

import { useState, useRef } from 'react';
import { Button } from '@iminds/ui';
import { Upload, Video, Play, Pause, RotateCcw } from 'lucide-react';

interface VideoUploadProps {
  onUploadSuccess?: (asset: any) => void;
  onUploadError?: (error: string) => void;
  className?: string;
  children?: React.ReactNode;
}

export function VideoUpload({
  onUploadSuccess,
  onUploadError,
  className,
  children,
}: VideoUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadUrl, setUploadUrl] = useState<string>('');
  const [asset, setAsset] = useState<any>(null);
  const [uploadStatus, setUploadStatus] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm'];
      const extension = file.name.split('.').pop()?.toLowerCase();
      
      if (extension && !allowedTypes.includes(extension)) {
        onUploadError?.(`Invalid file type. Allowed types: ${allowedTypes.join(', ')}`);
        return;
      }

      // Validate file size (100MB max)
      const maxSize = 100 * 1024 * 1024;
      if (file.size > maxSize) {
        onUploadError?.(`File too large. Maximum size: ${maxSize / (1024 * 1024)}MB`);
        return;
      }

      setSelectedFile(file);
      setUploadStatus('');
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    setUploadProgress(0);

    try {
      // Step 1: Create upload URL
      const uploadResponse = await fetch('/api/video/create-upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fileName: selectedFile.name,
          metadata: {
            title: selectedFile.name,
            description: 'Video uploaded via Iminds platform',
          },
        }),
      });

      const uploadResult = await uploadResponse.json();

      if (!uploadResult.success) {
        throw new Error(uploadResult.error || 'Failed to create upload URL');
      }

      setUploadUrl(uploadResult.upload.url);
      setUploadStatus('Uploading to Mux...');

      // Step 2: Upload file to Mux
      const formData = new FormData();
      formData.append('file', selectedFile);

      const uploadToMux = await fetch(uploadResult.upload.url, {
        method: 'PUT',
        body: selectedFile,
        headers: {
          'Content-Type': selectedFile.type,
        },
      });

      if (!uploadToMux.ok) {
        throw new Error('Failed to upload to Mux');
      }

      setUploadStatus('Processing video...');

      // Step 3: Poll for asset creation
      const pollForAsset = async () => {
        const maxAttempts = 30; // 5 minutes max
        let attempts = 0;

        while (attempts < maxAttempts) {
          const statusResponse = await fetch(`/api/video/upload/${uploadResult.upload.id}`);
          const statusResult = await statusResponse.json();

          if (statusResult.success && statusResult.upload.asset_id) {
            // Get asset details
            const assetResponse = await fetch(`/api/video/asset/${statusResult.upload.asset_id}`);
            const assetResult = await assetResponse.json();

            if (assetResult.success) {
              setAsset(assetResult.asset);
              onUploadSuccess?.(assetResult.asset);
              setUploadStatus('✅ Video uploaded and processed successfully!');
              break;
            }
          }

          attempts++;
          await new Promise(resolve => setTimeout(resolve, 10000)); // Wait 10 seconds
        }

        if (attempts >= maxAttempts) {
          throw new Error('Video processing timed out');
        }
      };

      await pollForAsset();
    } catch (error) {
      onUploadError?.(error instanceof Error ? error.message : 'Upload failed');
      setUploadStatus('❌ Upload failed');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadUrl('');
    setAsset(null);
    setUploadStatus('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* File Input */}
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileSelect}
          className="hidden"
          accept="video/*"
        />
        
        {!selectedFile ? (
          <div className="space-y-2">
            <Video className="w-8 h-8 mx-auto text-gray-400" />
            <div>
              <Button
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="mb-2"
              >
                Choose Video
              </Button>
              <p className="text-sm text-gray-500">
                or drag and drop
              </p>
            </div>
            <p className="text-xs text-gray-400">
              Max size: 100MB • Allowed: MP4, AVI, MOV, WMV, FLV, WebM
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-center space-x-2">
              <Video className="w-4 h-4" />
              <span className="text-sm font-medium">{selectedFile.name}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRemoveFile}
                className="p-1 h-auto"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500">
              {formatFileSize(selectedFile.size)}
            </p>
            <Button
              onClick={handleUpload}
              disabled={uploading}
              className="w-full"
            >
              {uploading ? `Uploading... ${uploadProgress}%` : 'Upload Video'}
            </Button>
          </div>
        )}
      </div>

      {/* Upload Progress */}
      {uploading && (
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${uploadProgress}%` }}
          />
        </div>
      )}

      {/* Upload Status */}
      {uploadStatus && (
        <div className="text-sm text-center p-2 rounded bg-gray-100">
          {uploadStatus}
        </div>
      )}

      {/* Asset Preview */}
      {asset && (
        <div className="rounded-lg border bg-card p-4">
          <h4 className="font-semibold mb-2">Video Ready!</h4>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">
              Duration: {asset.duration ? `${Math.round(asset.duration)}s` : 'Processing...'}
            </p>
            <p className="text-sm text-gray-600">
              Status: {asset.status}
            </p>
            {asset.playback_id && (
              <p className="text-sm text-gray-600">
                Playback ID: {asset.playback_id}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
