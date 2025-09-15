import { IsString, IsNotEmpty, IsDateString, IsArray, IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent',
  LATE = 'late',
  EXCUSED = 'excused',
}

export class StudentAttendanceDto {
  @ApiProperty({
    description: 'Student ID',
    example: 'student-uuid',
  })
  @IsString()
  @IsNotEmpty()
  studentId: string;

  @ApiProperty({
    description: 'Attendance status',
    enum: AttendanceStatus,
    example: AttendanceStatus.PRESENT,
  })
  @IsEnum(AttendanceStatus)
  @IsNotEmpty()
  status: AttendanceStatus;

  @ApiProperty({
    description: 'Notes for attendance',
    example: 'Late by 10 minutes',
    required: false,
  })
  @IsString()
  @IsOptional()
  notes?: string;
}

export class MarkAttendanceDto {
  @ApiProperty({
    description: 'Attendance date',
    example: '2024-01-15',
  })
  @IsDateString()
  @IsNotEmpty()
  date: string;

  @ApiProperty({
    description: 'Timetable ID',
    example: 'timetable-uuid',
  })
  @IsString()
  @IsNotEmpty()
  timetableId: string;

  @ApiProperty({
    description: 'Array of student attendance records',
    type: [StudentAttendanceDto],
  })
  @IsArray()
  @IsNotEmpty()
  students: StudentAttendanceDto[];
}
