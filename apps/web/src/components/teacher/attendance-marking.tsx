'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Clock, Users, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  email: string;
  rollNumber?: string;
}

interface AttendanceRecord {
  studentId: string;
  status: 'present' | 'absent' | 'late';
  notes?: string;
}

interface AttendanceMarkingProps {
  batchId?: string;
  onSave: (attendance: AttendanceRecord[]) => void;
  onCancel: () => void;
}

export function AttendanceMarking({ batchId, onSave, onCancel }: AttendanceMarkingProps) {
  const [selectedBatch, setSelectedBatch] = useState(batchId || '');
  const [students, setStudents] = useState<Student[]>([]);
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, AttendanceRecord>>({});
  const [classDate, setClassDate] = useState(new Date().toISOString().split('T')[0]);
  const [classTime, setClassTime] = useState(new Date().toTimeString().slice(0, 5));
  const [isLoading, setIsLoading] = useState(false);

  const mockBatches = [
    { id: '1', name: 'Class 10A - Mathematics', students: 28 },
    { id: '2', name: 'Class 9B - Science', students: 22 },
    { id: '3', name: 'Class 8C - English', students: 15 },
  ];

  const mockStudents: Record<string, Student[]> = {
    '1': [
      { id: 's1', name: 'Rahul Sharma', email: 'rahul@example.com', rollNumber: '10A001' },
      { id: 's2', name: 'Priya Patel', email: 'priya@example.com', rollNumber: '10A002' },
      { id: 's3', name: 'Amit Kumar', email: 'amit@example.com', rollNumber: '10A003' },
      { id: 's4', name: 'Sneha Singh', email: 'sneha@example.com', rollNumber: '10A004' },
      { id: 's5', name: 'Vikram Gupta', email: 'vikram@example.com', rollNumber: '10A005' },
    ],
    '2': [
      { id: 's6', name: 'Anjali Mehta', email: 'anjali@example.com', rollNumber: '9B001' },
      { id: 's7', name: 'Rohit Verma', email: 'rohit@example.com', rollNumber: '9B002' },
      { id: 's8', name: 'Kavya Reddy', email: 'kavya@example.com', rollNumber: '9B003' },
    ],
    '3': [
      { id: 's9', name: 'Arjun Singh', email: 'arjun@example.com', rollNumber: '8C001' },
      { id: 's10', name: 'Meera Joshi', email: 'meera@example.com', rollNumber: '8C002' },
    ],
  };

  useEffect(() => {
    if (selectedBatch) {
      setStudents(mockStudents[selectedBatch] || []);
      // Initialize attendance records
      const initialRecords: Record<string, AttendanceRecord> = {};
      mockStudents[selectedBatch]?.forEach(student => {
        initialRecords[student.id] = {
          studentId: student.id,
          status: 'present', // Default to present
          notes: '',
        };
      });
      setAttendanceRecords(initialRecords);
    }
  }, [selectedBatch]);

  const handleStatusChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendanceRecords(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        status,
      },
    }));
  };

  const handleNotesChange = (studentId: string, notes: string) => {
    setAttendanceRecords(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        notes,
      },
    }));
  };

  const handleSelectAll = (status: 'present' | 'absent' | 'late') => {
    const updatedRecords = { ...attendanceRecords };
    students.forEach(student => {
      updatedRecords[student.id] = {
        ...updatedRecords[student.id],
        status,
      };
    });
    setAttendanceRecords(updatedRecords);
  };

  const handleSave = () => {
    const records = Object.values(attendanceRecords);
    onSave(records);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'absent':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'late':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'present':
        return 'default';
      case 'absent':
        return 'destructive';
      case 'late':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const presentCount = Object.values(attendanceRecords).filter(r => r.status === 'present').length;
  const absentCount = Object.values(attendanceRecords).filter(r => r.status === 'absent').length;
  const lateCount = Object.values(attendanceRecords).filter(r => r.status === 'late').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Mark Attendance
          </CardTitle>
          <CardDescription>
            Record attendance for your class
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium">Select Batch</label>
              <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a batch" />
                </SelectTrigger>
                <SelectContent>
                  {mockBatches.map((batch) => (
                    <SelectItem key={batch.id} value={batch.id}>
                      {batch.name} ({batch.students} students)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium">Class Date</label>
              <input
                type="date"
                value={classDate}
                onChange={(e) => setClassDate(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Class Time</label>
              <input
                type="time"
                value={classTime}
                onChange={(e) => setClassTime(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {selectedBatch && students.length > 0 && (
        <>
          {/* Quick Actions */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-2 mb-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSelectAll('present')}
                >
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Mark All Present
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSelectAll('absent')}
                >
                  <XCircle className="h-4 w-4 mr-1" />
                  Mark All Absent
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleSelectAll('late')}
                >
                  <AlertCircle className="h-4 w-4 mr-1" />
                  Mark All Late
                </Button>
              </div>

              {/* Summary */}
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Present: {presentCount}</span>
                </div>
                <div className="flex items-center gap-1">
                  <XCircle className="h-4 w-4 text-red-500" />
                  <span>Absent: {absentCount}</span>
                </div>
                <div className="flex items-center gap-1">
                  <AlertCircle className="h-4 w-4 text-yellow-500" />
                  <span>Late: {lateCount}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Student List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Students ({students.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {students.map((student) => (
                  <div key={student.id} className="flex items-center gap-4 p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{student.name}</h4>
                        {student.rollNumber && (
                          <Badge variant="outline" className="text-xs">
                            {student.rollNumber}
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{student.email}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Select
                        value={attendanceRecords[student.id]?.status || 'present'}
                        onValueChange={(value: 'present' | 'absent' | 'late') => 
                          handleStatusChange(student.id, value)
                        }
                      >
                        <SelectTrigger className="w-24">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="present">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Present
                            </div>
                          </SelectItem>
                          <SelectItem value="absent">
                            <div className="flex items-center gap-2">
                              <XCircle className="h-4 w-4 text-red-500" />
                              Absent
                            </div>
                          </SelectItem>
                          <SelectItem value="late">
                            <div className="flex items-center gap-2">
                              <AlertCircle className="h-4 w-4 text-yellow-500" />
                              Late
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="w-48">
                      <Textarea
                        placeholder="Notes (optional)"
                        value={attendanceRecords[student.id]?.notes || ''}
                        onChange={(e) => handleNotesChange(student.id, e.target.value)}
                        className="min-h-[40px]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              <Clock className="h-4 w-4 mr-2" />
              Save Attendance
            </Button>
          </div>
        </>
      )}

      {selectedBatch && students.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">
              No students found in the selected batch
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
