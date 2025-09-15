'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Search, 
  UserPlus, 
  Users, 
  Mail, 
  Phone,
  CheckCircle,
  XCircle
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: string;
  avatar?: string;
  createdAt: string;
}

interface Batch {
  id: string;
  name: string;
  course: {
    title: string;
  };
  capacity: number;
  enrolledCount: number;
}

interface StudentSearchProps {
  batches: Batch[];
  onStudentAdded?: (studentId: string, batchId: string) => void;
}

export default function StudentSearch({ batches, onStudentAdded }: StudentSearchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [selectedBatch, setSelectedBatch] = useState<string>('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [addingStudent, setAddingStudent] = useState(false);

  const searchStudents = async () => {
    if (!searchQuery.trim()) {
      setStudents([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/v1/teachers/students/search?query=${encodeURIComponent(searchQuery)}&role=student`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        setStudents(data);
      }
    } catch (error) {
      console.error('Error searching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const addStudentToBatch = async () => {
    if (!selectedStudent || !selectedBatch) return;

    setAddingStudent(true);
    try {
      const response = await fetch(`/api/v1/teachers/batches/${selectedBatch}/students`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          studentId: selectedStudent.id,
        }),
      });

      if (response.ok) {
        setIsAddDialogOpen(false);
        setSelectedStudent(null);
        setSelectedBatch('');
        onStudentAdded?.(selectedStudent.id, selectedBatch);
        // Show success message
      } else {
        const error = await response.json();
        console.error('Error adding student:', error);
        // Show error message
      }
    } catch (error) {
      console.error('Error adding student:', error);
    } finally {
      setAddingStudent(false);
    }
  };

  const openAddDialog = (student: Student) => {
    setSelectedStudent(student);
    setIsAddDialogOpen(true);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchStudents();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Search className="h-5 w-5 mr-2" />
            Search Students
          </CardTitle>
          <CardDescription>
            Find students to add to your batches
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-3">
            <Input
              placeholder="Search by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button onClick={searchStudents} disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {students.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Search Results ({students.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {students.map((student) => (
                <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-4">
                    <Avatar>
                      <AvatarImage src={student.avatar} />
                      <AvatarFallback>
                        {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-medium">{student.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Mail className="h-4 w-4 mr-1" />
                          {student.email}
                        </div>
                        <div className="flex items-center">
                          <Phone className="h-4 w-4 mr-1" />
                          {student.phone}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant={student.status === 'active' ? 'default' : 'secondary'}>
                      {student.status}
                    </Badge>
                    <Button
                      size="sm"
                      onClick={() => openAddDialog(student)}
                      disabled={student.status !== 'active'}
                    >
                      <UserPlus className="h-4 w-4 mr-1" />
                      Add to Batch
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add Student Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Student to Batch</DialogTitle>
            <DialogDescription>
              Select a batch to add {selectedStudent?.name} to.
            </DialogDescription>
          </DialogHeader>
          
          {selectedStudent && (
            <div className="py-4">
              <div className="flex items-center space-x-3 p-3 border rounded-lg">
                <Avatar>
                  <AvatarImage src={selectedStudent.avatar} />
                  <AvatarFallback>
                    {selectedStudent.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">{selectedStudent.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedStudent.email}</p>
                </div>
              </div>
              
              <div className="mt-4">
                <Label htmlFor="batch">Select Batch</Label>
                <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                  <SelectTrigger className="w-full mt-2">
                    <SelectValue placeholder="Choose a batch" />
                  </SelectTrigger>
                  <SelectContent>
                    {batches.map((batch) => (
                      <SelectItem 
                        key={batch.id} 
                        value={batch.id}
                        disabled={batch.enrolledCount >= batch.capacity}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span>{batch.name}</span>
                          <span className="text-sm text-muted-foreground ml-2">
                            ({batch.enrolledCount}/{batch.capacity})
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsAddDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={addStudentToBatch}
              disabled={!selectedBatch || addingStudent}
            >
              {addingStudent ? 'Adding...' : 'Add Student'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
