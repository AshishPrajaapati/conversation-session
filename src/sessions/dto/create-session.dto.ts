import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDate,
  IsEnum,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';
import { SessionStatus } from '../sessions.types';

export class CreateSessionDto {
  @ApiProperty({ example: 's-1001' })
  @IsString()
  @IsNotEmpty()
  sessionId!: string;

  @ApiPropertyOptional({
    enum: Object.values(SessionStatus),
    example: SessionStatus.INITIATED,
  })
  @IsEnum(SessionStatus)
  @IsOptional()
  status?: SessionStatus;

  @ApiProperty({ example: 'en' })
  @IsString()
  @IsNotEmpty()
  language!: string;

  @ApiProperty({ example: '2026-04-27T15:00:00.000Z', format: 'date-time' })
  @Type(() => Date)
  @IsDate()
  startedAt!: Date;

  @ApiPropertyOptional({
    example: null,
    nullable: true,
    format: 'date-time',
  })
  @Type(() => Date)
  @IsDate()
  @IsOptional()
  endedAt?: Date | null;

  @ApiPropertyOptional({
    example: { source: 'ivr', campaign: 'take-home' },
    type: 'object',
    additionalProperties: true,
  })
  @IsObject()
  @IsOptional()
  metadata?: Record<string, unknown>;
}
