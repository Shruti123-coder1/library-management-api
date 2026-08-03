import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
} from 'class-validator';

export class CreateBookDto {
  @ApiProperty({
    example: 'Clean Code',
    description: 'Book title',
  })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({
    example: 'Robert C. Martin',
    description: 'Author name',
  })
  @IsString()
  @IsNotEmpty()
  author!: string;

  @ApiProperty({
    example: 'Programming',
    description: 'Book category',
  })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiProperty({
    example: 599,
    description: 'Book price',
  })
  @IsNumber()
  @Min(1)
  price!: number;

  @ApiProperty({
    example: 10,
    description: 'Available quantity',
  })
  @IsNumber()
  @Min(1)
  quantity!: number;

  @ApiProperty({
    example: 2008,
    description: 'Published year',
  })
  @IsNumber()
  publishedYear!: number;
}