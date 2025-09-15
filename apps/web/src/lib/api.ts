const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002/api/v1';

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  // Add auth token if available
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new ApiError(response.status, errorData.message || `HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(0, 'Network error or server unavailable');
  }
}

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    apiRequest<{ user: any; accessToken: string; refreshToken: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (userData: any) =>
    apiRequest<{ user: any; accessToken: string; refreshToken: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  getProfile: () =>
    apiRequest<{ user: any }>('/auth/profile'),
};

// Teacher API
export const teacherApi = {
  getDashboard: () =>
    apiRequest<any>('/teachers/dashboard'),

  getBatches: () =>
    apiRequest<any[]>('/teachers/batches'),

  createBatch: (batchData: any) =>
    apiRequest<any>('/teachers/batches', {
      method: 'POST',
      body: JSON.stringify(batchData),
    }),

  getBatchDetails: (batchId: string) =>
    apiRequest<any>(`/teachers/batches/${batchId}`),

  searchStudents: (query?: string, role?: string) => {
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (role) params.append('role', role);
    return apiRequest<any[]>(`/teachers/students/search?${params.toString()}`);
  },

  addStudentToBatch: (batchId: string, studentId: string) =>
    apiRequest<any>(`/teachers/batches/${batchId}/students`, {
      method: 'POST',
      body: JSON.stringify({ studentId }),
    }),

  removeStudentFromBatch: (batchId: string, studentId: string) =>
    apiRequest<any>(`/teachers/batches/${batchId}/students/${studentId}`, {
      method: 'DELETE',
    }),

  getBatchStudents: (batchId: string) =>
    apiRequest<any[]>(`/teachers/batches/${batchId}/students`),

  getAttendance: (batchId: string, date?: string) => {
    const params = new URLSearchParams();
    if (date) params.append('date', date);
    return apiRequest<any[]>(`/teachers/batches/${batchId}/attendance?${params.toString()}`);
  },

  markAttendance: (batchId: string, attendanceData: any) =>
    apiRequest<any>(`/teachers/batches/${batchId}/attendance`, {
      method: 'POST',
      body: JSON.stringify(attendanceData),
    }),

  getMaterials: (courseId?: string) => {
    const params = new URLSearchParams();
    if (courseId) params.append('courseId', courseId);
    return apiRequest<any[]>(`/teachers/materials?${params.toString()}`);
  },

  uploadMaterial: (materialData: any) =>
    apiRequest<any>('/teachers/materials', {
      method: 'POST',
      body: JSON.stringify(materialData),
    }),

  deleteMaterial: (materialId: string) =>
    apiRequest<any>(`/teachers/materials/${materialId}`, {
      method: 'DELETE',
    }),

  getStudentProgress: (studentId: string) =>
    apiRequest<any>(`/teachers/students/${studentId}/progress`),
};

// Student API
export const studentApi = {
  getDashboard: () =>
    apiRequest<any>('/students/dashboard'),

  getCourses: () =>
    apiRequest<any[]>('/students/courses'),

  getAssignments: () =>
    apiRequest<any[]>('/students/assignments'),

  getGrades: () =>
    apiRequest<any[]>('/students/grades'),
};

// Admin API
export const adminApi = {
  getDashboard: () =>
    apiRequest<any>('/admin/dashboard'),

  getUsers: () =>
    apiRequest<any[]>('/admin/users'),

  getCourses: () =>
    apiRequest<any[]>('/admin/courses'),

  getPayments: () =>
    apiRequest<any[]>('/admin/payments'),
};

// Parent API
export const parentApi = {
  getDashboard: () =>
    apiRequest<any>('/parent/dashboard'),

  getChildren: () =>
    apiRequest<any[]>('/parent/children'),

  getChildProgress: (childId: string) =>
    apiRequest<any>(`/parent/children/${childId}/progress`),
};

// Course API
export const courseApi = {
  getCourses: (filters?: any) => {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.level) params.append('level', filters.level);
    if (filters?.search) params.append('search', filters.search);
    return apiRequest<any[]>(`/courses?${params.toString()}`);
  },

  getCourse: (courseId: string) =>
    apiRequest<any>(`/courses/${courseId}`),

  enrollInCourse: (courseId: string) =>
    apiRequest<any>(`/courses/${courseId}/enroll`, {
      method: 'POST',
    }),
};

export { ApiError };
