import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationResponseDto {
  @ApiProperty({ example: 0 })
  offset!: number;

  @ApiProperty({ example: 50 })
  limit!: number;

  @ApiProperty({ example: 1 })
  count!: number;

  @ApiPropertyOptional({ example: 10 })
  total?: number;
}

