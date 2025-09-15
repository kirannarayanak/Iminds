import { IsString, IsNotEmpty, IsDateString, IsNumber, IsOptional, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateBatchDto {
  @ApiProperty({
    description: 'Batch name',
    example: 'Class 10 A - Mathematics',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    description: 'Batch description',
    example: 'Advanced Mathematics for Class 10 students',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    description: 'Course ID',
    example: 'course-uuid',
  })
  @IsString()
  @IsNotEmpty()
  courseId: string;

  @ApiProperty({
    description: 'Batch start date',
    example: '2024-01-15',
  })
  @IsDateString()
  @IsNotEmpty()
  startDate: string;

  @ApiProperty({
    description: 'Batch end date',
    example: '2024-12-15',
  })
  @IsDateString()
  @IsNotEmpty()
  endDate: string;

  @ApiProperty({
    description: 'Maximum capacity of the batch',
    example: 30,
  })
  @IsNumber()
  @IsNotEmpty()
  capacity: number;

  @ApiProperty({
    description: 'Assistant teacher IDs',
    example: ['teacher-uuid-1', 'teacher-uuid-2'],
    required: false,
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  assistantIds?: string[];
}
