'use client';

import { useState } from 'react';
import { FileUpload } from '@/components/upload/file-upload';
import { Button } from '@iminds/ui';
import { CheckCircle, XCircle, ExternalLink } from 'lucide-react';

export default function TestUploadPage() {
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([]);
  const [uploadStatus, setUploadStatus] = useState<string>('');

  const handleUploadSuccess = (file: any) => {
    setUploadedFiles(prev => [...prev, file]);
    setUploadStatus(`✅ File uploaded successfully: ${file.name}`);
  };

  const handleUploadError = (error: string) => {
    setUploadStatus(`❌ Upload failed: ${error}`);
  };

  const clearFiles = () => {
    setUploadedFiles([]);
    setUploadStatus('');
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          Test File Upload
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="rounded-lg border bg-card p-6">
              <h2 className="text-xl font-semibold text-card-foreground mb-4">
                Upload Course Materials
              </h2>
              <FileUpload
                folder="course-materials"
                userId="test-user-123"
                maxSize={10 * 1024 * 1024} // 10MB
                allowedTypes={['pdf', 'doc', 'docx', 'txt', 'jpg', 'jpeg', 'png']}
                onUploadSuccess={handleUploadSuccess}
                onUploadError={handleUploadError}
              />
            </div>

            <div className="rounded-lg border bg-card p-6">
              <h2 className="text-xl font-semibold text-card-foreground mb-4">
                Upload Profile Images
              </h2>
              <FileUpload
                folder="profile-images"
                userId="test-user-123"
                maxSize={5 * 1024 * 1024} // 5MB
                allowedTypes={['jpg', 'jpeg', 'png', 'webp']}
                onUploadSuccess={handleUploadSuccess}
                onUploadError={handleUploadError}
              />
            </div>

            <div className="rounded-lg border bg-card p-6">
              <h2 className="text-xl font-semibold text-card-foreground mb-4">
                Upload Videos
              </h2>
              <FileUpload
                folder="course-videos"
                userId="test-user-123"
                maxSize={100 * 1024 * 1024} // 100MB
                allowedTypes={['mp4', 'avi', 'mov', 'wmv']}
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

            {/* Uploaded Files */}
            {uploadedFiles.length > 0 && (
              <div className="rounded-lg border bg-card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-card-foreground">
                    Uploaded Files ({uploadedFiles.length})
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearFiles}
                  >
                    Clear All
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {uploadedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="text-sm font-medium">{file.name}</p>
                          <p className="text-xs text-gray-500">
                            {(file.size / 1024).toFixed(1)} KB
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => window.open(file.url, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Setup Instructions */}
            <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-6">
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                ⚠️ Setup Required
              </h3>
              <p className="text-sm text-yellow-700 mb-4">
                To test file uploads, you need to configure AWS S3:
              </p>
              <div className="bg-gray-100 p-4 rounded text-sm font-mono space-y-1">
                <p>1. Create AWS S3 bucket</p>
                <p>2. Create IAM user with S3 permissions</p>
                <p>3. Add environment variables:</p>
                <p className="ml-4">AWS_ACCESS_KEY_ID=your_key</p>
                <p className="ml-4">AWS_SECRET_ACCESS_KEY=your_secret</p>
                <p className="ml-4">AWS_S3_BUCKET_NAME=your_bucket</p>
                <p className="ml-4">AWS_REGION=us-east-1</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}




