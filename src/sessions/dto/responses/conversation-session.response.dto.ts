import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SessionStatus } from '../../sessions.types';

export class ConversationSessionResponseDto {
  @ApiProperty({ example: 's-1001' })
  sessionId!: string;

  @ApiProperty({
    enum: Object.values(SessionStatus),
    example: SessionStatus.INITIATED,
  })
  status!: SessionStatus;

  @ApiProperty({ example: 'en' })
  language!: string;

  @ApiProperty({ example: '2026-04-27T15:00:00.000Z', format: 'date-time' })
  startedAt!: Date;

  @ApiPropertyOptional({
    example: '2026-04-27T15:10:00.000Z',
    format: 'date-time',
    nullable: true,
  })
  endedAt?: Date | null;

  @ApiPropertyOptional({
    example: { source: 'ivr', campaign: 'take-home' },
    type: 'object',
    additionalProperties: true,
  })
  metadata?: Record<string, unknown>;
}

