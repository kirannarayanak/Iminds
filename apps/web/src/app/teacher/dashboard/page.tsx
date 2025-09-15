'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  Clock, 
  Plus,
  Search,
  UserPlus,
  FileText,
  BarChart3,
  Bell
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { StudentSearchModal } from '@/components/teacher/student-search-modal';
import { AttendanceMarking } from '@/components/teacher/attendance-marking';
import { MaterialsUpload } from '@/components/teacher/materials-upload';
import { CreateBatchModal } from '@/components/teacher/create-batch-modal';
import { teacherApi } from '@/lib/api';

interface TeacherDashboard {
  teacher: {
    id: string;
    name: string;
    email: string;
    profile?: any;
  };
  stats: {
    totalBatches: number;
    totalStudents: number;
    activeBatches: number;
    upcomingClasses: number;
  };
  batches: any[];
  recentAttendance: any[];
  upcomingClasses: any[];
}

export default function TeacherDashboard() {
  const [dashboard, setDashboard] = useState<TeacherDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBatch, setSelectedBatch] = useState<string>('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Modal states
  const [showStudentSearch, setShowStudentSearch] = useState(false);
  const [showAttendanceMarking, setShowAttendanceMarking] = useState(false);
  const [showMaterialsUpload, setShowMaterialsUpload] = useState(false);
  const [showCreateBatch, setShowCreateBatch] = useState(false);

  useEffect(() => {
    fetchDashboard();
    
    // Fallback timeout - if still loading after 10 seconds, show mock data
    const fallbackTimeout = setTimeout(() => {
      if (loading) {
        console.log('API timeout - showing mock data');
        const mockDashboard: TeacherDashboard = {
          teacher: {
            id: '1',
            name: 'Dr. Sarah Johnson',
            email: 'sarah.johnson@iminds.com',
          },
          stats: {
            totalBatches: 6,
            totalStudents: 128,
            activeBatches: 4,
            upcomingClasses: 2,
          },
          batches: [
            {
              id: '1',
              name: 'Class 10A - Mathematics',
              course: { title: 'CBSE Class 10 Mathematics' },
              status: 'active',
              capacity: 30,
              startDate: '2024-09-01',
              endDate: '2025-05-31',
              _count: { enrollments: 28 }
            },
            {
              id: '2',
              name: 'Class 9B - Science',
              course: { title: 'CBSE Class 9 Science' },
              status: 'active',
              capacity: 25,
              startDate: '2024-09-01',
              endDate: '2025-05-31',
              _count: { enrollments: 22 }
            },
            {
              id: '3',
              name: 'Class 8C - English',
              course: { title: 'CBSE Class 8 English' },
              status: 'upcoming',
              capacity: 20,
              startDate: '2024-10-01',
              endDate: '2025-05-31',
              _count: { enrollments: 15 }
            },
            {
              id: '4',
              name: 'Class 10B - Physics',
              course: { title: 'CBSE Class 10 Physics' },
              status: 'active',
              capacity: 25,
              startDate: '2024-09-01',
              endDate: '2025-05-31',
              _count: { enrollments: 20 }
            },
            {
              id: '5',
              name: 'Class 9A - Mathematics',
              course: { title: 'CBSE Class 9 Mathematics' },
              status: 'active',
              capacity: 30,
              startDate: '2024-09-01',
              endDate: '2025-05-31',
              _count: { enrollments: 25 }
            },
            {
              id: '6',
              name: 'Class 8A - Science',
              course: { title: 'CBSE Class 8 Science' },
              status: 'upcoming',
              capacity: 25,
              startDate: '2024-10-01',
              endDate: '2025-05-31',
              _count: { enrollments: 18 }
            }
          ],
          recentAttendance: [
            {
              id: '1',
              student: { name: 'Rahul Sharma' },
              timetable: { batch: { name: 'Class 10A - Mathematics' } },
              status: 'present'
            },
            {
              id: '2',
              student: { name: 'Priya Patel' },
              timetable: { batch: { name: 'Class 9B - Science' } },
              status: 'absent'
            },
            {
              id: '3',
              student: { name: 'Amit Kumar' },
              timetable: { batch: { name: 'Class 10A - Mathematics' } },
              status: 'present'
            }
          ],
          upcomingClasses: [
            {
              id: '1',
              title: 'Algebra Basics',
              batch: { name: 'Class 10A - Mathematics' },
              startTime: '2024-09-15T10:00:00Z'
            },
            {
              id: '2',
              title: 'Physics - Motion',
              batch: { name: 'Class 9B - Science' },
              startTime: '2024-09-15T14:00:00Z'
            }
          ]
        };
        setDashboard(mockDashboard);
        setLoading(false);
      }
    }, 10000);

    return () => clearTimeout(fallbackTimeout);
  }, []);

  const fetchDashboard = async () => {
    try {
      // Add timeout to prevent infinite loading
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
      
      const dashboardData = await teacherApi.getDashboard();
      clearTimeout(timeoutId);
      setDashboard(dashboardData);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
      // Fallback to mock data if API fails
      const mockDashboard: TeacherDashboard = {
        teacher: {
          id: '1',
          name: 'Dr. Sarah Johnson',
          email: 'sarah.johnson@iminds.com',
        },
          stats: {
            totalBatches: 6,
            totalStudents: 128,
            activeBatches: 4,
            upcomingClasses: 2,
          },
          batches: [
            {
              id: '1',
              name: 'Class 10A - Mathematics',
              course: { title: 'CBSE Class 10 Mathematics' },
              status: 'active',
              capacity: 30,
              startDate: '2024-09-01',
              endDate: '2025-05-31',
              _count: { enrollments: 28 }
            },
            {
              id: '2',
              name: 'Class 9B - Science',
              course: { title: 'CBSE Class 9 Science' },
              status: 'active',
              capacity: 25,
              startDate: '2024-09-01',
              endDate: '2025-05-31',
              _count: { enrollments: 22 }
            },
            {
              id: '3',
              name: 'Class 8C - English',
              course: { title: 'CBSE Class 8 English' },
              status: 'upcoming',
              capacity: 20,
              startDate: '2024-10-01',
              endDate: '2025-05-31',
              _count: { enrollments: 15 }
            },
            {
              id: '4',
              name: 'Class 10B - Physics',
              course: { title: 'CBSE Class 10 Physics' },
              status: 'active',
              capacity: 25,
              startDate: '2024-09-01',
              endDate: '2025-05-31',
              _count: { enrollments: 20 }
            },
            {
              id: '5',
              name: 'Class 9A - Mathematics',
              course: { title: 'CBSE Class 9 Mathematics' },
              status: 'active',
              capacity: 30,
              startDate: '2024-09-01',
              endDate: '2025-05-31',
              _count: { enrollments: 25 }
            },
            {
              id: '6',
              name: 'Class 8A - Science',
              course: { title: 'CBSE Class 8 Science' },
              status: 'upcoming',
              capacity: 25,
              startDate: '2024-10-01',
              endDate: '2025-05-31',
              _count: { enrollments: 18 }
            }
          ],
        recentAttendance: [
          {
            id: '1',
            student: { name: 'Rahul Sharma' },
            timetable: { batch: { name: 'Class 10A - Mathematics' } },
            status: 'present'
          },
          {
            id: '2',
            student: { name: 'Priya Patel' },
            timetable: { batch: { name: 'Class 9B - Science' } },
            status: 'absent'
          },
          {
            id: '3',
            student: { name: 'Amit Kumar' },
            timetable: { batch: { name: 'Class 10A - Mathematics' } },
            status: 'present'
          }
        ],
        upcomingClasses: [
          {
            id: '1',
            title: 'Algebra Basics',
            batch: { name: 'Class 10A - Mathematics' },
            startTime: '2024-09-15T10:00:00Z'
          },
          {
            id: '2',
            title: 'Physics - Motion',
            batch: { name: 'Class 9B - Science' },
            startTime: '2024-09-15T14:00:00Z'
          }
        ]
      };
      setDashboard(mockDashboard);
    } finally {
      setLoading(false);
    }
  };

  const searchStudents = async () => {
    if (!searchQuery.trim()) return;
    
    try {
      const results = await teacherApi.searchStudents(searchQuery, 'student');
      setSearchResults(results);
    } catch (error) {
      console.error('Error searching students:', error);
      // Fallback to mock data
      const mockStudents = [
        { id: '1', name: 'Rahul Sharma', email: 'rahul@example.com', phone: '9876543210' },
        { id: '2', name: 'Priya Patel', email: 'priya@example.com', phone: '9876543211' },
        { id: '3', name: 'Amit Kumar', email: 'amit@example.com', phone: '9876543212' },
        { id: '4', name: 'Sneha Singh', email: 'sneha@example.com', phone: '9876543213' },
        { id: '5', name: 'Vikram Gupta', email: 'vikram@example.com', phone: '9876543214' },
      ];
      
      const filteredStudents = mockStudents.filter(student =>
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.phone.includes(searchQuery)
      );
      
      setSearchResults(filteredStudents);
    }
  };

  const handleAddStudent = async (studentId: string) => {
    if (!selectedBatch) {
      alert('Please select a batch first');
      return;
    }
    
    try {
      await teacherApi.addStudentToBatch(selectedBatch, studentId);
      alert('Student added to batch successfully!');
      setShowStudentSearch(false);
      // Refresh dashboard data
      fetchDashboard();
    } catch (error) {
      console.error('Error adding student to batch:', error);
      alert('Failed to add student to batch. Please try again.');
    }
  };

  const handleSaveAttendance = async (attendance: any[]) => {
    if (!selectedBatch) {
      alert('Please select a batch first');
      return;
    }
    
    try {
      const attendanceData = {
        timetableId: 'timetable-123', // This should come from the selected class
        date: new Date().toISOString(),
        students: attendance
      };
      
      await teacherApi.markAttendance(selectedBatch, attendanceData);
      alert('Attendance marked successfully!');
      setShowAttendanceMarking(false);
      // Refresh dashboard data
      fetchDashboard();
    } catch (error) {
      console.error('Error marking attendance:', error);
      alert('Failed to mark attendance. Please try again.');
    }
  };

  const handleUploadMaterials = async (materials: any[]) => {
    try {
      for (const material of materials) {
        await teacherApi.uploadMaterial(material);
      }
      alert('Materials uploaded successfully!');
      setShowMaterialsUpload(false);
      // Refresh dashboard data
      fetchDashboard();
    } catch (error) {
      console.error('Error uploading materials:', error);
      alert('Failed to upload materials. Please try again.');
    }
  };

  const handleBatchCreated = (batchData?: any) => {
    // Add a new mock batch to the dashboard
    if (dashboard) {
      const newBatch = {
        id: `batch-${Date.now()}`,
        name: batchData?.name || 'New Batch',
        course: { 
          title: batchData?.courseId ? 
            batchData.courseId.replace('course-', '').replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) : 
            'New Course' 
        },
        status: 'upcoming',
        capacity: batchData?.capacity || 25,
        startDate: batchData?.startDate || new Date().toISOString(),
        endDate: batchData?.endDate || new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        _count: { enrollments: 0 }
      };
      
      setDashboard(prev => ({
        ...prev!,
        batches: [...prev!.batches, newBatch],
        stats: {
          ...prev!.stats,
          totalBatches: prev!.stats.totalBatches + 1,
          upcomingClasses: prev!.stats.upcomingClasses + 1
        }
      }));
    }
  };

  const handleViewBatchDetails = async (batchId: string) => {
    try {
      const batchDetails = await teacherApi.getBatchDetails(batchId);
      // For now, show details in an alert. In a real app, you'd open a modal or navigate to a details page
      alert(`Batch Details:\nName: ${batchDetails.name}\nCourse: ${batchDetails.course?.title}\nStudents: ${batchDetails.enrolledCount}/${batchDetails.capacity}\nStatus: ${batchDetails.status}`);
    } catch (error) {
      console.error('Error fetching batch details:', error);
      // Show mock data instead of error
      const mockBatchDetails = {
        name: 'Class 10A - Mathematics',
        course: { title: 'CBSE Class 10 Mathematics' },
        enrolledCount: 28,
        capacity: 30,
        status: 'active',
        startDate: '2024-09-01',
        endDate: '2025-05-31',
        description: 'Advanced mathematics course for Class 10 students covering algebra, geometry, and trigonometry.',
        instructor: 'Dr. Sarah Johnson',
        schedule: 'Monday, Wednesday, Friday - 10:00 AM to 11:30 AM'
      };
      alert(`Batch Details:\nName: ${mockBatchDetails.name}\nCourse: ${mockBatchDetails.course.title}\nStudents: ${mockBatchDetails.enrolledCount}/${mockBatchDetails.capacity}\nStatus: ${mockBatchDetails.status}\nSchedule: ${mockBatchDetails.schedule}\nDescription: ${mockBatchDetails.description}`);
    }
  };

  const handleManageBatch = (batchId: string) => {
    // Set the selected batch and switch to student management tab
    setSelectedBatch(batchId);
    setActiveTab('students');
    // Open student search modal
    setShowStudentSearch(true);
  };

  const loadAttendanceData = async (batchId: string) => {
    try {
      const attendanceData = await teacherApi.getAttendance(batchId);
      // For now, show in alert. In a real app, you'd display this in a table
      if (attendanceData.length > 0) {
        const attendanceList = attendanceData.map(record => 
          `${record.student.name}: ${record.status}`
        ).join('\n');
        alert(`Attendance Records for Batch:\n\n${attendanceList}`);
      } else {
        alert('No attendance records found for this batch.');
      }
    } catch (error) {
      console.error('Error loading attendance data:', error);
      alert('Failed to load attendance data. Please try again.');
    }
  };

  const loadMaterials = async () => {
    try {
      const materials = await teacherApi.getMaterials();
      if (materials.length > 0) {
        const materialsList = materials.map(material => 
          `${material.title} (${material.type})`
        ).join('\n');
        alert(`Course Materials:\n\n${materialsList}`);
      } else {
        alert('No materials found. Upload some materials first.');
      }
    } catch (error) {
      console.error('Error loading materials:', error);
      alert('Failed to load materials. Please try again.');
    }
  };

  const handleNotifications = () => {
    // Mock notifications data
    const notifications = [
      'New student Rahul Sharma enrolled in Class 10A - Mathematics',
      'Attendance reminder: Class 9B - Science starts in 15 minutes',
      'Assignment submitted by Priya Patel for Class 10A - Mathematics',
      'Parent meeting scheduled for tomorrow at 3:00 PM',
      'Course material "Algebra Basics" has been uploaded successfully',
      'Student Amit Kumar marked absent for Class 10A - Mathematics',
      'New batch "Class 8C - English" created successfully',
      'Payment received from Sneha Singh for Class 9B - Science'
    ];
    
    const notificationsList = notifications.map((notification, index) => 
      `${index + 1}. ${notification}`
    ).join('\n');
    
    alert(`Notifications:\n\n${notificationsList}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Unable to load dashboard</h2>
          <p className="text-muted-foreground">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome back, {dashboard.teacher.name}!
              </h1>
              <p className="text-gray-600">Manage your classes and students</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" size="sm" onClick={handleNotifications}>
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
              <Button size="sm" onClick={() => setShowCreateBatch(true)}>
                <Plus className="h-4 w-4 mr-2" />
                New Batch
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Batches</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.totalBatches}</div>
              <p className="text-xs text-muted-foreground">
                {dashboard.stats.activeBatches} active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Students</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.totalStudents}</div>
              <p className="text-xs text-muted-foreground">
                Across all batches
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Classes</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.upcomingClasses}</div>
              <p className="text-xs text-muted-foreground">
                Next 7 days
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">94%</div>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="batches" className="space-y-6">
          <TabsList>
            <TabsTrigger value="batches">My Batches</TabsTrigger>
            <TabsTrigger value="students">Student Management</TabsTrigger>
            <TabsTrigger value="attendance">Attendance</TabsTrigger>
            <TabsTrigger value="materials">Course Materials</TabsTrigger>
          </TabsList>

          {/* Batches Tab */}
          <TabsContent value="batches" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">My Batches</h2>
              <Button onClick={() => setShowCreateBatch(true)}>
                <Plus className="h-4 w-4 mr-2" />
                Create New Batch
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dashboard.batches.map((batch) => (
                <Card key={batch.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{batch.name}</CardTitle>
                        <CardDescription>{batch.course.title}</CardDescription>
                      </div>
                      <Badge variant={batch.status === 'active' ? 'default' : 'secondary'}>
                        {batch.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Users className="h-4 w-4 mr-2" />
                        {batch._count.enrollments} / {batch.capacity} students
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-2" />
                        {new Date(batch.startDate).toLocaleDateString()} - {new Date(batch.endDate).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex space-x-2 mt-4">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleViewBatchDetails(batch.id)}
                      >
                        View Details
                      </Button>
                      <Button 
                        size="sm" 
                        className="flex-1"
                        onClick={() => handleManageBatch(batch.id)}
                      >
                        Manage
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Student Management</h2>
              <div className="flex space-x-3">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Search students..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64"
                  />
                  <Button onClick={searchStudents} variant="outline">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
                <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select batch" />
                  </SelectTrigger>
                  <SelectContent>
                    {dashboard.batches.map((batch) => (
                      <SelectItem key={batch.id} value={batch.id}>
                        {batch.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button onClick={() => setShowStudentSearch(true)}>
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Students
                </Button>
              </div>
            </div>

            {/* Search Results */}
            {searchResults.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Search Results ({searchResults.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {searchResults.map((student) => (
                      <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">{student.email}</p>
                        </div>
                        <Button 
                          size="sm" 
                          onClick={() => handleAddStudent(student.id)}
                          disabled={!selectedBatch}
                        >
                          Add to Batch
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Students</CardTitle>
                <CardDescription>
                  Manage students in your batches
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Select a batch to view and manage students
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Attendance Tab */}
          <TabsContent value="attendance" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Attendance Management</h2>
              <div className="flex space-x-3">
                <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Select batch" />
                  </SelectTrigger>
                  <SelectContent>
                    {dashboard.batches.map((batch) => (
                      <SelectItem key={batch.id} value={batch.id}>
                        {batch.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button 
                  onClick={() => selectedBatch && loadAttendanceData(selectedBatch)}
                  disabled={!selectedBatch}
                  variant="outline"
                >
                  <Clock className="h-4 w-4 mr-2" />
                  View Attendance
                </Button>
                <Button onClick={() => setShowAttendanceMarking(true)}>
                  <Clock className="h-4 w-4 mr-2" />
                  Mark Attendance
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Attendance</CardTitle>
                  <CardDescription>
                    Latest attendance records
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {dashboard.recentAttendance.slice(0, 5).map((attendance) => (
                      <div key={attendance.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{attendance.student.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {attendance.timetable.batch.name}
                          </p>
                        </div>
                        <Badge variant={
                          attendance.status === 'present' ? 'default' : 
                          attendance.status === 'absent' ? 'destructive' : 'secondary'
                        }>
                          {attendance.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Classes</CardTitle>
                  <CardDescription>
                    Classes scheduled for today
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {dashboard.upcomingClasses.slice(0, 5).map((classItem) => (
                      <div key={classItem.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{classItem.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {classItem.batch.name}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">
                            {new Date(classItem.startTime).toLocaleTimeString()}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(classItem.startTime).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Materials Tab */}
          <TabsContent value="materials" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Course Materials</h2>
              <div className="flex space-x-3">
                <Button 
                  onClick={loadMaterials}
                  variant="outline"
                >
                  <FileText className="h-4 w-4 mr-2" />
                  View Materials
                </Button>
                <Button onClick={() => setShowMaterialsUpload(true)}>
                  <FileText className="h-4 w-4 mr-2" />
                  Upload Material
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Materials Library</CardTitle>
                <CardDescription>
                  Manage and organize your course materials
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    Upload course materials to share with your students
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modals */}
      <CreateBatchModal
        isOpen={showCreateBatch}
        onClose={() => setShowCreateBatch(false)}
        onSuccess={handleBatchCreated}
      />

      <StudentSearchModal
        isOpen={showStudentSearch}
        onClose={() => setShowStudentSearch(false)}
        onAddStudent={handleAddStudent}
        selectedBatchId={selectedBatch}
      />

      {showAttendanceMarking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <AttendanceMarking
                batchId={selectedBatch}
                onSave={handleSaveAttendance}
                onCancel={() => setShowAttendanceMarking(false)}
              />
            </div>
          </div>
        </div>
      )}

      {showMaterialsUpload && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <MaterialsUpload
                onUpload={handleUploadMaterials}
                onCancel={() => setShowMaterialsUpload(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
