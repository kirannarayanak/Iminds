'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  BookOpen,
  Calendar,
  Clock,
  TrendingUp,
  FileText,
  Award,
  Users,
  Bell,
  Download,
  Play,
  CheckCircle,
  AlertCircle,
  Star
} from 'lucide-react';

interface StudentDashboard {
  student: {
    id: string;
    name: string;
    email: string;
    profile?: any;
  };
  stats: {
    totalCourses: number;
    completedCourses: number;
    averageGrade: number;
    attendanceRate: number;
    upcomingAssignments: number;
    pendingQuizzes: number;
  };
  courses: any[];
  recentAssignments: any[];
  upcomingClasses: any[];
  recentGrades: any[];
  notifications: any[];
}

export default function StudentDashboard() {
  const [dashboard, setDashboard] = useState<StudentDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      // Mock data for demonstration
      const mockDashboard: StudentDashboard = {
        student: {
          id: '1',
          name: 'Rahul Sharma',
          email: 'rahul.sharma@student.com',
        },
        stats: {
          totalCourses: 4,
          completedCourses: 1,
          averageGrade: 85.5,
          attendanceRate: 94,
          upcomingAssignments: 3,
          pendingQuizzes: 2,
        },
        courses: [
          {
            id: '1',
            title: 'Mathematics Grade 10',
            instructor: 'Dr. Sarah Johnson',
            progress: 75,
            status: 'active',
            nextClass: '2024-09-15T10:00:00Z',
            grade: 88,
            color: 'blue'
          },
          {
            id: '2',
            title: 'Physics Grade 10',
            instructor: 'Prof. Michael Chen',
            progress: 60,
            status: 'active',
            nextClass: '2024-09-16T14:00:00Z',
            grade: 82,
            color: 'green'
          },
          {
            id: '3',
            title: 'Chemistry Grade 10',
            instructor: 'Dr. Emily Davis',
            progress: 45,
            status: 'active',
            nextClass: '2024-09-17T09:00:00Z',
            grade: 79,
            color: 'purple'
          },
          {
            id: '4',
            title: 'English Literature',
            instructor: 'Ms. Lisa Wilson',
            progress: 100,
            status: 'completed',
            nextClass: null,
            grade: 91,
            color: 'orange'
          }
        ],
        recentAssignments: [
          {
            id: '1',
            title: 'Algebra Problem Set 5',
            course: 'Mathematics Grade 10',
            dueDate: '2024-09-20T23:59:00Z',
            status: 'pending',
            points: 25
          },
          {
            id: '2',
            title: 'Physics Lab Report',
            course: 'Physics Grade 10',
            dueDate: '2024-09-18T23:59:00Z',
            status: 'submitted',
            points: 30
          },
          {
            id: '3',
            title: 'Chemical Bonding Essay',
            course: 'Chemistry Grade 10',
            dueDate: '2024-09-22T23:59:00Z',
            status: 'pending',
            points: 20
          }
        ],
        upcomingClasses: [
          {
            id: '1',
            title: 'Quadratic Equations',
            course: 'Mathematics Grade 10',
            startTime: '2024-09-15T10:00:00Z',
            duration: 60,
            type: 'live'
          },
          {
            id: '2',
            title: 'Newton\'s Laws',
            course: 'Physics Grade 10',
            startTime: '2024-09-16T14:00:00Z',
            duration: 90,
            type: 'live'
          },
          {
            id: '3',
            title: 'Organic Chemistry Basics',
            course: 'Chemistry Grade 10',
            startTime: '2024-09-17T09:00:00Z',
            duration: 75,
            type: 'recorded'
          }
        ],
        recentGrades: [
          {
            id: '1',
            assignment: 'Algebra Quiz 3',
            course: 'Mathematics Grade 10',
            grade: 88,
            maxGrade: 100,
            date: '2024-09-10T00:00:00Z'
          },
          {
            id: '2',
            assignment: 'Physics Lab 2',
            course: 'Physics Grade 10',
            grade: 85,
            maxGrade: 100,
            date: '2024-09-08T00:00:00Z'
          },
          {
            id: '3',
            assignment: 'Chemistry Test 1',
            course: 'Chemistry Grade 10',
            grade: 79,
            maxGrade: 100,
            date: '2024-09-05T00:00:00Z'
          }
        ],
        notifications: [
          {
            id: '1',
            title: 'New Assignment Posted',
            message: 'Algebra Problem Set 5 is now available',
            type: 'assignment',
            time: '2024-09-14T10:30:00Z',
            read: false
          },
          {
            id: '2',
            title: 'Grade Posted',
            message: 'Your Physics Lab Report has been graded',
            type: 'grade',
            time: '2024-09-14T09:15:00Z',
            read: false
          },
          {
            id: '3',
            title: 'Class Reminder',
            message: 'Mathematics class starts in 30 minutes',
            type: 'reminder',
            time: '2024-09-14T09:30:00Z',
            read: true
          }
        ]
      };

      setDashboard(mockDashboard);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'submitted': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 80) return 'text-blue-600';
    if (grade >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTimeUntil = (dateString: string) => {
    const now = new Date();
    const target = new Date(dateString);
    const diff = target.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h`;
    return 'Soon';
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
          <h2 className="text-2xl font-bold text-foreground mb-2">Error Loading Dashboard</h2>
          <p className="text-muted-foreground">Please try refreshing the page</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Welcome back, {dashboard.student.name}!
            </h1>
            <p className="text-muted-foreground">
              Track your progress and stay on top of your studies
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Bell className="w-4 h-4 mr-2" />
              Notifications ({dashboard.notifications.filter(n => !n.read).length})
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.totalCourses}</div>
              <p className="text-xs text-muted-foreground">
                {dashboard.stats.completedCourses} completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Grade</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.averageGrade}%</div>
              <p className="text-xs text-muted-foreground">
                Across all courses
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.attendanceRate}%</div>
              <p className="text-xs text-muted-foreground">
                This semester
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {dashboard.stats.upcomingAssignments + dashboard.stats.pendingQuizzes}
              </div>
              <p className="text-xs text-muted-foreground">
                Assignments & Quizzes
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="courses">My Courses</TabsTrigger>
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
            <TabsTrigger value="grades">Grades</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Upcoming Classes */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2" />
                    Upcoming Classes
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {dashboard.upcomingClasses.map((classItem) => (
                    <div key={classItem.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${classItem.type === 'live' ? 'bg-red-500' : 'bg-blue-500'}`} />
                        <div>
                          <p className="font-medium">{classItem.title}</p>
                          <p className="text-sm text-muted-foreground">{classItem.course}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{formatDate(classItem.startTime)}</p>
                        <p className="text-xs text-muted-foreground">
                          {getTimeUntil(classItem.startTime)}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Notifications */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    Recent Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {dashboard.notifications.map((notification) => (
                    <div key={notification.id} className={`p-3 border rounded-lg ${!notification.read ? 'bg-blue-50 border-blue-200' : ''}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">{notification.title}</p>
                          <p className="text-sm text-muted-foreground">{notification.message}</p>
                        </div>
                        {!notification.read && <div className="w-2 h-2 bg-blue-500 rounded-full" />}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {formatDate(notification.time)}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dashboard.courses.map((course) => (
                <Card key={course.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{course.title}</CardTitle>
                      <Badge className={getStatusColor(course.status)}>
                        {course.status}
                      </Badge>
                    </div>
                    <CardDescription>
                      Instructor: {course.instructor}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-muted-foreground">{course.grade}</p>
                          <p className="text-xs text-muted-foreground">Grade</p>
                        </div>
                        {course.nextClass && (
                          <div className="text-center">
                            <p className="text-sm font-medium">{formatDate(course.nextClass)}</p>
                            <p className="text-xs text-muted-foreground">Next Class</p>
                          </div>
                        )}
                      </div>
                      <Button size="sm">
                        <Play className="w-4 h-4 mr-2" />
                        Continue
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Assignments Tab */}
          <TabsContent value="assignments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>My Assignments</CardTitle>
                <CardDescription>
                  Track your assignments and submission deadlines
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboard.recentAssignments.map((assignment) => (
                    <div key={assignment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${assignment.status === 'submitted' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                        <div>
                          <p className="font-medium">{assignment.title}</p>
                          <p className="text-sm text-muted-foreground">{assignment.course}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">{assignment.points} points</p>
                          <p className="text-xs text-muted-foreground">
                            Due: {formatDate(assignment.dueDate)}
                          </p>
                        </div>
                        <Button size="sm" variant={assignment.status === 'submitted' ? 'outline' : 'default'}>
                          {assignment.status === 'submitted' ? (
                            <>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Submitted
                            </>
                          ) : (
                            <>
                              <FileText className="w-4 h-4 mr-2" />
                              Submit
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Grades Tab */}
          <TabsContent value="grades" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Grades</CardTitle>
                <CardDescription>
                  Your latest grades and performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboard.recentGrades.map((grade) => (
                    <div key={grade.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{grade.assignment}</p>
                        <p className="text-sm text-muted-foreground">{grade.course}</p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className={`text-2xl font-bold ${getGradeColor(grade.grade)}`}>
                            {grade.grade}/{grade.maxGrade}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formatDate(grade.date)}
                          </p>
                        </div>
                        <div className="flex items-center">
                          {grade.grade >= 90 && <Star className="w-5 h-5 text-yellow-500 fill-current" />}
                          {grade.grade < 70 && <AlertCircle className="w-5 h-5 text-red-500" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
