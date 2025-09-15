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
  AlertCircle,
  CheckCircle,
  Clock,
  BarChart3,
  Settings,
  UserPlus,
  GraduationCap,
  CreditCard,
  Bell,
  Download,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';

interface AdminDashboard {
  stats: {
    totalUsers: number;
    totalTeachers: number;
    totalStudents: number;
    totalCourses: number;
    totalRevenue: number;
    monthlyRevenue: number;
    activeUsers: number;
    pendingApprovals: number;
  };
  recentUsers: any[];
  recentCourses: any[];
  recentPayments: any[];
  systemAlerts: any[];
  revenueData: any[];
  userGrowth: any[];
}

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState<AdminDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      // Mock data for demonstration
      const mockDashboard: AdminDashboard = {
        stats: {
          totalUsers: 15420,
          totalTeachers: 45,
          totalStudents: 15200,
          totalCourses: 128,
          totalRevenue: 2450000,
          monthlyRevenue: 185000,
          activeUsers: 12300,
          pendingApprovals: 12
        },
        recentUsers: [
          {
            id: '1',
            name: 'Rahul Sharma',
            email: 'rahul.sharma@student.com',
            role: 'student',
            status: 'active',
            joinDate: '2024-09-14T10:30:00Z',
            lastActive: '2024-09-14T15:45:00Z'
          },
          {
            id: '2',
            name: 'Dr. Sarah Johnson',
            email: 'sarah.johnson@teacher.com',
            role: 'teacher',
            status: 'active',
            joinDate: '2024-09-13T09:15:00Z',
            lastActive: '2024-09-14T16:20:00Z'
          },
          {
            id: '3',
            name: 'Priya Patel',
            email: 'priya.patel@student.com',
            role: 'student',
            status: 'pending',
            joinDate: '2024-09-14T14:20:00Z',
            lastActive: '2024-09-14T14:20:00Z'
          },
          {
            id: '4',
            name: 'Prof. Michael Chen',
            email: 'michael.chen@teacher.com',
            role: 'teacher',
            status: 'active',
            joinDate: '2024-09-12T11:00:00Z',
            lastActive: '2024-09-14T17:10:00Z'
          }
        ],
        recentCourses: [
          {
            id: '1',
            title: 'Complete Mathematics for Grade 10',
            instructor: 'Dr. Sarah Johnson',
            students: 1542,
            revenue: 925200,
            status: 'active',
            createdDate: '2024-08-15T00:00:00Z'
          },
          {
            id: '2',
            title: 'Physics Mastery - Grade 12',
            instructor: 'Prof. Michael Chen',
            students: 875,
            revenue: 787500,
            status: 'active',
            createdDate: '2024-08-20T00:00:00Z'
          },
          {
            id: '3',
            title: 'English Literature & Language',
            instructor: 'Ms. Lisa Wilson',
            students: 1230,
            revenue: 492000,
            status: 'active',
            createdDate: '2024-08-25T00:00:00Z'
          },
          {
            id: '4',
            title: 'Computer Science & Programming',
            instructor: 'Dr. Alex Kumar',
            students: 678,
            revenue: 474600,
            status: 'pending',
            createdDate: '2024-09-10T00:00:00Z'
          }
        ],
        recentPayments: [
          {
            id: '1',
            student: 'Rahul Sharma',
            course: 'Complete Mathematics for Grade 10',
            amount: 5999,
            status: 'completed',
            date: '2024-09-14T10:30:00Z',
            method: 'UPI'
          },
          {
            id: '2',
            student: 'Priya Patel',
            course: 'Physics Mastery - Grade 12',
            amount: 8999,
            status: 'completed',
            date: '2024-09-14T09:15:00Z',
            method: 'Credit Card'
          },
          {
            id: '3',
            student: 'Amit Kumar',
            course: 'English Literature & Language',
            amount: 3999,
            status: 'pending',
            date: '2024-09-14T08:45:00Z',
            method: 'UPI'
          },
          {
            id: '4',
            student: 'Sneha Singh',
            course: 'Computer Science & Programming',
            amount: 6999,
            status: 'completed',
            date: '2024-09-13T16:20:00Z',
            method: 'Net Banking'
          }
        ],
        systemAlerts: [
          {
            id: '1',
            type: 'warning',
            title: 'High Server Load',
            message: 'Server CPU usage is at 85%',
            time: '2024-09-14T16:30:00Z'
          },
          {
            id: '2',
            type: 'info',
            title: 'New Course Pending',
            message: 'Computer Science course needs approval',
            time: '2024-09-14T15:45:00Z'
          },
          {
            id: '3',
            type: 'success',
            title: 'Payment Processed',
            message: 'Monthly revenue target achieved',
            time: '2024-09-14T14:20:00Z'
          },
          {
            id: '4',
            type: 'error',
            title: 'Failed Payment',
            message: 'Payment gateway timeout for transaction #1234',
            time: '2024-09-14T13:15:00Z'
          }
        ],
        revenueData: [
          { month: 'Jan', revenue: 120000 },
          { month: 'Feb', revenue: 135000 },
          { month: 'Mar', revenue: 148000 },
          { month: 'Apr', revenue: 162000 },
          { month: 'May', revenue: 175000 },
          { month: 'Jun', revenue: 189000 },
          { month: 'Jul', revenue: 195000 },
          { month: 'Aug', revenue: 210000 },
          { month: 'Sep', revenue: 185000 }
        ],
        userGrowth: [
          { month: 'Jan', users: 8500 },
          { month: 'Feb', users: 9200 },
          { month: 'Mar', users: 10100 },
          { month: 'Apr', users: 11200 },
          { month: 'May', users: 12300 },
          { month: 'Jun', users: 13500 },
          { month: 'Jul', users: 14200 },
          { month: 'Aug', users: 15100 },
          { month: 'Sep', users: 15420 }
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
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'info': return <Bell className="w-5 h-5 text-blue-500" />;
      default: return <Bell className="w-5 h-5 text-gray-500" />;
    }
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
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground">
              Manage your institute and monitor performance
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(dashboard.stats.totalRevenue)}</div>
              <p className="text-xs text-muted-foreground">
                {formatCurrency(dashboard.stats.monthlyRevenue)} this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Users</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.activeUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round((dashboard.stats.activeUsers / dashboard.stats.totalUsers) * 100)}% of total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{dashboard.stats.pendingApprovals}</div>
              <p className="text-xs text-muted-foreground">
                Requires attention
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* System Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    System Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {dashboard.systemAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-start space-x-3 p-3 border rounded-lg">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1">
                        <p className="font-medium">{alert.title}</p>
                        <p className="text-sm text-muted-foreground">{alert.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {formatDate(alert.time)}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Teachers</span>
                    <span className="text-2xl font-bold">{dashboard.stats.totalTeachers}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Students</span>
                    <span className="text-2xl font-bold">{dashboard.stats.totalStudents.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Courses</span>
                    <span className="text-2xl font-bold">{dashboard.stats.totalCourses}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Avg. Course Rating</span>
                    <span className="text-2xl font-bold">4.7</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Recent Users</CardTitle>
                    <CardDescription>
                      Latest user registrations and activity
                    </CardDescription>
                  </div>
                  <Button size="sm">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add User
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboard.recentUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge className={getStatusColor(user.status)}>
                          {user.status}
                        </Badge>
                        <Badge variant="outline">
                          {user.role}
                        </Badge>
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Course Management</CardTitle>
                    <CardDescription>
                      Manage courses and monitor performance
                    </CardDescription>
                  </div>
                  <Button size="sm">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Add Course
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboard.recentCourses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-semibold">
                          <BookOpen className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-medium">{course.title}</p>
                          <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <p className="text-sm font-medium">{course.students.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Students</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-medium">{formatCurrency(course.revenue)}</p>
                          <p className="text-xs text-muted-foreground">Revenue</p>
                        </div>
                        <Badge className={getStatusColor(course.status)}>
                          {course.status}
                        </Badge>
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="ghost">
                            <Edit className="w-4 h-4" />
                          </Button>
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
                <CardTitle>Recent Payments</CardTitle>
                <CardDescription>
                  Track payment transactions and revenue
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {dashboard.recentPayments.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium">{payment.student}</p>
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
