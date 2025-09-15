import { IsString, IsNotEmpty, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddStudentToBatchDto {
  @ApiProperty({
    description: 'Student ID',
    example: 'student-uuid',
  })
  @IsString()
  @IsNotEmpty()
  studentId: string;
}

export class BulkAddStudentsToBatchDto {
  @ApiProperty({
    description: 'Array of student IDs',
    example: ['student-uuid-1', 'student-uuid-2'],
  })
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty()
  studentIds: string[];
}
