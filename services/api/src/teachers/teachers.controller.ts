import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  Query, 
  UseGuards,
  Request 
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth,
  ApiQuery 
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TeachersService } from './teachers.service';
import { CreateBatchDto } from './dto/create-batch.dto';
import { AddStudentToBatchDto } from './dto/add-student-to-batch.dto';
import { MarkAttendanceDto } from './dto/mark-attendance.dto';
import { UploadMaterialDto } from './dto/upload-material.dto';

@ApiTags('teachers')
@Controller('teachers')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  // Teacher Dashboard
  @Get('dashboard')
  @ApiOperation({ summary: 'Get teacher dashboard data' })
  @ApiResponse({ status: 200, description: 'Dashboard data retrieved successfully' })
  async getDashboard(@Request() req) {
    return this.teachersService.getDashboard(req.user.id);
  }

  // Class/Batch Management
  @Get('batches')
  @ApiOperation({ summary: 'Get all batches assigned to teacher' })
  @ApiResponse({ status: 200, description: 'Batches retrieved successfully' })
  async getBatches(@Request() req) {
    return this.teachersService.getTeacherBatches(req.user.id);
  }

  @Post('batches')
  @ApiOperation({ summary: 'Create a new batch' })
  @ApiResponse({ status: 201, description: 'Batch created successfully' })
  async createBatch(@Request() req, @Body() createBatchDto: CreateBatchDto) {
    return this.teachersService.createBatch(req.user.id, createBatchDto);
  }

  @Get('batches/:batchId')
  @ApiOperation({ summary: 'Get batch details' })
  @ApiResponse({ status: 200, description: 'Batch details retrieved successfully' })
  async getBatchDetails(@Request() req, @Param('batchId') batchId: string) {
    return this.teachersService.getBatchDetails(req.user.id, batchId);
  }

  // Student Management
  @Get('students/search')
  @ApiOperation({ summary: 'Search students' })
  @ApiQuery({ name: 'query', required: false, description: 'Search query' })
  @ApiQuery({ name: 'role', required: false, description: 'Filter by role' })
  @ApiResponse({ status: 200, description: 'Students retrieved successfully' })
  async searchStudents(@Request() req, @Query('query') query?: string, @Query('role') role?: string) {
    return this.teachersService.searchStudents(query, role);
  }

  @Post('batches/:batchId/students')
  @ApiOperation({ summary: 'Add student to batch' })
  @ApiResponse({ status: 201, description: 'Student added to batch successfully' })
  async addStudentToBatch(
    @Request() req,
    @Param('batchId') batchId: string,
    @Body() addStudentDto: AddStudentToBatchDto
  ) {
    return this.teachersService.addStudentToBatch(req.user.id, batchId, addStudentDto);
  }

  @Delete('batches/:batchId/students/:studentId')
  @ApiOperation({ summary: 'Remove student from batch' })
  @ApiResponse({ status: 200, description: 'Student removed from batch successfully' })
  async removeStudentFromBatch(
    @Request() req,
    @Param('batchId') batchId: string,
    @Param('studentId') studentId: string
  ) {
    return this.teachersService.removeStudentFromBatch(req.user.id, batchId, studentId);
  }

  @Get('batches/:batchId/students')
  @ApiOperation({ summary: 'Get all students in batch' })
  @ApiResponse({ status: 200, description: 'Students retrieved successfully' })
  async getBatchStudents(@Request() req, @Param('batchId') batchId: string) {
    return this.teachersService.getBatchStudents(req.user.id, batchId);
  }

  // Attendance Management
  @Get('batches/:batchId/attendance')
  @ApiOperation({ summary: 'Get attendance for batch' })
  @ApiQuery({ name: 'date', required: false, description: 'Attendance date' })
  @ApiResponse({ status: 200, description: 'Attendance retrieved successfully' })
  async getAttendance(@Request() req, @Param('batchId') batchId: string, @Query('date') date?: string) {
    return this.teachersService.getAttendance(req.user.id, batchId, date);
  }

  @Post('batches/:batchId/attendance')
  @ApiOperation({ summary: 'Mark attendance for batch' })
  @ApiResponse({ status: 201, description: 'Attendance marked successfully' })
  async markAttendance(
    @Request() req,
    @Param('batchId') batchId: string,
    @Body() markAttendanceDto: MarkAttendanceDto
  ) {
    return this.teachersService.markAttendance(req.user.id, batchId, markAttendanceDto);
  }

  // Course Materials
  @Get('materials')
  @ApiOperation({ summary: 'Get course materials' })
  @ApiQuery({ name: 'courseId', required: false, description: 'Filter by course ID' })
  @ApiResponse({ status: 200, description: 'Materials retrieved successfully' })
  async getMaterials(@Request() req, @Query('courseId') courseId?: string) {
    return this.teachersService.getMaterials(req.user.id, courseId);
  }

  @Post('materials')
  @ApiOperation({ summary: 'Upload course material' })
  @ApiResponse({ status: 201, description: 'Material uploaded successfully' })
  async uploadMaterial(@Request() req, @Body() uploadMaterialDto: UploadMaterialDto) {
    return this.teachersService.uploadMaterial(req.user.id, uploadMaterialDto);
  }

  @Delete('materials/:materialId')
  @ApiOperation({ summary: 'Delete course material' })
  @ApiResponse({ status: 200, description: 'Material deleted successfully' })
  async deleteMaterial(@Request() req, @Param('materialId') materialId: string) {
    return this.teachersService.deleteMaterial(req.user.id, materialId);
  }

  // Student Progress
  @Get('students/:studentId/progress')
  @ApiOperation({ summary: 'Get student progress' })
  @ApiResponse({ status: 200, description: 'Student progress retrieved successfully' })
  async getStudentProgress(@Request() req, @Param('studentId') studentId: string) {
    return this.teachersService.getStudentProgress(req.user.id, studentId);
  }

  // Notifications
  @Post('notifications')
  @ApiOperation({ summary: 'Send notification to students' })
  @ApiResponse({ status: 201, description: 'Notification sent successfully' })
  async sendNotification(@Request() req, @Body() notificationDto: any) {
    return this.teachersService.sendNotification(req.user.id, notificationDto);
  }
}
