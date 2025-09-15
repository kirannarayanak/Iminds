'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Clock, 
  Users, 
  CheckCircle,
  XCircle,
  AlertCircle,
  UserCheck,
  Calendar,
  Save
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
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface Student {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AttendanceRecord {
  studentId: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  notes?: string;
}

interface Batch {
  id: string;
  name: string;
  course: {
    title: string;
  };
  enrollments: {
    student: Student;
  }[];
}

interface AttendanceManagerProps {
  batches: Batch[];
  onAttendanceMarked?: () => void;
}

export default function AttendanceManager({ batches, onAttendanceMarked }: AttendanceManagerProps) {
  const [selectedBatch, setSelectedBatch] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [isMarkingAttendance, setIsMarkingAttendance] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const selectedBatchData = batches.find(batch => batch.id === selectedBatch);

  useEffect(() => {
    if (selectedBatchData) {
      // Initialize attendance records for all students in the batch
      const records: AttendanceRecord[] = selectedBatchData.enrollments.map(enrollment => ({
        studentId: enrollment.student.id,
        status: 'present', // Default to present
        notes: '',
      }));
      setAttendanceRecords(records);
    }
  }, [selectedBatchData]);

  const markAttendance = async () => {
    if (!selectedBatch || !selectedDate || attendanceRecords.length === 0) return;

    setSaving(true);
    try {
      // Find a timetable for the selected batch and date
      // In a real implementation, you'd have proper timetable management
      const timetableId = `timetable-${selectedBatch}-${selectedDate}`;

      const response = await fetch(`/api/v1/teachers/batches/${selectedBatch}/attendance`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          date: selectedDate,
          timetableId: timetableId,
          students: attendanceRecords,
        }),
      });

      if (response.ok) {
        setIsDialogOpen(false);
        onAttendanceMarked?.();
        // Show success message
      } else {
        const error = await response.json();
        console.error('Error marking attendance:', error);
        // Show error message
      }
    } catch (error) {
      console.error('Error marking attendance:', error);
    } finally {
      setSaving(false);
    }
  };

  const updateAttendanceRecord = (studentId: string, status: 'present' | 'absent' | 'late' | 'excused', notes?: string) => {
    setAttendanceRecords(prev => 
      prev.map(record => 
        record.studentId === studentId 
          ? { ...record, status, notes: notes || record.notes }
          : record
      )
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'absent':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'late':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'excused':
        return <AlertCircle className="h-4 w-4 text-blue-500" />;
      default:
        return <UserCheck className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present':
        return 'bg-green-100 text-green-800';
      case 'absent':
        return 'bg-red-100 text-red-800';
      case 'late':
        return 'bg-yellow-100 text-yellow-800';
      case 'excused':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Mark Attendance Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Mark Attendance</DialogTitle>
            <DialogDescription>
              Mark attendance for students in the selected batch
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            {/* Batch and Date Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="batch">Select Batch</Label>
                <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a batch" />
                  </SelectTrigger>
                  <SelectContent>
                    {batches.map((batch) => (
                      <SelectItem key={batch.id} value={batch.id}>
                        {batch.name} - {batch.course.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="date">Attendance Date</Label>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>
            </div>

            {/* Students List */}
            {selectedBatchData && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">
                  Students ({selectedBatchData.enrollments.length})
                </h3>
                
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {selectedBatchData.enrollments.map((enrollment) => {
                    const record = attendanceRecords.find(r => r.studentId === enrollment.student.id);
                    const status = record?.status || 'present';
                    
                    return (
                      <div key={enrollment.student.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center space-x-4">
                          <Avatar>
                            <AvatarImage src={enrollment.student.avatar} />
                            <AvatarFallback>
                              {enrollment.student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{enrollment.student.name}</h4>
                            <p className="text-sm text-muted-foreground">{enrollment.student.email}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                          <RadioGroup
                            value={status}
                            onValueChange={(value) => updateAttendanceRecord(enrollment.student.id, value as any)}
                            className="flex space-x-4"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="present" id={`present-${enrollment.student.id}`} />
                              <Label htmlFor={`present-${enrollment.student.id}`} className="flex items-center space-x-1">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span>Present</span>
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="absent" id={`absent-${enrollment.student.id}`} />
                              <Label htmlFor={`absent-${enrollment.student.id}`} className="flex items-center space-x-1">
                                <XCircle className="h-4 w-4 text-red-500" />
                                <span>Absent</span>
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="late" id={`late-${enrollment.student.id}`} />
                              <Label htmlFor={`late-${enrollment.student.id}`} className="flex items-center space-x-1">
                                <Clock className="h-4 w-4 text-yellow-500" />
                                <span>Late</span>
                              </Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="excused" id={`excused-${enrollment.student.id}`} />
                              <Label htmlFor={`excused-${enrollment.student.id}`} className="flex items-center space-x-1">
                                <AlertCircle className="h-4 w-4 text-blue-500" />
                                <span>Excused</span>
                              </Label>
                            </div>
                          </RadioGroup>
                          
                          <Input
                            placeholder="Notes (optional)"
                            value={record?.notes || ''}
                            onChange={(e) => updateAttendanceRecord(enrollment.student.id, status, e.target.value)}
                            className="w-32"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={markAttendance}
              disabled={!selectedBatch || !selectedDate || saving}
            >
              {saving ? 'Saving...' : 'Save Attendance'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Quick Actions */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Attendance Management</h2>
        <Button onClick={() => setIsDialogOpen(true)}>
          <UserCheck className="h-4 w-4 mr-2" />
          Mark Attendance
        </Button>
      </div>

      {/* Attendance Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present Today</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">+2 from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent Today</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">-1 from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Late Today</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Same as yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
            <Users className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89%</div>
            <p className="text-xs text-muted-foreground">+3% from last week</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Attendance Records */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Attendance Records</CardTitle>
          <CardDescription>
            Latest attendance entries across all batches
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {/* Mock data - in real implementation, fetch from API */}
            {[
              { student: 'John Doe', batch: 'Class 10 A - Mathematics', status: 'present', date: '2024-01-15', time: '09:00' },
              { student: 'Jane Smith', batch: 'Class 10 A - Mathematics', status: 'late', date: '2024-01-15', time: '09:15' },
              { student: 'Mike Johnson', batch: 'Class 9 B - Science', status: 'absent', date: '2024-01-15', time: '10:00' },
              { student: 'Sarah Wilson', batch: 'Class 10 A - Mathematics', status: 'present', date: '2024-01-15', time: '09:00' },
              { student: 'David Brown', batch: 'Class 9 B - Science', status: 'excused', date: '2024-01-15', time: '10:00' },
            ].map((record, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(record.status)}
                  <div>
                    <p className="font-medium">{record.student}</p>
                    <p className="text-sm text-muted-foreground">{record.batch}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge className={getStatusColor(record.status)}>
                    {record.status}
                  </Badge>
                  <div className="text-right">
                    <p className="text-sm font-medium">{record.date}</p>
                    <p className="text-xs text-muted-foreground">{record.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
