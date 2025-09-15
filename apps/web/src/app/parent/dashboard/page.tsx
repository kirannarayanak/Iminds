'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import {
  Users,
  BookOpen,
  DollarSign,
  TrendingUp,
  Calendar,
  Clock,
  Award,
  MessageCircle,
  Phone,
  Mail,
  Download,
  Eye,
  AlertCircle,
  CheckCircle,
  Star,
  BarChart3
} from 'lucide-react';

interface ParentDashboard {
  parent: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  children: any[];
  stats: {
    totalChildren: number;
    activeCourses: number;
    totalSpent: number;
    monthlySpent: number;
    averageGrade: number;
    attendanceRate: number;
  };
  recentActivities: any[];
  upcomingClasses: any[];
  recentGrades: any[];
  payments: any[];
  notifications: any[];
}

export default function ParentDashboard() {
  const [dashboard, setDashboard] = useState<ParentDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedChild, setSelectedChild] = useState('all');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      // Mock data for demonstration
      const mockDashboard: ParentDashboard = {
        parent: {
          id: '1',
          name: 'Mr. Rajesh Sharma',
          email: 'rajesh.sharma@parent.com',
          phone: '+91 98765 43210'
        },
        children: [
          {
            id: '1',
            name: 'Rahul Sharma',
            grade: '10',
            school: 'Delhi Public School',
            avatar: '/avatars/rahul.jpg',
            courses: 4,
            averageGrade: 85.5,
            attendanceRate: 94
          },
          {
            id: '2',
            name: 'Priya Sharma',
            grade: '8',
            school: 'Delhi Public School',
            avatar: '/avatars/priya.jpg',
            courses: 3,
            averageGrade: 88.2,
            attendanceRate: 96
          }
        ],
        stats: {
          totalChildren: 2,
          activeCourses: 7,
          totalSpent: 125000,
          monthlySpent: 15000,
          averageGrade: 86.8,
          attendanceRate: 95
        },
        recentActivities: [
          {
            id: '1',
            child: 'Rahul Sharma',
            activity: 'Submitted Mathematics Assignment',
            course: 'Mathematics Grade 10',
            time: '2024-09-14T15:30:00Z',
            type: 'assignment'
          },
          {
            id: '2',
            child: 'Priya Sharma',
            activity: 'Attended Physics Class',
            course: 'Physics Grade 8',
            time: '2024-09-14T14:00:00Z',
            type: 'attendance'
          },
          {
            id: '3',
            child: 'Rahul Sharma',
            activity: 'Completed Quiz',
            course: 'Chemistry Grade 10',
            time: '2024-09-14T10:15:00Z',
            type: 'quiz'
          },
          {
            id: '4',
            child: 'Priya Sharma',
            activity: 'Received Grade',
            course: 'English Grade 8',
            time: '2024-09-13T16:45:00Z',
            type: 'grade'
          }
        ],
        upcomingClasses: [
          {
            id: '1',
            child: 'Rahul Sharma',
            title: 'Quadratic Equations',
            course: 'Mathematics Grade 10',
            startTime: '2024-09-15T10:00:00Z',
            duration: 60,
            instructor: 'Dr. Sarah Johnson'
          },
          {
            id: '2',
            child: 'Priya Sharma',
            title: 'Light and Reflection',
            course: 'Physics Grade 8',
            startTime: '2024-09-15T14:00:00Z',
            duration: 45,
            instructor: 'Prof. Michael Chen'
          },
          {
            id: '3',
            child: 'Rahul Sharma',
            title: 'Organic Chemistry Basics',
            course: 'Chemistry Grade 10',
            startTime: '2024-09-16T09:00:00Z',
            duration: 75,
            instructor: 'Dr. Emily Davis'
          }
        ],
        recentGrades: [
          {
            id: '1',
            child: 'Rahul Sharma',
            assignment: 'Algebra Quiz 3',
            course: 'Mathematics Grade 10',
            grade: 88,
            maxGrade: 100,
            date: '2024-09-10T00:00:00Z'
          },
          {
            id: '2',
            child: 'Priya Sharma',
            assignment: 'Physics Lab 2',
            course: 'Physics Grade 8',
            grade: 92,
            maxGrade: 100,
            date: '2024-09-08T00:00:00Z'
          },
          {
            id: '3',
            child: 'Rahul Sharma',
            assignment: 'Chemistry Test 1',
            course: 'Chemistry Grade 10',
            grade: 79,
            maxGrade: 100,
            date: '2024-09-05T00:00:00Z'
          },
          {
            id: '4',
            child: 'Priya Sharma',
            assignment: 'English Essay',
            course: 'English Grade 8',
            grade: 85,
            maxGrade: 100,
            date: '2024-09-03T00:00:00Z'
          }
        ],
        payments: [
          {
            id: '1',
            child: 'Rahul Sharma',
            course: 'Mathematics Grade 10',
            amount: 5999,
            status: 'completed',
            date: '2024-09-01T00:00:00Z',
            method: 'UPI'
          },
          {
            id: '2',
            child: 'Priya Sharma',
            course: 'Physics Grade 8',
            amount: 4999,
            status: 'completed',
            date: '2024-09-01T00:00:00Z',
            method: 'Credit Card'
          },
          {
            id: '3',
            child: 'Rahul Sharma',
            course: 'Chemistry Grade 10',
            amount: 6999,
            status: 'pending',
            date: '2024-09-15T00:00:00Z',
            method: 'UPI'
          }
        ],
        notifications: [
          {
            id: '1',
            title: 'Payment Due',
            message: 'Chemistry course payment is due in 2 days',
            type: 'payment',
            time: '2024-09-14T10:30:00Z',
            read: false
          },
          {
            id: '2',
            title: 'Grade Posted',
            message: 'Rahul\'s Mathematics quiz has been graded',
            type: 'grade',
            time: '2024-09-14T09:15:00Z',
            read: false
          },
          {
            id: '3',
            title: 'Class Reminder',
            message: 'Priya has Physics class in 30 minutes',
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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'assignment': return <BookOpen className="w-5 h-5 text-blue-500" />;
      case 'attendance': return <Users className="w-5 h-5 text-green-500" />;
      case 'quiz': return <Award className="w-5 h-5 text-purple-500" />;
      case 'grade': return <Star className="w-5 h-5 text-yellow-500" />;
      default: return <BookOpen className="w-5 h-5 text-gray-500" />;
    }
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 90) return 'text-green-600';
    if (grade >= 80) return 'text-blue-600';
    if (grade >= 70) return 'text-yellow-600';
    return 'text-red-600';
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
              Welcome, {dashboard.parent.name}!
            </h1>
            <p className="text-muted-foreground">
              Track your children's progress and stay connected with their education
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact Teachers
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Download Reports
            </Button>
          </div>
        </div>

        {/* Children Selector */}
        <div className="mb-8">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium">View:</span>
            <Button
              variant={selectedChild === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedChild('all')}
            >
              All Children
            </Button>
            {dashboard.children.map((child) => (
              <Button
                key={child.id}
                variant={selectedChild === child.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedChild(child.id)}
              >
                {child.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Children</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.totalChildren}</div>
              <p className="text-xs text-muted-foreground">
                Active students
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.activeCourses}</div>
              <p className="text-xs text-muted-foreground">
                Across all children
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(dashboard.stats.totalSpent)}</div>
              <p className="text-xs text-muted-foreground">
                {formatCurrency(dashboard.stats.monthlySpent)} this month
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
                {dashboard.stats.attendanceRate}% attendance
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="children">Children</TabsTrigger>
            <TabsTrigger value="grades">Grades</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activities */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="w-5 h-5 mr-2" />
                    Recent Activities
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {dashboard.recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                      {getActivityIcon(activity.type)}
                      <div className="flex-1">
                        <p className="font-medium">{activity.child}</p>
                        <p className="text-sm text-muted-foreground">{activity.activity}</p>
                        <p className="text-xs text-muted-foreground">{activity.course}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(activity.time)}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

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
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div>
                          <p className="font-medium">{classItem.title}</p>
                          <p className="text-sm text-muted-foreground">{classItem.child}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{formatDate(classItem.startTime)}</p>
                        <p className="text-xs text-muted-foreground">{classItem.instructor}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Children Tab */}
          <TabsContent value="children" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {dashboard.children.map((child) => (
                <Card key={child.id}>
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                        {child.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{child.name}</CardTitle>
                        <CardDescription>
                          Grade {child.grade} • {child.school}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-primary">{child.courses}</p>
                        <p className="text-xs text-muted-foreground">Active Courses</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">{child.averageGrade}%</p>
                        <p className="text-xs text-muted-foreground">Average Grade</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Attendance Rate</span>
                        <span>{child.attendanceRate}%</span>
                      </div>
                      <Progress value={child.attendanceRate} className="h-2" />
                    </div>

                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        View Progress
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Grades Tab */}
          <TabsContent value="grades" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Grades</CardTitle>
                <CardDescription>
                  Latest grades and performance across all children
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboard.recentGrades.map((grade) => (
                    <div key={grade.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                          {grade.child.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium">{grade.assignment}</p>
                          <p className="text-sm text-muted-foreground">{grade.child} • {grade.course}</p>
                        </div>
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

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
                <CardDescription>
                  Track all payments and upcoming dues
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboard.payments.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <DollarSign className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">{payment.child}</p>
                          <p className="text-sm text-muted-foreground">{payment.course}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-sm font-medium">{formatCurrency(payment.amount)}</p>
                          <p className="text-xs text-muted-foreground">{payment.method}</p>
                        </div>
                        <Badge className={getStatusColor(payment.status)}>
                          {payment.status}
                        </Badge>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">
                            {formatDate(payment.date)}
                          </p>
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
