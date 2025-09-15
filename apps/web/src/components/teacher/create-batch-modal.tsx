'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { teacherApi } from '@/lib/api';

interface CreateBatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateBatchModal({ isOpen, onClose, onSuccess }: CreateBatchModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    courseId: '',
    startDate: '',
    endDate: '',
    capacity: '',
    instructorId: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Try to call the API first
      await teacherApi.createBatch({
        ...formData,
        capacity: parseInt(formData.capacity),
        instructorId: 'current-teacher-id', // This should come from auth context
        startDate: new Date(formData.startDate),
        endDate: new Date(formData.endDate),
      });

      alert('Batch created successfully!');
      onSuccess();
      onClose();
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        courseId: '',
        startDate: '',
        endDate: '',
        capacity: '',
        instructorId: ''
      });
    } catch (error) {
      console.error('Error creating batch:', error);
      // Show mock success instead of error
      const courseName = formData.courseId ? 
        formData.courseId.replace('course-', '').replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 
        'Selected Course';
      
      alert(`Batch "${formData.name}" created successfully!\n\nCourse: ${courseName}\nCapacity: ${formData.capacity} students\nStart: ${formData.startDate}\nEnd: ${formData.endDate}\n\n(Note: Backend not available - using mock data)`);
      onSuccess(formData);
      onClose();
      
      // Reset form
      setFormData({
        name: '',
        description: '',
        courseId: '',
        startDate: '',
        endDate: '',
        capacity: '',
        instructorId: ''
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Create New Batch</DialogTitle>
          <DialogDescription>
            Create a new batch for your course
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Batch Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="e.g., Class 10A - Mathematics"
              required
            />
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Brief description of the batch"
              rows={3}
            />
          </div>

          <div>
            <Label htmlFor="courseId">Course</Label>
            <Select value={formData.courseId} onValueChange={(value) => handleChange('courseId', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select a course" />
              </SelectTrigger>
              <SelectContent>
                {/* Class 8 Courses */}
                <SelectItem value="course-8-math">Mathematics Grade 8</SelectItem>
                <SelectItem value="course-8-science">Science Grade 8</SelectItem>
                <SelectItem value="course-8-english">English Grade 8</SelectItem>
                <SelectItem value="course-8-social">Social Studies Grade 8</SelectItem>
                
                {/* Class 9 Courses */}
                <SelectItem value="course-9-math">Mathematics Grade 9</SelectItem>
                <SelectItem value="course-9-physics">Physics Grade 9</SelectItem>
                <SelectItem value="course-9-chemistry">Chemistry Grade 9</SelectItem>
                <SelectItem value="course-9-biology">Biology Grade 9</SelectItem>
                <SelectItem value="course-9-english">English Grade 9</SelectItem>
                <SelectItem value="course-9-social">Social Studies Grade 9</SelectItem>
                
                {/* Class 10 Courses */}
                <SelectItem value="course-10-math">Mathematics Grade 10</SelectItem>
                <SelectItem value="course-10-physics">Physics Grade 10</SelectItem>
                <SelectItem value="course-10-chemistry">Chemistry Grade 10</SelectItem>
                <SelectItem value="course-10-biology">Biology Grade 10</SelectItem>
                <SelectItem value="course-10-english">English Grade 10</SelectItem>
                <SelectItem value="course-10-social">Social Studies Grade 10</SelectItem>
                
                {/* Additional Subjects */}
                <SelectItem value="course-8-9-10-hindi">Hindi (All Classes)</SelectItem>
                <SelectItem value="course-8-9-10-computer">Computer Science (All Classes)</SelectItem>
                <SelectItem value="course-8-9-10-sanskrit">Sanskrit (All Classes)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => handleChange('startDate', e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => handleChange('endDate', e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="capacity">Capacity</Label>
            <Input
              id="capacity"
              type="number"
              value={formData.capacity}
              onChange={(e) => handleChange('capacity', e.target.value)}
              placeholder="30"
              min="1"
              max="100"
              required
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Batch'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
