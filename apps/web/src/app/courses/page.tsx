'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Search,
  Filter,
  Star,
  Clock,
  Users,
  BookOpen,
  Play,
  Download,
  Award,
  TrendingUp
} from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  instructorAvatar?: string;
  price: number;
  originalPrice?: number;
  duration: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  rating: number;
  reviewCount: number;
  studentCount: number;
  thumbnail: string;
  isEnrolled: boolean;
  isCompleted: boolean;
  progress?: number;
  tags: string[];
  features: string[];
  syllabus: string[];
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    'all',
    'mathematics',
    'science',
    'english',
    'social-studies',
    'computer-science',
    'languages',
    'test-preparation'
  ];

  const levels = [
    'all',
    'beginner',
    'intermediate',
    'advanced'
  ];

  const sortOptions = [
    { value: 'popularity', label: 'Most Popular' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' }
  ];

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    filterCourses();
  }, [courses, searchQuery, selectedCategory, selectedLevel, sortBy, activeTab]);

  const fetchCourses = async () => {
    try {
      // Mock data for demonstration
      const mockCourses: Course[] = [
        {
          id: '1',
          title: 'Complete Mathematics for Grade 10',
          description: 'Master all concepts of Grade 10 Mathematics including Algebra, Geometry, Trigonometry, and Statistics. Perfect for CBSE, ICSE, and State Board students.',
          instructor: 'Dr. Sarah Johnson',
          instructorAvatar: '/avatars/sarah.jpg',
          price: 5999,
          originalPrice: 7999,
          duration: '6 months',
          level: 'intermediate',
          category: 'mathematics',
          rating: 4.8,
          reviewCount: 1247,
          studentCount: 15420,
          thumbnail: '/course-thumbnails/math-grade10.jpg',
          isEnrolled: true,
          isCompleted: false,
          progress: 65,
          tags: ['CBSE', 'ICSE', 'Algebra', 'Geometry'],
          features: [
            '200+ Video Lessons',
            '500+ Practice Problems',
            'Mock Tests',
            'Doubt Clearing Sessions',
            'Certificate of Completion'
          ],
          syllabus: [
            'Real Numbers',
            'Polynomials',
            'Pair of Linear Equations',
            'Quadratic Equations',
            'Arithmetic Progressions',
            'Triangles',
            'Coordinate Geometry',
            'Trigonometry',
            'Circles',
            'Constructions',
            'Areas Related to Circles',
            'Surface Areas and Volumes',
            'Statistics',
            'Probability'
          ]
        },
        {
          id: '2',
          title: 'Physics Mastery - Grade 12',
          description: 'Comprehensive Physics course covering all topics from Mechanics to Modern Physics. Ideal for JEE, NEET, and Board exam preparation.',
          instructor: 'Prof. Michael Chen',
          instructorAvatar: '/avatars/michael.jpg',
          price: 8999,
          originalPrice: 11999,
          duration: '8 months',
          level: 'advanced',
          category: 'science',
          rating: 4.9,
          reviewCount: 892,
          studentCount: 8750,
          thumbnail: '/course-thumbnails/physics-grade12.jpg',
          isEnrolled: false,
          isCompleted: false,
          tags: ['JEE', 'NEET', 'Mechanics', 'Modern Physics'],
          features: [
            '300+ Video Lessons',
            '1000+ Practice Problems',
            'JEE/NEET Mock Tests',
            'Live Doubt Sessions',
            'Study Materials',
            'Certificate of Completion'
          ],
          syllabus: [
            'Mechanics',
            'Thermodynamics',
            'Waves and Oscillations',
            'Electricity and Magnetism',
            'Optics',
            'Modern Physics',
            'Nuclear Physics',
            'Semiconductor Electronics'
          ]
        },
        {
          id: '3',
          title: 'English Literature & Language',
          description: 'Enhance your English language skills and explore classic literature. Perfect for improving communication and analytical skills.',
          instructor: 'Ms. Lisa Wilson',
          instructorAvatar: '/avatars/lisa.jpg',
          price: 3999,
          originalPrice: 4999,
          duration: '4 months',
          level: 'beginner',
          category: 'english',
          rating: 4.6,
          reviewCount: 634,
          studentCount: 12300,
          thumbnail: '/course-thumbnails/english-literature.jpg',
          isEnrolled: true,
          isCompleted: true,
          progress: 100,
          tags: ['Literature', 'Grammar', 'Writing', 'Communication'],
          features: [
            '150+ Video Lessons',
            'Writing Exercises',
            'Grammar Tests',
            'Literature Analysis',
            'Speaking Practice',
            'Certificate of Completion'
          ],
          syllabus: [
            'Grammar Fundamentals',
            'Creative Writing',
            'Poetry Analysis',
            'Prose and Drama',
            'Essay Writing',
            'Speaking Skills',
            'Vocabulary Building',
            'Reading Comprehension'
          ]
        },
        {
          id: '4',
          title: 'Computer Science & Programming',
          description: 'Learn programming fundamentals and computer science concepts. Start with Python and build real-world projects.',
          instructor: 'Dr. Alex Kumar',
          instructorAvatar: '/avatars/alex.jpg',
          price: 6999,
          originalPrice: 8999,
          duration: '5 months',
          level: 'beginner',
          category: 'computer-science',
          rating: 4.7,
          reviewCount: 445,
          studentCount: 6780,
          thumbnail: '/course-thumbnails/computer-science.jpg',
          isEnrolled: false,
          isCompleted: false,
          tags: ['Python', 'Programming', 'Algorithms', 'Projects'],
          features: [
            '250+ Video Lessons',
            'Hands-on Projects',
            'Code Reviews',
            'Algorithm Practice',
            'Portfolio Building',
            'Certificate of Completion'
          ],
          syllabus: [
            'Programming Fundamentals',
            'Python Basics',
            'Data Structures',
            'Algorithms',
            'Object-Oriented Programming',
            'Web Development',
            'Database Concepts',
            'Project Development'
          ]
        },
        {
          id: '5',
          title: 'JEE Main & Advanced Preparation',
          description: 'Comprehensive preparation for JEE Main and Advanced with expert guidance and extensive practice material.',
          instructor: 'Dr. Rajesh Sharma',
          instructorAvatar: '/avatars/rajesh.jpg',
          price: 14999,
          originalPrice: 19999,
          duration: '12 months',
          level: 'advanced',
          category: 'test-preparation',
          rating: 4.9,
          reviewCount: 2156,
          studentCount: 18900,
          thumbnail: '/course-thumbnails/jee-preparation.jpg',
          isEnrolled: false,
          isCompleted: false,
          tags: ['JEE', 'Engineering', 'Physics', 'Chemistry', 'Mathematics'],
          features: [
            '500+ Video Lessons',
            '2000+ Practice Problems',
            'Mock Tests & Analysis',
            'Doubt Clearing Sessions',
            'Study Plans',
            'Certificate of Completion'
          ],
          syllabus: [
            'Physics - All Topics',
            'Chemistry - All Topics',
            'Mathematics - All Topics',
            'Mock Test Series',
            'Previous Year Papers',
            'Strategy Sessions'
          ]
        },
        {
          id: '6',
          title: 'French Language - Beginner to Intermediate',
          description: 'Learn French from scratch and achieve intermediate proficiency. Perfect for students, professionals, and travel enthusiasts.',
          instructor: 'Mme. Sophie Dubois',
          instructorAvatar: '/avatars/sophie.jpg',
          price: 4999,
          originalPrice: 6999,
          duration: '6 months',
          level: 'beginner',
          category: 'languages',
          rating: 4.5,
          reviewCount: 312,
          studentCount: 4200,
          thumbnail: '/course-thumbnails/french-language.jpg',
          isEnrolled: false,
          isCompleted: false,
          tags: ['French', 'Language', 'Beginner', 'Conversation'],
          features: [
            '180+ Video Lessons',
            'Speaking Practice',
            'Grammar Exercises',
            'Cultural Insights',
            'Conversation Sessions',
            'Certificate of Completion'
          ],
          syllabus: [
            'French Alphabet & Pronunciation',
            'Basic Grammar',
            'Vocabulary Building',
            'Conversation Skills',
            'Reading Comprehension',
            'Writing Practice',
            'Cultural Context',
            'Intermediate Topics'
          ]
        }
      ];

      setCourses(mockCourses);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterCourses = () => {
    let filtered = [...courses];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(course => course.category === selectedCategory);
    }

    // Level filter
    if (selectedLevel !== 'all') {
      filtered = filtered.filter(course => course.level === selectedLevel);
    }

    // Tab filter
    if (activeTab === 'enrolled') {
      filtered = filtered.filter(course => course.isEnrolled);
    } else if (activeTab === 'completed') {
      filtered = filtered.filter(course => course.isCompleted);
    } else if (activeTab === 'wishlist') {
      // Mock wishlist - in real app, this would come from user data
      filtered = filtered.filter(course => course.rating >= 4.8);
    }

    // Sort
    switch (sortBy) {
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        // Mock newest - in real app, this would be based on creation date
        filtered.sort((a, b) => b.studentCount - a.studentCount);
        break;
      default: // popularity
        filtered.sort((a, b) => b.studentCount - a.studentCount);
    }

    setFilteredCourses(filtered);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Explore Courses
          </h1>
          <p className="text-muted-foreground text-lg">
            Discover thousands of courses and advance your learning journey
          </p>
        </div>

        {/* Filters and Search */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search courses, instructors, or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  {levels.map((level) => (
                    <SelectItem key={level} value={level}>
                      {level === 'all' ? 'All Levels' : level.charAt(0).toUpperCase() + level.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All Courses</TabsTrigger>
              <TabsTrigger value="enrolled">My Courses</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 relative">
                <div className="absolute inset-0 bg-black bg-opacity-20" />
                <div className="absolute top-4 left-4">
                  <Badge className={getLevelColor(course.level)}>
                    {course.level}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  {course.isEnrolled && (
                    <Badge variant="secondary">
                      {course.isCompleted ? 'Completed' : 'Enrolled'}
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-semibold text-lg mb-2">
                    {course.title}
                  </h3>
                  <p className="text-white text-sm opacity-90">
                    by {course.instructor}
                  </p>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="space-y-4">
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center">
                        {renderStars(course.rating)}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {course.rating} ({course.reviewCount})
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Users className="w-4 h-4" />
                      <span>{course.studentCount.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{course.features.length} modules</span>
                    </div>
                  </div>

                  {course.isEnrolled && course.progress !== undefined && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progress</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-foreground">
                        {formatPrice(course.price)}
                      </span>
                      {course.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {formatPrice(course.originalPrice)}
                        </span>
                      )}
                    </div>
                    <Button
                      size="sm"
                      variant={course.isEnrolled ? 'outline' : 'default'}
                    >
                      {course.isEnrolled ? (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Continue
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 mr-2" />
                          Enroll Now
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {course.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No courses found
            </h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or browse all courses
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
