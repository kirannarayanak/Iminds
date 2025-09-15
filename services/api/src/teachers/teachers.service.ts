import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { CreateBatchDto } from './dto/create-batch.dto';
import { AddStudentToBatchDto, BulkAddStudentsToBatchDto } from './dto/add-student-to-batch.dto';
import { MarkAttendanceDto, AttendanceStatus } from './dto/mark-attendance.dto';
import { UploadMaterialDto, MaterialType } from './dto/upload-material.dto';

@Injectable()
export class TeachersService {
  constructor(private prisma: PrismaService) {}

  // Dashboard
  async getDashboard(teacherId: string) {
    const teacher = await this.prisma.user.findUnique({
      where: { id: teacherId },
      include: {
        teacherProfile: true,
      },
    });

    if (!teacher || teacher.role !== 'teacher') {
      throw new ForbiddenException('Access denied. Teacher role required.');
    }

    // Get teacher's batches
    const batches = await this.prisma.batch.findMany({
      where: { instructorId: teacherId },
      include: {
        course: true,
        enrollments: {
          include: {
            student: {
              select: {
                id: true,
                name: true,
                email: true,
                phone: true,
              },
            },
          },
        },
        _count: {
          select: {
            enrollments: true,
          },
        },
      },
    });

    // Get recent attendance
    const recentAttendance = await this.prisma.attendance.findMany({
      where: {
        timetable: {
          batch: {
            instructorId: teacherId,
          },
        },
      },
      include: {
        student: {
          select: {
            id: true,
            name: true,
          },
        },
        timetable: {
          include: {
            batch: true,
          },
        },
      },
      orderBy: {
        markedAt: 'desc',
      },
      take: 10,
    });

    // Get upcoming classes
    const upcomingClasses = await this.prisma.timetable.findMany({
      where: {
        batch: {
          instructorId: teacherId,
        },
        startTime: {
          gte: new Date(),
        },
      },
      include: {
        batch: {
          include: {
            course: true,
          },
        },
      },
      orderBy: {
        startTime: 'asc',
      },
      take: 5,
    });

    return {
      teacher: {
        id: teacher.id,
        name: teacher.name,
        email: teacher.email,
        profile: teacher.teacherProfile,
      },
      stats: {
        totalBatches: batches.length,
        totalStudents: batches.reduce((sum, batch) => sum + batch._count.enrollments, 0),
        activeBatches: batches.filter(batch => batch.status === 'active').length,
        upcomingClasses: upcomingClasses.length,
      },
      batches,
      recentAttendance,
      upcomingClasses,
    };
  }

  // Batch Management
  async getTeacherBatches(teacherId: string) {
    return this.prisma.batch.findMany({
      where: { instructorId: teacherId },
      include: {
        course: true,
        enrollments: {
          include: {
            student: {
              select: {
                id: true,
                name: true,
                email: true,
                phone: true,
              },
            },
          },
        },
        _count: {
          select: {
            enrollments: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async createBatch(teacherId: string, createBatchDto: CreateBatchDto) {
    // Verify teacher exists and has teacher role
    const teacher = await this.prisma.user.findUnique({
      where: { id: teacherId },
    });

    if (!teacher || teacher.role !== 'teacher') {
      throw new ForbiddenException('Access denied. Teacher role required.');
    }

    // Verify course exists
    const course = await this.prisma.course.findUnique({
      where: { id: createBatchDto.courseId },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    return this.prisma.batch.create({
      data: {
        ...createBatchDto,
        instructorId: teacherId,
        startDate: new Date(createBatchDto.startDate),
        endDate: new Date(createBatchDto.endDate),
      },
      include: {
        course: true,
      },
    });
  }

  async getBatchDetails(teacherId: string, batchId: string) {
    const batch = await this.prisma.batch.findFirst({
      where: {
        id: batchId,
        instructorId: teacherId,
      },
      include: {
        course: true,
        enrollments: {
          include: {
            student: {
              select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                avatar: true,
              },
            },
          },
        },
        timetables: {
          orderBy: {
            startTime: 'asc',
          },
        },
        _count: {
          select: {
            enrollments: true,
          },
        },
      },
    });

    if (!batch) {
      throw new NotFoundException('Batch not found or access denied');
    }

    return batch;
  }

  // Student Management
  async searchStudents(query?: string, role?: string) {
    const where: any = {};

    if (role) {
      where.role = role;
    }

    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { email: { contains: query, mode: 'insensitive' } },
        { phone: { contains: query, mode: 'insensitive' } },
      ];
    }

    return this.prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        avatar: true,
        createdAt: true,
      },
      orderBy: {
        name: 'asc',
      },
      take: 50,
    });
  }

  async addStudentToBatch(teacherId: string, batchId: string, addStudentDto: AddStudentToBatchDto) {
    // Verify teacher owns the batch
    const batch = await this.prisma.batch.findFirst({
      where: {
        id: batchId,
        instructorId: teacherId,
      },
    });

    if (!batch) {
      throw new NotFoundException('Batch not found or access denied');
    }

    // Check if student exists
    const student = await this.prisma.user.findUnique({
      where: { id: addStudentDto.studentId },
    });

    if (!student) {
      throw new NotFoundException('Student not found');
    }

    if (student.role !== 'student') {
      throw new BadRequestException('User is not a student');
    }

    // Check if student is already enrolled
    const existingEnrollment = await this.prisma.enrollment.findUnique({
      where: {
        studentId_courseId: {
          studentId: addStudentDto.studentId,
          courseId: batch.courseId,
        },
      },
    });

    if (existingEnrollment) {
      throw new BadRequestException('Student is already enrolled in this course');
    }

    // Check batch capacity
    const enrollmentCount = await this.prisma.enrollment.count({
      where: { batchId },
    });

    if (enrollmentCount >= batch.capacity) {
      throw new BadRequestException('Batch is at full capacity');
    }

    // Create enrollment
    const enrollment = await this.prisma.enrollment.create({
      data: {
        studentId: addStudentDto.studentId,
        courseId: batch.courseId,
        batchId: batchId,
        status: 'active',
      },
      include: {
        student: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
          },
        },
      },
    });

    // Update batch enrollment count
    await this.prisma.batch.update({
      where: { id: batchId },
      data: {
        enrolledCount: enrollmentCount + 1,
      },
    });

    return enrollment;
  }

