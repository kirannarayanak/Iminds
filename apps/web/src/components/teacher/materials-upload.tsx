'use client';

import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, 
  FileText, 
  Video, 
  Image, 
  File, 
  X, 
  CheckCircle,
  AlertCircle,
  Download
} from 'lucide-react';

interface Material {
  id: string;
  title: string;
  description: string;
  type: 'pdf' | 'video' | 'image' | 'document' | 'other';
  file: File;
  size: number;
  uploadedAt: Date;
  status: 'uploading' | 'completed' | 'error';
  progress?: number;
  url?: string;
}

interface MaterialsUploadProps {
  onUpload: (materials: Material[]) => void;
  onCancel: () => void;
}

export function MaterialsUpload({ onUpload, onCancel }: MaterialsUploadProps) {
  const [materials, setMaterials] = useState<Material[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mockBatches = [
    { id: '1', name: 'Class 10A - Mathematics' },
    { id: '2', name: 'Class 9B - Science' },
    { id: '3', name: 'Class 8C - English' },
  ];

  const mockSections = [
    { id: '1', name: 'Algebra', batchId: '1' },
    { id: '2', name: 'Geometry', batchId: '1' },
    { id: '3', name: 'Physics', batchId: '2' },
    { id: '4', name: 'Chemistry', batchId: '2' },
    { id: '5', name: 'Grammar', batchId: '3' },
    { id: '6', name: 'Literature', batchId: '3' },
  ];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="h-5 w-5 text-red-500" />;
      case 'video':
        return <Video className="h-5 w-5 text-blue-500" />;
      case 'image':
        return <Image className="h-5 w-5 text-green-500" />;
      default:
        return <File className="h-5 w-5 text-gray-500" />;
    }
  };

  const getFileType = (file: File): Material['type'] => {
    const type = file.type;
    if (type.includes('pdf')) return 'pdf';
    if (type.includes('video')) return 'video';
    if (type.includes('image')) return 'image';
    if (type.includes('document') || type.includes('text')) return 'document';
    return 'other';
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    const newMaterials: Material[] = files.map((file, index) => ({
      id: `temp-${Date.now()}-${index}`,
      title: file.name.replace(/\.[^/.]+$/, ''), // Remove extension
      description: '',
      type: getFileType(file),
      file,
      size: file.size,
      uploadedAt: new Date(),
      status: 'uploading',
      progress: 0,
    }));

    setMaterials(prev => [...prev, ...newMaterials]);
    
    // Simulate upload progress
    newMaterials.forEach((material, index) => {
      simulateUpload(material.id);
    });
  };

  const simulateUpload = (materialId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setMaterials(prev => prev.map(m => 
          m.id === materialId 
            ? { ...m, status: 'completed', progress: 100, url: URL.createObjectURL(m.file) }
            : m
        ));
      } else {
        setMaterials(prev => prev.map(m => 
          m.id === materialId 
            ? { ...m, progress }
            : m
        ));
      }
    }, 200);
  };

  const handleRemoveMaterial = (materialId: string) => {
    setMaterials(prev => prev.filter(m => m.id !== materialId));
  };

  const handleTitleChange = (materialId: string, title: string) => {
    setMaterials(prev => prev.map(m => 
      m.id === materialId ? { ...m, title } : m
    ));
  };

  const handleDescriptionChange = (materialId: string, description: string) => {
    setMaterials(prev => prev.map(m => 
      m.id === materialId ? { ...m, description } : m
    ));
  };

  const handleUpload = () => {
    setIsUploading(true);
    // Simulate upload completion
    setTimeout(() => {
      onUpload(materials);
      setIsUploading(false);
    }, 1000);
  };

  const completedMaterials = materials.filter(m => m.status === 'completed');
  const uploadingMaterials = materials.filter(m => m.status === 'uploading');

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Course Materials
          </CardTitle>
          <CardDescription>
            Upload files to share with your students
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Batch and Section Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Select Batch</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a batch" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockBatches.map((batch) => (
                      <SelectItem key={batch.id} value={batch.id}>
                        {batch.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium">Select Section (Optional)</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a section" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockSections.map((section) => (
                      <SelectItem key={section.id} value={section.id}>
                        {section.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* File Upload */}
            <div
              className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-lg font-medium mb-2">Click to upload files</p>
              <p className="text-sm text-gray-500 mb-4">
                PDF, DOC, DOCX, MP4, AVI, JPG, PNG, PPT, PPTX
              </p>
              <Button variant="outline">
                Choose Files
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.doc,.docx,.mp4,.avi,.mov,.jpg,.jpeg,.png,.ppt,.pptx"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Materials */}
      {materials.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Uploaded Materials ({materials.length})</CardTitle>
            <CardDescription>
              Review and edit your uploaded materials
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {materials.map((material) => (
                <div key={material.id} className="border rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      {getFileIcon(material.type)}
                    </div>
                    
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Input
                            value={material.title}
                            onChange={(e) => handleTitleChange(material.id, e.target.value)}
                            className="font-medium"
                          />
                          <Badge variant="outline">
                            {material.type.toUpperCase()}
                          </Badge>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveMaterial(material.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      <Textarea
                        placeholder="Add a description..."
                        value={material.description}
                        onChange={(e) => handleDescriptionChange(material.id, e.target.value)}
                        className="min-h-[60px]"
                      />

                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{formatFileSize(material.size)}</span>
                        <span>{material.uploadedAt.toLocaleTimeString()}</span>
                      </div>

                      {/* Upload Progress */}
                      {material.status === 'uploading' && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                            <span className="text-sm">Uploading...</span>
                          </div>
                          <Progress value={material.progress} className="h-2" />
                        </div>
                      )}

                      {/* Upload Status */}
                      {material.status === 'completed' && (
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-sm">Upload completed</span>
                        </div>
                      )}

                      {material.status === 'error' && (
                        <div className="flex items-center gap-2 text-red-600">
                          <AlertCircle className="h-4 w-4" />
                          <span className="text-sm">Upload failed</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button 
          onClick={handleUpload}
          disabled={isUploading || completedMaterials.length === 0}
        >
          {isUploading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Uploading...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4 mr-2" />
              Upload Materials ({completedMaterials.length})
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
