import { IsString, IsNotEmpty, IsOptional, IsArray, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum MaterialType {
  PDF = 'pdf',
  VIDEO = 'video',
  DOCUMENT = 'document',
  IMAGE = 'image',
  AUDIO = 'audio',
  LINK = 'link',
}

export class UploadMaterialDto {
  @ApiProperty({
    description: 'Material title',
    example: 'Chapter 5 - Quadratic Equations',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'Material description',
    example: 'Complete notes on quadratic equations with examples',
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
    description: 'Material type',
    enum: MaterialType,
    example: MaterialType.PDF,
  })
  @IsEnum(MaterialType)
  @IsNotEmpty()
  type: MaterialType;

  @ApiProperty({
    description: 'File URL or content',
    example: 'https://storage.example.com/materials/chapter5.pdf',
  })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({
    description: 'Tags for categorization',
    example: ['mathematics', 'algebra', 'quadratic'],
    required: false,
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @ApiProperty({
    description: 'Is material public to all students',
    example: true,
    required: false,
  })
  @IsOptional()
  isPublic?: boolean;
}