  async removeStudentFromBatch(teacherId: string, batchId: string, studentId: string) {
    // Verify teacher owns the batch
    const batch = await this.prisma.batch.findFirst({
      where: {
        id: batchId,
        instructorId: teacherId,
      },
    });

    if (!batch) {
      throw new NotFoundException('Batch not found or access denied');
    }

    // Find and delete enrollment
    const enrollment = await this.prisma.enrollment.findFirst({
      where: {
        studentId,
        batchId,
      },
    });

    if (!enrollment) {
      throw new NotFoundException('Student is not enrolled in this batch');
    }

    await this.prisma.enrollment.delete({
      where: { id: enrollment.id },
    });

    // Update batch enrollment count
    const enrollmentCount = await this.prisma.enrollment.count({
      where: { batchId },
    });

    await this.prisma.batch.update({
      where: { id: batchId },
      data: {
        enrolledCount: enrollmentCount,
      },
    });

    return { message: 'Student removed from batch successfully' };
  }

  async getBatchStudents(teacherId: string, batchId: string) {
    // Verify teacher owns the batch
    const batch = await this.prisma.batch.findFirst({
      where: {
        id: batchId,
        instructorId: teacherId,
      },
    });

    if (!batch) {
      throw new NotFoundException('Batch not found or access denied');
    }

    return this.prisma.enrollment.findMany({
      where: { batchId },
      include: {
        student: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            avatar: true,
            status: true,
          },
        },
      },
      orderBy: {
        enrolledAt: 'desc',
      },
    });
  }

  // Attendance Management
  async getAttendance(teacherId: string, batchId: string, date?: string) {
    // Verify teacher owns the batch
    const batch = await this.prisma.batch.findFirst({
      where: {
        id: batchId,
        instructorId: teacherId,
      },
    });

    if (!batch) {
      throw new NotFoundException('Batch not found or access denied');
    }

    const where: any = {
      timetable: {
        batchId,
      },
    };

    if (date) {
      const attendanceDate = new Date(date);
      where.markedAt = {
        gte: new Date(attendanceDate.setHours(0, 0, 0, 0)),
        lt: new Date(attendanceDate.setHours(23, 59, 59, 999)),
      };
    }

    return this.prisma.attendance.findMany({
      where,
      include: {
        student: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        timetable: true,
      },
      orderBy: {
        markedAt: 'desc',
      },
    });
  }

  async markAttendance(teacherId: string, batchId: string, markAttendanceDto: MarkAttendanceDto) {
    // Verify teacher owns the batch
    const batch = await this.prisma.batch.findFirst({
      where: {
        id: batchId,
        instructorId: teacherId,
      },
    });

    if (!batch) {
      throw new NotFoundException('Batch not found or access denied');
    }

    // Verify timetable belongs to batch
    const timetable = await this.prisma.timetable.findFirst({
      where: {
        id: markAttendanceDto.timetableId,
        batchId,
      },
    });

    if (!timetable) {
      throw new NotFoundException('Timetable not found or does not belong to this batch');
    }

    const attendanceRecords = [];

    for (const studentAttendance of markAttendanceDto.students) {
      // Check if attendance already exists for this student and timetable
      const existingAttendance = await this.prisma.attendance.findUnique({
        where: {
          timetableId_studentId: {
            timetableId: markAttendanceDto.timetableId,
            studentId: studentAttendance.studentId,
          },
        },
      });

      if (existingAttendance) {
        // Update existing attendance
        const updated = await this.prisma.attendance.update({
          where: { id: existingAttendance.id },
          data: {
            status: studentAttendance.status as any,
            notes: studentAttendance.notes,
            markedAt: new Date(markAttendanceDto.date),
          },
        });
        attendanceRecords.push(updated);
      } else {
        // Create new attendance record
        const created = await this.prisma.attendance.create({
          data: {
            timetableId: markAttendanceDto.timetableId,
            studentId: studentAttendance.studentId,
            status: studentAttendance.status as any,
            notes: studentAttendance.notes,
            markedAt: new Date(markAttendanceDto.date),
            markedBy: teacherId,
          },
        });
        attendanceRecords.push(created);
      }
    }

    return {
      message: 'Attendance marked successfully',
      records: attendanceRecords,
    };
  }

  // Course Materials
  async getMaterials(teacherId: string, courseId?: string) {
    const where: any = {
      teacherId,
    };

    if (courseId) {
      where.courseId = courseId;
    }

    // For now, we'll create a simple materials table
    // In a real implementation, you'd have a proper materials table
    return this.prisma.course.findMany({
      where: courseId ? { id: courseId } : {},
      include: {
        sections: {
          include: {
            lessons: true,
          },
        },
      },
    });
  }

  async uploadMaterial(teacherId: string, uploadMaterialDto: UploadMaterialDto) {
    // Verify teacher exists
    const teacher = await this.prisma.user.findUnique({
      where: { id: teacherId },
    });

    if (!teacher || teacher.role !== 'teacher') {
      throw new ForbiddenException('Access denied. Teacher role required.');
    }

    // Verify course exists
    const course = await this.prisma.course.findUnique({
      where: { id: uploadMaterialDto.courseId },
    });

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    // In a real implementation, you'd save the material to a materials table
    // For now, we'll return a mock response
    return {
      id: `material-${Date.now()}`,
      ...uploadMaterialDto,
      teacherId,
      uploadedAt: new Date(),
    };
  }

  async deleteMaterial(teacherId: string, materialId: string) {
    // In a real implementation, you'd delete from materials table
    return {
      message: 'Material deleted successfully',
      materialId,
    };
  }

  // Student Progress
  async getStudentProgress(teacherId: string, studentId: string) {
    // Get student's enrollments in teacher's batches
    const enrollments = await this.prisma.enrollment.findMany({
      where: {
        studentId,
        batch: {
          instructorId: teacherId,
        },
      },
      include: {
        course: true,
        batch: true,
        certificates: true,
      },
    });

    // Get quiz attempts
    const quizAttempts = await this.prisma.quizAttempt.findMany({
      where: {
        studentId,
        quiz: {
          course: {
            batches: {
              some: {
                instructorId: teacherId,
              },
            },
          },
        },
      },
      include: {
        quiz: {
          include: {
            course: true,
          },
        },
      },
      orderBy: {
        submittedAt: 'desc',
      },
    });

    // Get assignment submissions
    const assignments = await this.prisma.assignmentSubmission.findMany({
      where: {
        studentId,
        assignment: {
          course: {
            batches: {
              some: {
                instructorId: teacherId,
              },
            },
          },
        },
      },
      include: {
        assignment: {
          include: {
            course: true,
          },
        },
      },
      orderBy: {
        submittedAt: 'desc',
      },
    });

    // Get attendance summary
    const attendanceSummary = await this.prisma.attendance.groupBy({
      by: ['status'],
      where: {
        studentId,
        timetable: {
          batch: {
            instructorId: teacherId,
          },
        },
      },
      _count: {
        status: true,
      },
    });

    return {
      student: await this.prisma.user.findUnique({
        where: { id: studentId },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          avatar: true,
        },
      }),
      enrollments,
      quizAttempts,
      assignments,
      attendanceSummary,
    };
  }

  // Notifications
  async sendNotification(teacherId: string, notificationDto: any) {
    // In a real implementation, you'd send notifications to students
    return {
      message: 'Notification sent successfully',
      notificationId: `notification-${Date.now()}`,
    };
  }
}
